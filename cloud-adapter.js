(function () {
  'use strict';

  var SESSION_KEY = 'sdu-cloud-admin-session-v1';
  var config = window.SDU_CLOUD_CONFIG || {};

  function configured() {
    return Boolean(
      config.supabaseUrl &&
      config.supabaseAnonKey &&
      config.supabaseUrl.indexOf('YOUR_PROJECT') === -1 &&
      config.supabaseAnonKey.indexOf('YOUR_SUPABASE') === -1
    );
  }

  function baseUrl() {
    return String(config.supabaseUrl || '').replace(/\/+$/, '');
  }

  function getSession() {
    try {
      var session = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null');
      if (!session || !session.access_token) { return null; }
      if (session.expires_at && Number(session.expires_at) <= Date.now() + 30000) {
        sessionStorage.removeItem(SESSION_KEY);
        return null;
      }
      return session;
    } catch (error) {
      return null;
    }
  }

  function saveSession(payload) {
    var session = {
      access_token: payload.access_token,
      refresh_token: payload.refresh_token,
      expires_at: Date.now() + Number(payload.expires_in || 3600) * 1000,
      email: payload.user && payload.user.email ? payload.user.email : ''
    };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return session;
  }

  function signOut() {
    sessionStorage.removeItem(SESSION_KEY);
  }

  async function api(path, options) {
    var session = getSession();
    var token = (options && options.token) || (session && session.access_token) || config.supabaseAnonKey;
    var headers = Object.assign({
      apikey: config.supabaseAnonKey,
      Authorization: 'Bearer ' + token
    }, options && options.headers ? options.headers : {});
    var response = await fetch(baseUrl() + path, Object.assign({}, options || {}, { headers: headers }));
    var text = await response.text();
    var payload = null;
    if (text) {
      try { payload = JSON.parse(text); } catch (error) { payload = text; }
    }
    if (!response.ok) {
      var message = payload && (payload.message || payload.error_description || payload.error)
        ? (payload.message || payload.error_description || payload.error)
        : 'Cloud request failed (' + response.status + ')';
      throw new Error(message);
    }
    return payload;
  }

  async function signIn(email, password) {
    var response = await fetch(baseUrl() + '/auth/v1/token?grant_type=password', {
      method: 'POST',
      headers: {
        apikey: config.supabaseAnonKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email: email, password: password })
    });
    var text = await response.text();
    var payload = text ? JSON.parse(text) : {};
    if (!response.ok || !payload.access_token) {
      throw new Error(payload.error_description || payload.msg || '登录失败');
    }
    return saveSession(payload);
  }

  async function checkAdmin() {
    if (!getSession()) { return false; }
    try {
      return Boolean(await api('/rest/v1/rpc/is_cloud_admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: '{}'
      }));
    } catch (error) {
      return false;
    }
  }

  async function loadApproved() {
    var results = await Promise.all([
      api('/rest/v1/cloud_competitions?select=data&order=created_at.asc'),
      api('/rest/v1/cloud_teachers?select=data&order=created_at.asc'),
      api('/rest/v1/cloud_resources?select=data&order=created_at.asc')
    ]);
    return {
      competitions: (results[0] || []).map(function (row) { return row.data; }),
      teachers: (results[1] || []).map(function (row) { return row.data; }),
      resources: (results[2] || []).map(function (row) { return row.data; })
    };
  }

  async function loadSubmissions() {
    if (!getSession() || !(await checkAdmin())) { return []; }
    var rows = await api('/rest/v1/submissions?select=*&order=submitted_at.desc');
    return (rows || []).map(function (row) {
      return {
        id: row.id,
        type: row.type,
        data: row.data,
        status: row.status,
        submittedAt: row.submitted_at,
        author: row.author,
        reviewedAt: row.reviewed_at,
        reviewer: row.reviewer
      };
    });
  }

  function dataUrlToBlob(dataUrl) {
    var match = String(dataUrl || '').match(/^data:([^;,]+)?;base64,(.+)$/);
    if (!match) { throw new Error('无法读取待上传文件'); }
    var mime = match[1] || 'application/octet-stream';
    var binary = atob(match[2]);
    var bytes = new Uint8Array(binary.length);
    for (var index = 0; index < binary.length; index++) {
      bytes[index] = binary.charCodeAt(index);
    }
    return new Blob([bytes], { type: mime });
  }

  async function uploadResourceFile(data) {
    var source = data.fileUrl || data.path || '';
    if (!/^data:/.test(source)) { return data; }
    var blob = dataUrlToBlob(source);
    var originalName = String(data.fileName || 'resource.bin');
    var extension = originalName.indexOf('.') !== -1
      ? originalName.slice(originalName.lastIndexOf('.'))
      : '';
    var random = typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : String(Date.now()) + '-' + Math.random().toString(36).slice(2, 10);
    var path = random + extension.toLowerCase();
    var session = getSession();
    var token = session ? session.access_token : config.supabaseAnonKey;
    var response = await fetch(
      baseUrl() + '/storage/v1/object/' + encodeURIComponent(config.resourceBucket || 'resource-files') + '/' + encodeURIComponent(path),
      {
        method: 'POST',
        headers: {
          apikey: config.supabaseAnonKey,
          Authorization: 'Bearer ' + token,
          'Content-Type': blob.type || 'application/octet-stream',
          'x-upsert': 'false'
        },
        body: blob
      }
    );
    if (!response.ok) {
      var text = await response.text();
      throw new Error('文件上传失败：' + (text || response.status));
    }
    data.path = baseUrl() + '/storage/v1/object/public/' +
      encodeURIComponent(config.resourceBucket || 'resource-files') + '/' + encodeURIComponent(path);
    data.fileUrl = '';
    return data;
  }

  async function submitContent(submission) {
    var data = Object.assign({}, submission.data);
    if (submission.type === 'resource') {
      data = await uploadResourceFile(data);
    }
    await api('/rest/v1/submissions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      },
      body: JSON.stringify({
        id: submission.id,
        type: submission.type,
        data: data,
        status: 'pending',
        submitted_at: submission.submittedAt,
        author: submission.author
      })
    });
  }

  async function moderateSubmission(id, status) {
    await api('/rest/v1/rpc/moderate_cloud_submission', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        p_submission_id: id,
        p_decision: status
      })
    });
  }

  window.SDU_CLOUD = {
    configured: configured,
    getSession: getSession,
    signIn: signIn,
    signOut: signOut,
    checkAdmin: checkAdmin,
    loadApproved: loadApproved,
    loadSubmissions: loadSubmissions,
    submitContent: submitContent,
    moderateSubmission: moderateSubmission
  };
})();
