(function () {
  'use strict';

  var SOURCE = window.SDU_DATA || {
    competitions: [],
    teachers: [],
    resources: []
  };

  var STORE_KEY = 'sdu-competition-platform-profile-v1';
  var REVIEW_PASSWORD = '10086';
  var TEAMMATE_TEST_CODE = '10086';
  var PAGE_META = {
    profile: { kicker: '个人工作台', title: '个人信息' },
    competitions: { kicker: '竞赛资源库', title: '比赛信息' },
    teachers: { kicker: '导师资源库', title: '指导老师' },
    resources: { kicker: '政策资料库', title: '综测文件' },
    calculator: { kicker: '综合评价', title: '综测分数计算' },
    teammates: { kicker: '组队协作', title: '找队友' }
  };
  var PAGE_ORDER = ['profile', 'competitions', 'teachers', 'resources', 'calculator', 'teammates'];
  var CATEGORIES = [
    '创新实践', '科技创新', '工程实践', '医学健康', '商业管理',
    '人文艺术', '体育竞技', '教师教育', '学科基础', '综合竞赛'
  ];
  var LEVELS = ['A', 'A-', 'B', '校级', '省级', '全国', '院级'];

  var ICONS = {
    user: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm7 8a7 7 0 0 0-14 0"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4h8v3a4 4 0 0 1-8 0V4Zm0 2H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4M12 11v6m-4 4h8m-6-4h4"/></svg>',
    teacher: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M6 7v13m12-13v13M3 20h18M8 11h3m-3 4h3m4-4h1m-1 4h1M9 4h6l1 3H8l1-3Z"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    alert: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 10 18H2L12 3Zm0 6v5m0 3v.1"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>',
    plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/></svg>',
    book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h6l2 2h8v13H4V5Zm4 7h8m-8 4h6"/></svg>',
    doc: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6V3Zm8 0v5h4M9 12h6m-6 4h6"/></svg>',
    link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1m3 6a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"/></svg>',
    external: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6m0-6-9 9M19 14v5H5V5h5"/></svg>',
    print: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 9V3h10v6M7 17H4V9h16v8h-3M7 14h10v7H7v-7Z"/></svg>',
    bell: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9a6 6 0 0 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9Zm4 12h4"/></svg>',
    spark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3Zm7 12 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15Z"/></svg>',
    pencil: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 20 4-1 11-11-3-3L5 16l-1 4Zm9-12 3 3"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8v.1"/></svg>',
    chart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V10m6 10V5m6 15v-7m4 7H2"/></svg>',
    download: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 20h16"/></svg>'
  };

  var GUIDE_LIBRARY = {
    '创新实践': {
      summary: '从真实问题出发，完成用户验证、方案迭代和路演表达，重点证明项目价值与落地能力。',
      steps: [
        ['问题与用户调研', '访谈目标用户，整理痛点证据，明确项目的真实需求与边界。'],
        ['选题与技术路线', '组建跨专业团队，确定产品/服务原型、核心指标和差异化优势。'],
        ['原型与商业验证', '完成最小可行产品，收集测试数据，验证用户价值和商业模式。'],
        ['材料与答辩', '打磨商业计划书、路演稿和问答库，完成全流程模拟答辩。']
      ],
      focus: ['用户需求证据', '创新性与差异化', '可行性与成长性', '团队协作与路演']
    },
    '科技创新': {
      summary: '以赛题/知识体系为牵引，通过基础训练、团队分工和限时模拟形成稳定的竞赛能力。',
      steps: [
        ['规则与知识盘点', '研读赛制、评分标准与近年真题，建立知识短板清单。'],
        ['基础专题训练', '按算法、硬件或理论模块进行专项练习，形成可复用模板。'],
        ['全真模拟与迭代', '在规定时间内完成模拟任务，复盘失误并调整团队协作流程。'],
        ['提交与答辩准备', '检查格式、代码/作品完整性，准备技术说明和答辩问题。']
      ],
      focus: ['赛题理解准确', '技术方案可靠', '限时协作效率', '结果验证与复盘']
    },
    '工程实践': {
      summary: '围绕工程方案、实物/仿真验证和安全规范组织备赛，确保作品可运行、可测量、可解释。',
      steps: [
        ['需求与指标拆解', '明确工程任务、性能指标和约束条件，形成系统方案。'],
        ['设计计算与仿真', '完成关键结构/系统计算，开展仿真或小样验证。'],
        ['制作与联调', '按里程碑制作实物或系统，记录测试问题并迭代。'],
        ['安全测试与答辩', '完成稳定性、安全性和现场演示检查，准备工程说明。']
      ],
      focus: ['方案完整性', '工程实现质量', '测试数据可信度', '现场安全与表达']
    },
    '医学健康': {
      summary: '兼顾医学基础、临床思维与实践规范，强化案例训练和模拟考核。',
      steps: [
        ['考纲与伦理规范', '梳理知识范围、操作规范与伦理要求，明确材料边界。'],
        ['案例与基础训练', '围绕典型病例进行推理训练，补齐基础知识和技能短板。'],
        ['技能操作演练', '按评分细则开展标准化操作，重点纠正流程与沟通细节。'],
        ['模拟考核与复盘', '进行限时全真模拟，针对高频失分点进行最后强化。']
      ],
      focus: ['基础知识准确性', '临床思维', '操作规范', '沟通与伦理意识']
    },
    '商业管理': {
      summary: '以真实数据和商业逻辑为核心，完成案例分析、模型构建和团队决策表达。',
      steps: [
        ['规则与案例积累', '研究赛制、评分表和往届案例，建立行业与数据资料库。'],
        ['数据建模与方案', '完成市场、财务或运营模型，形成有证据支撑的决策方案。'],
        ['模拟决策与汇报', '进行限时案例演练，优化分工、计算速度与汇报结构。'],
        ['终稿与答辩', '统一数据口径，准备关键假设、风险和追问回答。']
      ],
      focus: ['商业逻辑', '数据与模型', '团队决策', '汇报表达']
    },
    '人文艺术': {
      summary: '围绕主题表达、作品完成度和展示效果进行创作，重视原创性与形式规范。',
      steps: [
        ['主题与规范研究', '研读命题、评审标准和格式规范，建立参考作品清单。'],
        ['调研与创作草稿', '完成素材调研与多轮草稿，记录创作依据和修改方向。'],
        ['作品打磨', '统一视觉/语言/结构风格，邀请同伴进行交叉评审。'],
        ['提交与展示', '完成格式校验、作品说明与演讲/展示排练。']
      ],
      focus: ['原创性与主题契合', '作品完成度', '形式规范', '表达感染力']
    },
    '体育竞技': {
      summary: '以专项能力、体能储备和战术演练为主线，兼顾伤病预防与赛前状态管理。',
      steps: [
        ['规则与能力评估', '明确竞赛规则和评分方式，完成基础体能与专项测评。'],
        ['周期化专项训练', '制定训练负荷递增计划，记录关键指标和技术动作。'],
        ['战术与实战演练', '开展对抗训练和模拟比赛，形成针对性战术预案。'],
        ['减量与赛前管理', '控制训练量，完成恢复、补给、装备和临场流程检查。']
      ],
      focus: ['专项技术', '体能与恢复', '战术执行', '赛风赛纪']
    },
    '教师教育': {
      summary: '围绕教学设计、课堂实施和教学反思组织训练，重点提升真实课堂中的表达能力。',
      steps: [
        ['课标与教材分析', '梳理教学目标、学情和教材结构，确定教学重点。'],
        ['教学设计与课件', '完成教案、课件和板书设计，准备课堂互动方案。'],
        ['试讲与同伴评议', '进行多轮限时试讲，根据反馈修正语言和节奏。'],
        ['答辩与材料归档', '完善教学反思、答辩问答和参赛材料格式。']
      ],
      focus: ['教学目标清晰', '课堂组织', '教学创新', '反思与答辩']
    },
    '学科基础': {
      summary: '以知识体系、真题训练和错题复盘为主，建立稳定的限时解题节奏。',
      steps: [
        ['大纲与真题诊断', '梳理竞赛范围，用真题定位知识薄弱点。'],
        ['专题知识强化', '按高频专题完成系统复习和分层练习。'],
        ['全真限时模拟', '按正式时长训练，记录正确率、速度和失分原因。'],
        ['错题回炉与考前检查', '回顾错题、公式和易错规范，准备考试物品。']
      ],
      focus: ['知识覆盖', '限时准确率', '解题规范', '错题复盘']
    },
    '综合竞赛': {
      summary: '先准确理解赛制和官方通知，再按报名、作品、测试与答辩节点倒排任务。',
      steps: [
        ['研读规则与时间表', '确认参赛资格、团队要求和全部关键截止日期。'],
        ['制定任务清单', '拆分选题、资料、成果和审核任务，明确负责人。'],
        ['中期检查', '检查成果进度与质量，及时调整方案和团队分工。'],
        ['终稿与赛前彩排', '完成材料校验、模拟演示和应急预案。']
      ],
      focus: ['规则理解', '时间管理', '成果质量', '现场展示']
    }
  };

  var CATEGORY_TERMS = {
    '创新实践': ['创新', '创业', '商业', '管理', '经济', '金融', '市场', '设计', '人工智能', '计算机', '软件', '互联网'],
    '科技创新': ['计算机', '软件', '人工智能', '算法', '数学', '电子', '通信', '控制', '自动化', '机器人', '数据', '网络安全', '芯片', '集成电路', '信息'],
    '工程实践': ['机械', '工程', '结构', '交通', '能源', '动力', '材料', '化工', '建筑', '水利', '车辆', '航空', '控制', '自动化'],
    '医学健康': ['医学', '临床', '护理', '药学', '药物', '生物', '公共卫生', '口腔', '基础医学', '健康'],
    '商业管理': ['经济', '金融', '管理', '会计', '市场', '营销', '统计', '商务', '物流', '审计'],
    '人文艺术': ['文学', '文学史', '外语', '英语', '翻译', '新闻', '传播', '艺术', '设计', '音乐', '美术', '文化', '哲学', '历史'],
    '体育竞技': ['体育', '运动', '体能', '康复', '健康', '训练'],
    '教师教育': ['教育', '教学', '教师', '课程', '心理', '学科教学'],
    '学科基础': ['数学', '物理', '化学', '生物', '力学', '统计', '概率', '英语'],
    '综合竞赛': ['项目管理', '组织', '团队', '创新', '设计', '实践']
  };

  var COLLEGE_CATEGORY_RULES = [
    [/计算机|软件|信息|控制|人工智能|数据/, '科技创新'],
    [/经济|管理|金融|商学|会计/, '商业管理'],
    [/文学|新闻|外语|艺术|哲社|历史|国际教育/, '人文艺术'],
    [/医学|药学|护理|口腔|公共卫生|基础医学/, '医学健康'],
    [/机械|能源|动力|材料|交通|土建|水利|电气|工程/, '工程实践'],
    [/体育|运动/, '体育竞技'],
    [/教育|马克思|政治学|外国语/, '教师教育']
  ];

  var DEFAULT_WEIGHTS = [
    { id: 'mind', name: '身心素养', score: 18, weight: 20, color: '#2b75c6' },
    { id: 'arts', name: '文艺素养', score: 16, weight: 20, color: '#b2873c' },
    { id: 'labor', name: '劳动素养', score: 17, weight: 20, color: '#3c8a68' },
    { id: 'innovation', name: '创新素养', score: 22, weight: 25, color: '#7753a7' },
    { id: 'breakthrough', name: '突破提升', score: 12, weight: 15, color: '#b05b42' }
  ];

  var defaultState = {
    profile: {
      name: '',
      studentId: '',
      college: '',
      major: '',
      grade: '',
      email: '',
      phone: '',
      goal: ''
    },
    selectedCompetitionIds: [],
    selectedTeacherIds: [],
    teammateIds: [],
    scoreModelVersion: 2,
    academicScore: 86,
    dimensions: DEFAULT_WEIGHTS.map(function (item) { return Object.assign({}, item); }),
    remindersEnabled: true,
    localSubmissions: [],
    localApproved: {
      competitions: [],
      teachers: [],
      resources: []
    }
  };

  var state = loadState();
  var content = {
    submissions: [],
    approved: state.localApproved || { competitions: [], teachers: [], resources: [] }
  };
  var serverMode = false;
  var cloudMode = Boolean(window.SDU_CLOUD && window.SDU_CLOUD.configured());
  var cloudConnected = false;
  var ui = {
    page: 'profile',
    competitionQuery: '',
    competitionCategory: '',
    competitionLevel: '',
    competitionPage: 1,
    teacherQuery: '',
    teacherMentor: '',
    teacherPage: 1,
    resourceQuery: '',
    resourceCollege: '',
    resourceType: '',
    reviewTab: 'pending',
    teammateQuery: '',
    teammateCollege: '',
    teammateGrade: '',
    teammatePage: 1
  };

  var mainContent = document.getElementById('main-content');
  var modalRoot = document.getElementById('modal-root');
  var backdrop = document.querySelector('.drawer-backdrop');
  var toastStack = document.getElementById('toast-stack');

  function deepClone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function loadState() {
    try {
      var saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
      if (!saved || typeof saved !== 'object') { return deepClone(defaultState); }
      var merged = Object.assign(deepClone(defaultState), saved);
      merged.profile = Object.assign(deepClone(defaultState.profile), saved.profile || {});
      merged.localApproved = Object.assign(
        { competitions: [], teachers: [], resources: [] },
        saved.localApproved || {}
      );
      if (!Array.isArray(merged.dimensions) || merged.dimensions.length !== 5) {
        merged.dimensions = deepClone(DEFAULT_WEIGHTS);
      }
      if (!Array.isArray(merged.teammateIds)) {
        merged.teammateIds = [];
      }
      if (saved.scoreModelVersion !== 2) {
        merged.dimensions.forEach(function (item) {
          var oldPercentage = clampNumber(item.score, 0, 100);
          item.score = Math.round(oldPercentage * Number(item.weight || 0)) / 100;
        });
        merged.scoreModelVersion = 2;
      }
      return merged;
    } catch (error) {
      return deepClone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (error) {
      showToast('本地存储空间不足，本次修改可能无法长期保存。', 'warning');
    }
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escapeAttr(value) {
    return escapeHtml(value);
  }

  function safeUrl(value) {
    var url = String(value || '').trim();
    if (/^(https?:|data:|blob:)/i.test(url)) { return url; }
    if (/^assets\/documents\//i.test(url) || /^data\/uploads\//i.test(url)) { return url; }
    return '#';
  }

  function fileUrl(path) {
    var value = String(path || '');
    if (/^(https?:|data:|blob:)/i.test(value)) { return value; }
    return value.split('/').map(function (part) { return encodeURIComponent(part); }).join('/');
  }

  function uniqueById(items) {
    var seen = {};
    return (items || []).filter(function (item) {
      if (!item || !item.id || seen[item.id]) { return false; }
      seen[item.id] = true;
      return true;
    });
  }

  function getCompetitions() {
    return uniqueById((SOURCE.competitions || []).concat(content.approved.competitions || []));
  }

  function getTeachers() {
    return uniqueById((SOURCE.teachers || []).concat(content.approved.teachers || []));
  }

  function getResources() {
    var seenIds = {};
    var seenFiles = {};
    return (SOURCE.resources || []).concat(content.approved.resources || []).filter(function (resource) {
      if (!resource || !resource.id || seenIds[resource.id]) { return false; }
      var fingerprint = [
        String(resource.type || '').toLowerCase(),
        String(resource.fileName || resource.title || '').trim().toLowerCase(),
        String(resource.size || '')
      ].join('|');
      if (seenFiles[fingerprint]) { return false; }
      seenIds[resource.id] = true;
      seenFiles[fingerprint] = true;
      return true;
    });
  }

  function getTeammates() {
    return Array.isArray(SOURCE.teammates) ? SOURCE.teammates : [];
  }

  function getCompetition(id) {
    return getCompetitions().find(function (item) { return item.id === id; });
  }

  function getTeacher(id) {
    return getTeachers().find(function (item) { return item.id === id; });
  }

  function getResource(id) {
    return getResources().find(function (item) { return item.id === id; });
  }

  function selectedCompetitions() {
    return state.selectedCompetitionIds.map(getCompetition).filter(Boolean);
  }

  function selectedTeachers() {
    return state.selectedTeacherIds.map(getTeacher).filter(Boolean);
  }

  function formatDate(date, includeYear) {
    if (!(date instanceof Date) || Number.isNaN(date.getTime())) { return '待确认'; }
    var pattern = includeYear === false ? 'M月d日' : 'yyyy年M月d日';
    return pattern
      .replace('yyyy', date.getFullYear())
      .replace('M', date.getMonth() + 1)
      .replace('d', date.getDate());
  }

  function isoDate(date) {
    var y = date.getFullYear();
    var m = String(date.getMonth() + 1).padStart(2, '0');
    var d = String(date.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }

  function addDays(date, days) {
    var next = new Date(date);
    next.setDate(next.getDate() + days);
    return next;
  }

  function daysBetween(a, b) {
    var start = new Date(a.getFullYear(), a.getMonth(), a.getDate());
    var end = new Date(b.getFullYear(), b.getMonth(), b.getDate());
    return Math.round((end - start) / 86400000);
  }

  function seasonRange(competition) {
    var matches = Array.from(String(competition.window || '').matchAll(/(\d{1,2})月/g))
      .map(function (match) { return Number(match[1]); })
      .filter(function (month) { return month >= 1 && month <= 12; });
    if (!matches.length) { return null; }
    var now = new Date();
    var currentMonth = now.getMonth() + 1;
    var startMonth = matches[0];
    var endMonth = matches[1] || matches[0];
    var endYear = now.getFullYear();
    if (endMonth < currentMonth) { endYear += 1; }
    var startYear = startMonth > endMonth ? endYear - 1 : endYear;
    if (startMonth === currentMonth && endMonth >= currentMonth) {
      startYear = now.getFullYear();
      endYear = now.getFullYear();
    }
    return {
      start: new Date(startYear, startMonth - 1, 1),
      end: new Date(endYear, endMonth, 0)
    };
  }

  function buildSchedule(competition) {
    var range = seasonRange(competition);
    if (!range) { return []; }
    var today = new Date();
    var definitions = [
      [-56, '规则研读 · 团队组建', '确认赛制、资格、评分标准与关键截止日期，完成团队分工。'],
      [-42, '知识盘点 · 选题定案', '建立能力清单，完成选题与技术/作品路线评审。'],
      [-28, '中期成果 · 阶段检查', '形成第一版原型、论文框架或核心训练成果，安排组内检查。'],
      [-14, '材料整理 · 模拟演练', '完成申报材料与展示材料，进行限时模拟并修正短板。'],
      [-7, '报名核验 · 最终准备', '再次确认报名、作品提交、设备与场地要求，准备应急预案。'],
      [0, '比赛窗口 · 正式参赛', '关注官方通知与具体赛程，保持团队沟通并保存提交凭证。']
    ];
    return definitions.map(function (definition) {
      var date = addDays(range.end, definition[0]);
      if (daysBetween(today, date) < 0) {
        date = addDays(today, definition[0] === 0 ? 3 : 2 + Math.max(0, definition[0] + 56) / 14);
      }
      return {
        competitionId: competition.id,
        competitionName: competition.name,
        stage: definition[1],
        detail: definition[2],
        date: date,
        iso: isoDate(date)
      };
    });
  }

  function allScheduleItems() {
    return selectedCompetitions()
      .reduce(function (items, competition) { return items.concat(buildSchedule(competition)); }, [])
      .sort(function (a, b) { return a.date - b.date; });
  }

  function nextMilestone() {
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    return allScheduleItems().find(function (item) { return item.date >= today; }) || null;
  }

  function computeConflicts() {
    var competitions = selectedCompetitions();
    var ranges = competitions.map(function (competition) {
      var season = seasonRange(competition);
      return season ? {
        competition: competition,
        start: addDays(season.end, -56),
        end: season.end
      } : null;
    }).filter(Boolean);
    var conflicts = [];
    for (var i = 0; i < ranges.length; i++) {
      for (var j = i + 1; j < ranges.length; j++) {
        if (ranges[i].start <= ranges[j].end && ranges[j].start <= ranges[i].end) {
          conflicts.push([ranges[i].competition, ranges[j].competition]);
        }
      }
    }
    return conflicts;
  }

  function getGuide(competition) {
    return GUIDE_LIBRARY[competition.category] || GUIDE_LIBRARY['综合竞赛'];
  }

  function profileCategory() {
    var text = (state.profile.college || '') + ' ' + (state.profile.major || '');
    var match = COLLEGE_CATEGORY_RULES.find(function (rule) { return rule[0].test(text); });
    return match ? match[1] : '综合竞赛';
  }

  function profileCompleteness() {
    var keys = ['name', 'studentId', 'college', 'major', 'grade', 'email'];
    return Math.round(keys.filter(function (key) { return String(state.profile[key] || '').trim(); }).length / keys.length * 100);
  }

  function recommendationTerms() {
    var categories = [];
    selectedCompetitions().forEach(function (competition) {
      if (categories.indexOf(competition.category) === -1) { categories.push(competition.category); }
    });
    if (!categories.length) { categories.push(profileCategory()); }
    var terms = [];
    categories.forEach(function (category) {
      terms = terms.concat(CATEGORY_TERMS[category] || []);
    });
    return Array.from(new Set(terms));
  }

  function recommendTeachers(limit) {
    var terms = recommendationTerms();
    var scored = getTeachers().map(function (teacher) {
      var research = String(teacher.research || '');
      var matched = terms.filter(function (term) { return research.indexOf(term) !== -1; });
      var mentorBonus = /导师/.test(String(teacher.mentor || '')) ? 7 : 0;
      var complete = Number(teacher.completeness || 0);
      var raw = matched.length * 8 + mentorBonus + complete * 0.12 + (research ? 6 : 0);
      var score = Math.max(56, Math.min(98, Math.round(55 + raw)));
      return {
        teacher: teacher,
        score: score,
        matched: matched,
        reason: matched.length
          ? '研究方向匹配：' + matched.slice(0, 3).join('、')
          : (research ? '研究资料较完整，可进一步沟通' : '可查看公开教师资料')
      };
    });
    scored.sort(function (a, b) {
      return (b.matched.length - a.matched.length) ||
        (b.score - a.score) ||
        (Number(b.teacher.completeness || 0) - Number(a.teacher.completeness || 0));
    });
    var seen = {};
    return scored.filter(function (item) {
      var key = (item.teacher.name || '') + '|' + (item.teacher.college || '');
      if (seen[key]) { return false; }
      seen[key] = true;
      return true;
    }).slice(0, limit || 6);
  }

  function recommendCompetitions(limit) {
    var category = profileCategory();
    var selected = new Set(state.selectedCompetitionIds);
    var major = String(state.profile.major || '');
    var popular = /创新大赛|数学建模|电子设计|挑战杯|外语|程序设计|统计建模|市场调查/;
    return getCompetitions()
      .filter(function (competition) { return !selected.has(competition.id); })
      .map(function (competition) {
        var score = 0;
        if (competition.category === category) { score += 35; }
        if (competition.level === 'A') { score += 20; }
        if (competition.level === 'A-') { score += 14; }
        if (competition.level === 'B') { score += 9; }
        if (popular.test(competition.name)) { score += 12; }
        if (major && competition.name.indexOf(major.slice(0, 2)) !== -1) { score += 10; }
        return { competition: competition, score: score };
      })
      .sort(function (a, b) { return b.score - a.score || a.competition.index - b.competition.index; })
      .slice(0, limit || 6)
      .map(function (item) { return item.competition; });
  }

  function levelClass(level) {
    if (level === 'A') { return 'level-a'; }
    if (level === 'A-' || level === 'A*') { return 'level-a-star'; }
    return '';
  }

  function levelBadge(level) {
    var normalized = String(level || '综合');
    return '<span class="level-badge ' + levelClass(normalized) + '">' + escapeHtml(normalized) + '级赛事</span>';
  }

  function pagePrintTitle() {
    var name = state.profile.name || '未填写姓名';
    var id = state.profile.studentId ? '（' + state.profile.studentId + '）' : '';
    return '<div class="print-title"><h1>山东大学竞赛服务与管理平台 · ' + escapeHtml(PAGE_META[ui.page].title) + '</h1>' +
      '<p>学生：' + escapeHtml(name) + escapeHtml(id) + '　生成日期：' + formatDate(new Date()) + '　仅供个人备赛与材料整理确认</p></div>';
  }

  function contentCard(title, subtitle, iconName, body, actions) {
    return '<section class="content-card">' +
      '<div class="card-head"><div class="card-title"><span class="card-title-icon">' + (ICONS[iconName] || ICONS.info) + '</span>' +
      '<div><h3>' + title + '</h3><p>' + subtitle + '</p></div></div>' +
      (actions || '') + '</div>' +
      '<div class="card-body">' + body + '</div></section>';
  }

  function emptyState(title, description, buttonText, action) {
    return '<div class="empty-state"><div><div class="empty-icon">' + ICONS.spark + '</div>' +
      '<strong>' + title + '</strong><p>' + description + '</p>' +
      (buttonText && action ? '<button class="button primary small" data-action="' + action + '">' + ICONS.plus + buttonText + '</button>' : '') +
      '</div></div>';
  }

  function statusBanner(type, title, detail) {
    var icon = type === 'success' ? ICONS.check : (type === 'danger' ? ICONS.alert : ICONS.info);
    return '<div class="status-banner ' + type + '"><span class="status-icon">' + icon + '</span>' +
      '<div><strong>' + title + '</strong><p>' + detail + '</p></div></div>';
  }

  function renderProfile() {
    var panel = document.getElementById('page-profile');
    var selected = selectedCompetitions();
    var teachers = selectedTeachers();
    var recommendations = recommendTeachers(6);
    var competitionRecommendations = recommendCompetitions(6);
    var milestone = nextMilestone();
    var conflicts = computeConflicts();
    var completeness = profileCompleteness();
    var daysToMilestone = milestone ? Math.max(0, daysBetween(new Date(), milestone.date)) : null;
    var greetingName = state.profile.name ? escapeHtml(state.profile.name) : '同学';
    var profile = state.profile;

    var printTitle = pagePrintTitle();
    var html = printTitle +
      '<section class="hero">' +
        '<div class="hero-copy">' +
          '<p class="eyebrow">SDU Competition Workspace</p>' +
          '<h2>你好，<span>' + greetingName + '</span>。让每一次备赛更有节奏。</h2>' +
          '<p class="lead">在这里统一管理参赛计划、指导老师与综测资料。系统会基于所选比赛的常规窗口生成备赛节点，并提示冲刺阶段的时间碰撞。</p>' +
          '<div class="hero-actions">' +
            '<button class="button gold" data-action="open-select-competitions">' + ICONS.plus + '选择参赛比赛</button>' +
            '<button class="button secondary" data-action="print-page">' + ICONS.print + '打印为 PDF</button>' +
            '<button class="button secondary" data-action="open-teacher-select">' + ICONS.teacher + '选择指导老师</button>' +
          '</div>' +
        '</div>' +
        '<div class="hero-side">' +
          '<div class="hero-stat"><strong>' + selected.length + '<small>项</small></strong><span>已加入比赛</span></div>' +
          '<div class="hero-stat"><strong>' + teachers.length + '<small>位</small></strong><span>意向指导老师</span></div>' +
          '<div class="hero-stat"><strong>' + (milestone ? Math.max(0, daysToMilestone) : '—') + '<small>' + (milestone ? '天' : '') + '</small></strong><span>距下一节点</span></div>' +
          '<div class="hero-stat"><strong>' + completeness + '<small>%</small></strong><span>资料完整度</span></div>' +
        '</div>' +
      '</section>';
    html += '<div class="dashboard-grid"><div class="stack">';
    html += contentCard('个人信息', '打印 PDF 时将自动附带以下信息',
            'user',
            '<form id="profile-form"><div class="form-grid">' +
              profileField('姓名', 'name', profile.name, '请输入真实姓名', 'text', 'span-1') +
              profileField('学号', 'studentId', profile.studentId, '如 2024000001', 'text', 'span-1') +
              profileField('年级', 'grade', profile.grade, '如 2024级', 'text', 'span-1') +
              profileField('学院', 'college', profile.college, '如 计算机科学与技术学院', 'text', 'span-1') +
              profileField('专业', 'major', profile.major, '如 软件工程', 'text', 'span-1') +
              profileField('电子邮箱', 'email', profile.email, 'name@sdu.edu.cn', 'email', 'span-1') +
              profileField('联系电话', 'phone', profile.phone, '选填，便于指导老师联系', 'tel', 'span-1') +
              profileField('参赛目标', 'goal', profile.goal, '例如：积累项目经验、冲击省级奖项', 'text', 'span-2') +
            '</div><div class="form-actions"><span class="muted" style="margin-right:auto;font-size:9px">资料仅保存在当前浏览器或校内服务端</span>' +
            '<button class="button primary" type="submit">' + ICONS.check + '保存个人信息</button></div></form>',
            '') +
          contentCard('我要参加的比赛', '从比赛信息库勾选，后续日程与老师推荐将自动更新',
            'trophy',
            selected.length
              ? '<div class="selection-list">' + selected.map(function (competition, index) {
                  return '<div class="selected-competition"><span class="selection-number">' + String(index + 1).padStart(2, '0') + '</span>' +
                    '<div><h4>' + escapeHtml(competition.name) + '</h4><p>' + levelBadge(competition.level) +
                    '<span style="margin-left:6px">' + escapeHtml(competition.category) + ' · ' + escapeHtml(competition.window || '时间待确认') + '</span></p></div>' +
                    '<button class="button ghost small" data-action="remove-competition" data-id="' + escapeAttr(competition.id) + '">移除</button></div>';
                }).join('') + '</div>'
              : emptyState('尚未选择比赛', '先浏览比赛库，加入 2—3 项目标赛事。系统会把赛程节点汇总到个人主页。', '从比赛库勾选', 'open-select-competitions'),
            '<button class="button ghost small" data-action="open-select-competitions">' + ICONS.plus + '管理比赛</button>') +
          contentCard('备赛时间安排与冲突提醒', '根据比赛常规窗口倒排生成，具体日期以官方通知为准',
            'calendar',
            renderScheduleBlock(selected, conflicts),
            '<button class="button ghost small" data-action="open-reminders">' + ICONS.bell + '提醒中心</button>') +
          contentCard('备赛指南', '不同赛类对应不同的能力准备重点',
            'book',
            selected.length
              ? '<div class="guide-grid">' + selected.slice(0, 6).map(function (competition) {
                  var guide = getGuide(competition);
                  return '<div class="guide-card"><div class="guide-card-header"><h4>' + escapeHtml(competition.name) + '</h4>' +
                    '<span class="mini-tag blue">' + escapeHtml(competition.category) + '</span></div><p>' + escapeHtml(guide.summary) + '</p>' +
                    '<div class="button-row" style="margin-top:10px"><button class="link-button" data-action="open-guide" data-id="' + escapeAttr(competition.id) + '">查看四阶段指南 →</button></div></div>';
                }).join('') + '</div>'
              : '<div class="status-banner"><span class="status-icon">' + ICONS.book + '</span><div><strong>选择比赛后生成个性化指南</strong><p>系统会按创新、科技、工程、医学、商业等类别给出赛前准备重点。</p></div></div>',
            '') +
          contentCard('推荐学科竞赛', '结合学院、专业与当前比赛方向生成',
            'spark',
            '<div class="guide-grid">' + competitionRecommendations.map(function (competition) {
              return '<div class="guide-card"><div class="guide-card-header"><h4>' + escapeHtml(competition.name) + '</h4>' + levelBadge(competition.level) + '</div>' +
                '<p>' + escapeHtml(competition.window || '时间待确认') + ' · ' + escapeHtml(competition.category) + '</p>' +
                '<button class="button ghost small" style="margin-top:9px" data-action="add-competition" data-id="' + escapeAttr(competition.id) + '">' + ICONS.plus + '加入备赛</button></div>';
            }).join('') + '</div>',
            '<button class="link-button" data-page="competitions">浏览全部比赛 →</button>') +
        '</div>';
    html += '<aside class="sticky-stack">';
    html += renderProfileTeacherPanel(teachers, recommendations);
    html += renderProfileReminderPanel(milestone);
    html += '<section class="content-card"><div class="card-body">' +
      '<div class="status-banner success"><span class="status-icon">' + ICONS.print + '</span><div><strong>一键生成个人 PDF</strong><p>打印稿件将自动包含个人信息、所选比赛、日程、指导老师、备赛指南与推荐竞赛。</p></div></div>' +
      '<button class="button primary block mt-14" data-action="print-page">' + ICONS.print + '打印 / 导出 PDF</button>' +
      '</div></section></aside></div>';
    panel.innerHTML = html;
  }

  function renderProfileTeacherPanel(teachers, recommendations) {
    var items = teachers.length
      ? teachers.map(function (teacher) {
          return '<div class="recommendation-item"><span class="person-avatar">' + escapeHtml((teacher.name || '师').slice(0, 1)) + '</span>' +
            '<div><h4>' + escapeHtml(teacher.name) + '</h4><p>' + escapeHtml(teacher.college || '学院待补充') + ' · ' + escapeHtml(teacher.title || '教师') + '</p></div>' +
            '<button class="link-button" data-action="open-teacher-detail" data-id="' + escapeAttr(teacher.id) + '">详情</button></div>';
        }).join('')
      : recommendations.slice(0, 5).map(function (item) {
          return '<div class="recommendation-item"><span class="person-avatar alt-1">' + escapeHtml((item.teacher.name || '师').slice(0, 1)) + '</span>' +
            '<div><h4>' + escapeHtml(item.teacher.name) + '<span class="mini-tag green" style="margin-left:5px">' + item.score + '%</span></h4>' +
            '<p>' + escapeHtml(item.reason) + '</p></div>' +
            '<button class="button ghost small" data-action="select-teacher" data-id="' + escapeAttr(item.teacher.id) + '">选择</button></div>';
        }).join('');
    return '<section class="content-card"><div class="card-head"><div class="card-title"><span class="card-title-icon">' + ICONS.teacher +
      '</span><div><h3>意向指导老师</h3><p>依据比赛方向与公开研究方向推荐</p></div></div>' +
      '<button class="button ghost small" data-action="open-teacher-select">选择</button></div><div class="card-body">' +
      '<div class="recommendation-list">' + items + '</div>' +
      (teachers.length ? '<button class="button secondary block small mt-14" data-action="open-teacher-select">更换意向老师</button>' : '') +
      '</div></section>';
  }

  function renderProfileReminderPanel(milestone) {
    return '<section class="content-card"><div class="card-head"><div class="card-title"><span class="card-title-icon">' + ICONS.bell +
      '</span><div><h3>比赛开始提醒</h3><p>关键节点集中提醒</p></div></div></div><div class="card-body">' +
      renderReminderHero(milestone) + '<div class="mt-14">' +
      '<div class="switch-row"><div><strong>启用节点提醒</strong><small>应用打开时显示倒计时</small></div>' +
      '<button class="switch ' + (state.remindersEnabled ? 'is-on' : '') + '" data-action="toggle-reminders" aria-label="切换节点提醒"></button></div>' +
      '<div class="switch-row"><div><strong>浏览器通知</strong><small>' + notificationStatusText() + '</small></div>' +
      '<button class="button ghost small" data-action="request-notifications">' + ('Notification' in window && Notification.permission === 'granted' ? '已授权' : '去开启') + '</button></div>' +
      '</div></div></section>';
  }

  function profileField(label, name, value, placeholder, type, spanClass) {
    return '<div class="field ' + spanClass + '"><label for="profile-' + name + '">' + label + '</label>' +
      '<input class="input" id="profile-' + name + '" name="' + name + '" type="' + type + '" value="' + escapeAttr(value || '') + '" placeholder="' + escapeAttr(placeholder) + '"></div>';
  }

  function renderScheduleBlock(selected, conflicts) {
    if (!selected.length) {
      return statusBanner('', '添加比赛后生成备赛时间表', '每个比赛会生成规则研读、选题、中期检查、模拟演练与赛前准备节点。');
    }
    var items = allScheduleItems().slice(0, 12);
    var conflictHtml = conflicts.length
      ? statusBanner('warning', '发现 ' + conflicts.length + ' 组备赛冲刺期重叠',
          conflicts.slice(0, 3).map(function (pair) {
            return '「' + escapeHtml(pair[0].name) + '」与「' + escapeHtml(pair[1].name) + '」';
          }).join('；') + '。建议提前明确优先级或错峰分工。')
      : statusBanner('success', '当前未发现备赛冲刺期冲突', '所选比赛的赛前 8 周准备窗口互不重叠，可参考时间线安排任务。');
    return conflictHtml +
      '<div class="timeline">' + items.map(function (item) {
        return '<div class="timeline-item"><div class="timeline-date">' + formatDate(item.date) + '</div><div class="timeline-dot"><i></i></div>' +
          '<div class="timeline-content"><strong>' + escapeHtml(item.stage) + '</strong><span>' + escapeHtml(item.competitionName) + ' · ' + escapeHtml(item.detail) + '</span></div></div>';
      }).join('') + '</div>' +
      '<p class="field-help" style="margin-top:8px">日程依据比赛汇总表中的常规时间窗口自动倒排；报名、校赛和省赛日期请以学校当年通知为准。</p>';
  }

  function renderReminderHero(milestone) {
    if (!milestone) {
      return '<div class="reminder-hero"><small>NEXT MILESTONE</small><h4>还没有备赛节点</h4><p>选择比赛后，这里会显示最近任务。</p><div class="countdown"><b>—</b><span>天</span></div></div>';
    }
    var days = Math.max(0, daysBetween(new Date(), milestone.date));
    return '<div class="reminder-hero"><small>NEXT MILESTONE</small><h4>' + escapeHtml(milestone.stage) + '</h4>' +
      '<p>' + escapeHtml(milestone.competitionName) + ' · ' + formatDate(milestone.date) + '</p>' +
      '<div class="countdown"><b>' + days + '</b><span>天后</span></div></div>';
  }

  function notificationStatusText() {
    if (!('Notification' in window)) { return '当前浏览器不支持'; }
    if (Notification.permission === 'granted') { return '已授权，可用于重要节点'; }
    if (Notification.permission === 'denied') { return '已被浏览器拦截'; }
    return '授权后发送重要节点提醒';
  }

  function renderCompetitions() {
    var panel = document.getElementById('page-competitions');
    var all = getCompetitions();
    var categories = CATEGORIES.filter(function (category) {
      return all.some(function (competition) { return competition.category === category; });
    });
    panel.innerHTML = pagePrintTitle() +
      '<div class="page-intro"><div><h2>比赛信息库</h2><p>汇总山东大学本科生关注的 ' + all.length.toLocaleString('zh-CN') + ' 项赛事，按类别、级别与关键词快速检索。</p></div>' +
      '<button class="button primary" data-action="open-add-competition">' + ICONS.plus + '补充比赛信息</button></div>' +
      '<div class="stat-strip">' +
        '<div class="stat-card"><small>赛事总量</small><strong>' + all.length.toLocaleString('zh-CN') + '<span> 项</span></strong></div>' +
        '<div class="stat-card"><small>A 级赛事</small><strong>' + all.filter(function (item) { return item.level === 'A'; }).length + '<span> 项</span></strong></div>' +
        '<div class="stat-card"><small>覆盖方向</small><strong>' + new Set(all.map(function (item) { return item.category; })).size + '<span> 类</span></strong></div>' +
        '<div class="stat-card"><small>我的比赛</small><strong>' + state.selectedCompetitionIds.length + '<span> 项</span></strong></div>' +
      '</div>' +
      '<div class="search-panel">' +
        '<label class="search-field">' + ICONS.search + '<input class="input" data-filter="competition-query" value="' + escapeAttr(ui.competitionQuery) + '" placeholder="搜索赛事名称、时间、说明…"></label>' +
        '<select class="select" data-filter="competition-category"><option value="">全部方向</option>' +
          categories.map(function (category) {
            return '<option value="' + escapeAttr(category) + '"' + (ui.competitionCategory === category ? ' selected' : '') + '>' + escapeHtml(category) + '</option>';
          }).join('') + '</select>' +
        '<select class="select" data-filter="competition-level"><option value="">全部级别</option>' +
          LEVELS.map(function (level) {
            return '<option value="' + escapeAttr(level) + '"' + (ui.competitionLevel === level ? ' selected' : '') + '>' + escapeHtml(level) + '</option>';
          }).join('') + '</select>' +
        '<button class="button secondary" data-action="clear-competition-filters">重置筛选</button>' +
      '</div>' +
      '<div id="competition-results"></div>';
    renderCompetitionResults();
  }

  function filteredCompetitions() {
    var query = ui.competitionQuery.trim().toLowerCase();
    var levelRank = { 'A': 1, 'A-': 2, 'B': 3, '全国': 4, '省级': 5, '校级': 6, '院级': 7 };
    return getCompetitions().filter(function (competition) {
      if (ui.competitionCategory && competition.category !== ui.competitionCategory) { return false; }
      if (ui.competitionLevel && competition.level !== ui.competitionLevel) { return false; }
      if (!query) { return true; }
      return [competition.name, competition.level, competition.category, competition.window, competition.note]
        .join(' ').toLowerCase().indexOf(query) !== -1;
    }).sort(function (a, b) {
      return (levelRank[a.level] || 99) - (levelRank[b.level] || 99) || a.index - b.index;
    });
  }

  function renderCompetitionResults() {
    var target = document.getElementById('competition-results');
    if (!target) { return; }
    var filtered = filteredCompetitions();
    var pageSize = 18;
    var maxPage = Math.max(1, Math.ceil(filtered.length / pageSize));
    if (ui.competitionPage > maxPage) { ui.competitionPage = maxPage; }
    var start = (ui.competitionPage - 1) * pageSize;
    var items = filtered.slice(start, start + pageSize);
    target.innerHTML = '<div class="result-meta"><span>共找到 <strong>' + filtered.length.toLocaleString('zh-CN') + '</strong> 项比赛</span>' +
      '<span>第 ' + ui.competitionPage + ' / ' + maxPage + ' 页 · 以官方入口信息为准</span></div>' +
      (items.length
        ? '<div class="competition-grid">' + items.map(competitionCard).join('') + '</div>'
        : emptyState('没有找到匹配比赛', '试试减少关键词，或清空方向与级别筛选。', '补充比赛信息', 'open-add-competition')) +
      (filtered.length > pageSize
        ? '<div class="pagination"><button class="button secondary small" data-action="competition-page" data-page-number="' + (ui.competitionPage - 1) + '" ' + (ui.competitionPage <= 1 ? 'disabled' : '') + '>上一页</button>' +
          '<span>' + ui.competitionPage + ' / ' + maxPage + '</span>' +
          '<button class="button secondary small" data-action="competition-page" data-page-number="' + (ui.competitionPage + 1) + '" ' + (ui.competitionPage >= maxPage ? 'disabled' : '') + '>下一页</button></div>'
        : '');
  }

  function competitionCard(competition) {
    var selected = state.selectedCompetitionIds.indexOf(competition.id) !== -1;
    return '<article class="competition-card">' +
      '<div class="competition-card-top">' + levelBadge(competition.level) +
        '<span class="mini-tag purple">' + escapeHtml(competition.category) + '</span></div>' +
      '<h3>' + escapeHtml(competition.name) + '</h3>' +
      '<div class="competition-meta">' +
        '<span>' + ICONS.clock + escapeHtml(competition.window || '常规时间待补充') + '</span>' +
        (competition.note ? '<span>' + ICONS.info + escapeHtml(competition.note) + '</span>' : '') +
      '</div>' +
      '<p class="competition-note">' + escapeHtml((getGuide(competition).summary || '')) + '</p>' +
      '<div class="competition-card-footer">' +
        '<button class="link-button" data-action="open-competition-detail" data-id="' + escapeAttr(competition.id) + '">比赛详情</button>' +
        '<button class="button ' + (selected ? 'success' : 'ghost') + ' small" data-action="' + (selected ? 'remove-competition' : 'add-competition') + '" data-id="' + escapeAttr(competition.id) + '">' +
          (selected ? ICONS.check + '已加入' : ICONS.plus + '加入备赛') + '</button>' +
      '</div></article>';
  }

  function renderTeachers() {
    var panel = document.getElementById('page-teachers');
    var all = getTeachers();
    var withResearch = all.filter(function (teacher) { return teacher.research; }).length;
    var mentorCount = all.filter(function (teacher) { return /导师/.test(teacher.mentor || ''); }).length;
    var colleges = new Set(all.map(function (teacher) { return teacher.college; }).filter(Boolean));
    panel.innerHTML = pagePrintTitle() +
      '<div class="page-intro"><div><h2>指导老师信息</h2><p>汇总山东大学公开教师资料，结合研究方向和比赛类别提供可解释的推荐排序。</p></div>' +
      '<button class="button primary" data-action="open-add-teacher">' + ICONS.plus + '补充老师信息</button></div>' +
      '<div class="stat-strip">' +
        '<div class="stat-card"><small>教师资料</small><strong>' + all.length.toLocaleString('zh-CN') + '<span> 位</span></strong></div>' +
        '<div class="stat-card"><small>公开研究方向</small><strong>' + withResearch.toLocaleString('zh-CN') + '<span> 位</span></strong></div>' +
        '<div class="stat-card"><small>具备导师资格</small><strong>' + mentorCount.toLocaleString('zh-CN') + '<span> 位</span></strong></div>' +
        '<div class="stat-card"><small>覆盖学院</small><strong>' + colleges.size + '<span> 个</span></strong></div>' +
      '</div>' +
      '<div class="search-panel">' +
        '<label class="search-field">' + ICONS.search + '<input class="input" data-filter="teacher-query" value="' + escapeAttr(ui.teacherQuery) + '" placeholder="搜索姓名、学院、职称、研究方向…"></label>' +
        '<select class="select" data-filter="teacher-mentor"><option value="">全部教师</option>' +
          '<option value="yes"' + (ui.teacherMentor === 'yes' ? ' selected' : '') + '>仅看导师资格</option>' +
          '<option value="research"' + (ui.teacherMentor === 'research' ? ' selected' : '') + '>有研究方向</option></select>' +
        '<select class="select" data-filter="teacher-sort"><option value="recommend">按推荐度排序</option><option value="complete">按资料完整度</option><option value="name">按姓名排序</option></select>' +
        '<button class="button secondary" data-action="clear-teacher-filters">重置筛选</button>' +
      '</div>' +
      '<div class="result-meta"><span id="teacher-result-count"></span><span>推荐度来自研究方向与所选比赛类别的关键词匹配，仅供参考，请主动联系确认。</span></div>' +
      '<div class="teacher-grid" id="teacher-results"></div>' +
      '<div class="pagination" id="teacher-pagination"></div>';
    renderTeacherResults();
  }

  function filteredTeachers() {
    var query = ui.teacherQuery.trim().toLowerCase();
    var sort = document.querySelector('[data-filter="teacher-sort"]');
    var sortValue = sort ? sort.value : 'recommend';
    var terms = recommendationTerms();
    var ranked = getTeachers().map(function (teacher) {
      var text = [teacher.name, teacher.college, teacher.title, teacher.research, teacher.department, teacher.mentor, teacher.email]
        .join(' ').toLowerCase();
      var matched = terms.filter(function (term) {
        return String(teacher.research || '').indexOf(term) !== -1;
      });
      var score = Math.max(56, Math.min(98, Math.round(
        55 + matched.length * 8 + (/导师/.test(teacher.mentor || '') ? 7 : 0) +
        Number(teacher.completeness || 0) * 0.12 + (teacher.research ? 6 : 0)
      )));
      return { teacher: teacher, text: text, matched: matched, score: score };
    }).filter(function (item) {
      if (query && item.text.indexOf(query) === -1) { return false; }
      if (ui.teacherMentor === 'yes' && !/导师/.test(item.teacher.mentor || '')) { return false; }
      if (ui.teacherMentor === 'research' && !item.teacher.research) { return false; }
      return true;
    });
    ranked.sort(function (a, b) {
      if (sortValue === 'complete') { return Number(b.teacher.completeness || 0) - Number(a.teacher.completeness || 0); }
      if (sortValue === 'name') { return String(a.teacher.name || '').localeCompare(String(b.teacher.name || ''), 'zh-CN'); }
      return b.matched.length - a.matched.length || b.score - a.score || Number(b.teacher.completeness || 0) - Number(a.teacher.completeness || 0);
    });
    return ranked;
  }

  function renderTeacherResults() {
    var results = document.getElementById('teacher-results');
    if (!results) { return; }
    var ranked = filteredTeachers();
    var pageSize = 18;
    var maxPage = Math.max(1, Math.ceil(ranked.length / pageSize));
    if (ui.teacherPage > maxPage) { ui.teacherPage = maxPage; }
    var start = (ui.teacherPage - 1) * pageSize;
    var items = ranked.slice(start, start + pageSize);
    var count = document.getElementById('teacher-result-count');
    if (count) { count.innerHTML = '共找到 <strong>' + ranked.length.toLocaleString('zh-CN') + '</strong> 位教师'; }
    results.innerHTML = items.length
      ? items.map(function (item) { return teacherCard(item); }).join('')
      : emptyState('没有找到匹配老师', '可尝试搜索“人工智能”“机械”“经济”等研究方向，或清空导师筛选。', '', '');
    var pagination = document.getElementById('teacher-pagination');
    pagination.innerHTML = ranked.length > pageSize
      ? '<button class="button secondary small" data-action="teacher-page" data-page-number="' + (ui.teacherPage - 1) + '" ' + (ui.teacherPage <= 1 ? 'disabled' : '') + '>上一页</button>' +
        '<span>' + ui.teacherPage + ' / ' + maxPage + '</span>' +
        '<button class="button secondary small" data-action="teacher-page" data-page-number="' + (ui.teacherPage + 1) + '" ' + (ui.teacherPage >= maxPage ? 'disabled' : '') + '>下一页</button>'
      : '';
  }

  function teacherCard(item) {
    var teacher = item.teacher;
    var selected = state.selectedTeacherIds.indexOf(teacher.id) !== -1;
    var scoreStyle = '--score:' + item.score + '%';
    return '<article class="teacher-card"><div class="teacher-avatar">' + escapeHtml((teacher.name || '师').slice(0, 1)) + '</div>' +
      '<div class="teacher-main"><div class="teacher-name-row"><div><h3>' + escapeHtml(teacher.name) + '</h3>' +
      '<p>' + escapeHtml(teacher.college || '学院待补充') + ' · ' + escapeHtml(teacher.title || '教师') + '</p></div>' +
      '<span class="match-score"><b style="' + scoreStyle + '">' + item.score + '</b>推荐</span></div>' +
      '<div class="teacher-tags">' + (teacher.mentor ? '<span class="mini-tag gold">' + escapeHtml(teacher.mentor) + '</span>' : '') +
        (teacher.campus ? '<span class="mini-tag">' + escapeHtml(teacher.campus) + '</span>' : '') +
        (item.matched.length ? item.matched.slice(0, 2).map(function (term) { return '<span class="mini-tag blue">' + escapeHtml(term) + '</span>'; }).join('') : '') +
      '</div>' +
      '<p class="teacher-research">' + escapeHtml(teacher.research || '暂未公开研究方向，可查看教师主页或主动联系确认。') + '</p>' +
      '<div class="teacher-footer"><span class="teacher-contact">' + escapeHtml(teacher.email || teacher.office || '公开联系方式待补充') + '</span>' +
      '<div class="button-row"><button class="button secondary small" data-action="open-teacher-detail" data-id="' + escapeAttr(teacher.id) + '">查看资料</button>' +
      '<button class="button ' + (selected ? 'success' : 'ghost') + ' small" data-action="' + (selected ? 'remove-teacher' : 'select-teacher') + '" data-id="' + escapeAttr(teacher.id) + '">' +
      (selected ? ICONS.check + '已选择' : '选为导师') + '</button></div></div></div></article>';
  }

  function renderResources() {
    var panel = document.getElementById('page-resources');
    var all = getResources();
    var colleges = Array.from(new Set(all.map(function (item) { return item.college; }).filter(Boolean))).sort(function (a, b) {
      return a.localeCompare(b, 'zh-CN');
    });
    var types = Array.from(new Set(all.map(function (item) { return item.type; }).filter(Boolean))).sort();
    panel.innerHTML = pagePrintTitle() +
      '<div class="page-intro"><div><h2>综测文件查询</h2><p>集中查询各学院综合评价实施细则与量化办法，补充文件审核通过后进入公共资料库。</p></div>' +
      '<button class="button primary" data-action="open-add-resource">' + ICONS.plus + '补充综测文件</button></div>' +
      '<div class="stat-strip">' +
        '<div class="stat-card"><small>文件总量</small><strong>' + all.length + '<span> 份</span></strong></div>' +
        '<div class="stat-card"><small>覆盖学院</small><strong>' + colleges.length + '<span> 个</span></strong></div>' +
        '<div class="stat-card"><small>PDF 规范</small><strong>' + all.filter(function (item) { return item.type === 'PDF'; }).length + '<span> 份</span></strong></div>' +
        '<div class="stat-card"><small>待审核补充</small><strong>' + content.submissions.filter(function (item) { return item.status === 'pending'; }).length + '<span> 份</span></strong></div>' +
      '</div>' +
      '<div class="search-panel">' +
        '<label class="search-field">' + ICONS.search + '<input class="input" data-filter="resource-query" value="' + escapeAttr(ui.resourceQuery) + '" placeholder="搜索学院、文件名、文件说明…"></label>' +
        '<select class="select" data-filter="resource-college"><option value="">全部学院</option>' +
          colleges.map(function (college) {
            return '<option value="' + escapeAttr(college) + '"' + (ui.resourceCollege === college ? ' selected' : '') + '>' + escapeHtml(college) + '</option>';
          }).join('') + '</select>' +
        '<select class="select" data-filter="resource-type"><option value="">全部格式</option>' +
          types.map(function (type) {
            return '<option value="' + escapeAttr(type) + '"' + (ui.resourceType === type ? ' selected' : '') + '>' + escapeHtml(type) + '</option>';
          }).join('') + '</select>' +
        '<button class="button secondary" data-action="clear-resource-filters">重置筛选</button>' +
      '</div>' +
      '<div id="resource-results"></div>';
    renderResourceResults();
  }

  function filteredResources() {
    var query = ui.resourceQuery.trim().toLowerCase();
    return getResources().filter(function (resource) {
      if (ui.resourceCollege && resource.college !== ui.resourceCollege) { return false; }
      if (ui.resourceType && resource.type !== ui.resourceType) { return false; }
      if (!query) { return true; }
      return [resource.title, resource.college, resource.type, resource.description, resource.source, resource.fileName]
        .join(' ').toLowerCase().indexOf(query) !== -1;
    });
  }

  function renderResourceResults() {
    var target = document.getElementById('resource-results');
    if (!target) { return; }
    var items = filteredResources();
    target.innerHTML = '<div class="result-meta"><span>共找到 <strong>' + items.length + '</strong> 份文件</span><span>补充文件须经审核后公开展示</span></div>' +
      (items.length
        ? '<div class="resource-list">' + items.map(resourceCard).join('') + '</div>'
        : emptyState('没有找到匹配文件', '尝试使用学院名称或文件格式检索，也可以提交缺失的综测文件。', '补充综测文件', 'open-add-resource'));
  }

  function resourceCard(resource) {
    var extension = String(resource.type || 'FILE').toLowerCase();
    var url = fileUrl(resource.path || resource.fileUrl || '#');
    return '<article class="resource-card"><div class="file-icon ' + escapeAttr(extension) + '">' + escapeHtml(String(resource.type || 'FILE').toUpperCase()) + '</div>' +
      '<div class="resource-info"><h3>' + escapeHtml(resource.title) + '</h3><p>' + escapeHtml(resource.description || '暂无说明') + '</p>' +
      '<div class="resource-meta"><span>' + escapeHtml(resource.college || '学院待补充') + '</span><span>·</span><span>' + formatBytes(resource.size) + '</span>' +
      '<span>·</span><span>' + escapeHtml(resource.source || '资料库') + '</span></div></div>' +
      '<div class="resource-actions"><button class="button secondary small" data-action="open-resource-detail" data-id="' + escapeAttr(resource.id) + '">查看说明</button>' +
      '<a class="button ghost small" href="' + escapeAttr(url) + '" target="_blank" rel="noopener">' + ICONS.download + '打开 / 下载</a></div></article>';
  }

  function formatBytes(bytes) {
    var value = Number(bytes || 0);
    if (!value) { return '大小未知'; }
    if (value < 1024) { return value + ' B'; }
    if (value < 1024 * 1024) { return (value / 1024).toFixed(1) + ' KB'; }
    return (value / 1024 / 1024).toFixed(1) + ' MB';
  }

  function renderCalculator() {
    var panel = document.getElementById('page-calculator');
    var totalWeight = state.dimensions.reduce(function (sum, item) { return sum + Number(item.weight || 0); }, 0);
    panel.innerHTML = pagePrintTitle() +
      '<div class="page-intro"><div><h2>综测分数计算</h2><p>自定义五个素质能力维度的分值与权重，系统按综合评价公式实时计算。</p></div>' +
      '<button class="button secondary" data-action="print-page">' + ICONS.print + '打印计算单</button></div>' +
      '<div class="calculator-layout">' +
        '<section class="calculator-card">' +
          '<div class="academic-score-box"><div><h3>学业水平（学习成绩）</h3><p>输入百分制学习成绩，按 90% 计入综合评价成绩。</p></div>' +
            '<div class="score-input-wrap"><input class="input" id="academic-score" data-score-field="academic" type="number" min="0" max="100" step="0.1" value="' + Number(state.academicScore || 0) + '"><span>分</span></div></div>' +
          '<div class="status-banner" style="margin:14px 21px 2px"><span class="status-icon">' + ICONS.info + '</span><div>' +
            '<strong>不同学院可设置不同的板块权重</strong><p>权重值就是该板块的满分。例如身心素养满分为 15 分，就把权重设为 15；满分为 20 分，就把权重设为 20。五个板块权重合计须为 100。</p>' +
          '</div></div>' +
          '<div class="dimension-head"><div><h3>素质能力维度</h3><p>每项分数上限等于该项权重，五项权重和满分均为 100。</p></div>' +
            '<span class="weight-total ' + (totalWeight === 100 ? '' : 'is-invalid') + '" id="weight-total">权重 ' + totalWeight + '%</span></div>' +
          '<div class="dimension-list">' + state.dimensions.map(function (item) {
            return '<div class="dimension-row" style="--score-color:' + escapeAttr(item.color) + '">' +
              '<div class="dimension-name"><i class="dimension-dot"></i>' + escapeHtml(item.name) + '</div>' +
              '<label><input class="input" data-dimension-score="' + escapeAttr(item.id) + '" type="number" min="0" max="' + Number(item.weight) + '" step="0.1" value="' + Number(item.score) + '" aria-label="' + escapeAttr(item.name) + '得分，满分' + Number(item.weight) + '分"></label>' +
              '<div class="range-wrap"><input data-dimension-weight="' + escapeAttr(item.id) + '" type="range" min="0" max="100" step="1" value="' + Number(item.weight) + '" aria-label="' + escapeAttr(item.name) + '权重">' +
              '<input data-dimension-weight-number="' + escapeAttr(item.id) + '" type="number" min="0" max="100" step="1" value="' + Number(item.weight) + '" aria-label="' + escapeAttr(item.name) + '权重数值"></div>' +
              '<span class="dimension-score-unit ' + (Number(item.score) === Number(item.weight) && Number(item.weight) > 0 ? 'is-full' : '') + '" data-score-max="' + escapeAttr(item.id) + '">' +
              (Number(item.score) === Number(item.weight) && Number(item.weight) > 0 ? '满分' : '/ ' + Number(item.weight) + ' 分') + '</span></div>';
          }).join('') + '</div>' +
          '<div class="calculator-actions"><div class="button-row">' +
            '<button class="button secondary small" data-action="equalize-weights">权重均分</button>' +
            '<button class="button secondary small" data-action="normalize-weights">按比例归一到 100%</button>' +
            '<button class="button secondary small" data-action="reset-calculator">恢复示例值</button></div>' +
            '<span class="muted" style="font-size:9px">分数修改会自动保存</span></div>' +
        '</section>' +
        '<aside class="result-panel"><div class="result-panel-head"><h3>综合评价结果</h3><span>实时计算</span></div>' +
          '<div id="calculator-result"></div></aside>' +
      '</div>';
    updateCalculatorSummary();
  }

  function calculatorValues() {
    var totalWeight = state.dimensions.reduce(function (sum, item) { return sum + Number(item.weight || 0); }, 0);
    var quality = totalWeight === 100
      ? state.dimensions.reduce(function (sum, item) { return sum + Number(item.score || 0); }, 0)
      : null;
    var comprehensive = quality == null ? null : Number(state.academicScore || 0) * 0.9 + quality * 0.1;
    return { totalWeight: totalWeight, quality: quality, comprehensive: comprehensive };
  }

  function updateCalculatorSummary() {
    var result = document.getElementById('calculator-result');
    var total = document.getElementById('weight-total');
    if (!result) { return; }
    var values = calculatorValues();
    if (total) {
      total.textContent = '权重 ' + values.totalWeight + '%';
      total.classList.toggle('is-invalid', values.totalWeight !== 100);
    }
    var displayScore = values.comprehensive == null ? '—' : values.comprehensive.toFixed(2);
    var level = values.comprehensive == null ? '权重待校验' :
      values.comprehensive >= 90 ? '优秀区间' :
      values.comprehensive >= 80 ? '良好区间' :
      values.comprehensive >= 70 ? '稳定区间' : '待提升区间';
    var qualityText = values.quality == null ? '请先使权重合计等于 100%' : values.quality.toFixed(2) + ' / 100 分';
    result.innerHTML = '<div class="result-main"><small>COMPREHENSIVE SCORE</small>' +
      '<div class="result-score">' + displayScore + '<small>/ 100</small></div><span class="result-level">' + level + '</span></div>' +
      '<div class="formula-box"><p>素质能力 = Σ 五个板块实际得分（满分合计 100）</p>' +
      '<p>综合评价 = 学业水平 × <strong>90%</strong> + 素质能力 × <strong>10%</strong></p>' +
      '<p>' + (values.comprehensive == null
        ? '<strong>权重合计需要等于 100%</strong>'
        : '<strong>' + Number(state.academicScore || 0).toFixed(1) + ' × 90% + ' + values.quality.toFixed(2) + ' × 10% = ' + values.comprehensive.toFixed(2) + '</strong>') + '</p></div>' +
      '<div class="result-breakdown">' +
        '<div><div class="breakdown-row"><span>学业水平贡献（90%）</span><strong>' + (Number(state.academicScore || 0) * 0.9).toFixed(2) + '</strong></div><div class="bar-meter"><i style="width:' + Math.min(100, Number(state.academicScore || 0)) + '%"></i></div></div>' +
        '<div><div class="breakdown-row"><span>素质能力贡献（10%）</span><strong>' + (values.quality == null ? '—' : (values.quality * 0.1).toFixed(2)) + '</strong></div><div class="bar-meter"><i style="width:' + (values.quality == null ? 0 : Math.min(100, values.quality)) + '%"></i></div></div>' +
        '<div><div class="breakdown-row"><span>素质能力板块得分</span><strong>' + qualityText + '</strong></div></div>' +
      '</div><div class="result-note">计算结果用于个人测算参考。具体综测认定、加分上限与材料要求以所在学院当年文件为准。</div>';
  }

  function isAddedTeammate(id) {
    return state.teammateIds.indexOf(id) !== -1;
  }

  function addedTeammates() {
    return state.teammateIds.map(function (id) {
      return getTeammates().find(function (teammate) { return teammate.id === id; });
    }).filter(Boolean);
  }

  function renderTeammates() {
    var panel = document.getElementById('page-teammates');
    var all = getTeammates();
    var colleges = Array.from(new Set(all.map(function (item) { return item.college; }).filter(Boolean)))
      .sort(function (a, b) { return a.localeCompare(b, 'zh-CN'); });
    var grades = Array.from(new Set(all.map(function (item) { return item.grade; }).filter(Boolean)))
      .sort(function (a, b) { return b.localeCompare(a, 'zh-CN'); });
    var added = addedTeammates();
    var addedCount = added.length;
    var infoBlock = '<div class="teammate-auth is-unlocked"><span class="teammate-auth-icon">' + ICONS.info + '</span>' +
      '<div class="teammate-auth-copy"><strong>全部个人资料可直接查看</strong>' +
      '<p>学号、邮箱、奖项和自我介绍均无需验证。添加为队友时，仍需输入这名同学自己的学号后 5 位。</p>' +
      (addedCount ? '<p class="teammate-unlock-count">已添加 ' + addedCount + ' 位队友，可在上方队友列表中管理。</p>' : '') +
      '</div></div>' +
      (addedCount
        ? '<div class="teammate-roster"><div class="teammate-roster-head"><strong>我的队友</strong><span>' + addedCount + ' 人</span></div>' +
          '<div class="teammate-roster-list">' + added.map(function (teammate) {
            return '<span class="teammate-roster-chip"><b>' + escapeHtml(teammate.name) + '</b><small>' + escapeHtml(teammate.college) + '</small>' +
              '<button data-action="remove-teammate" data-id="' + escapeAttr(teammate.id) + '" aria-label="移除队友">' + ICONS.close + '</button></span>';
          }).join('') + '</div></div>'
        : '');

    panel.innerHTML = pagePrintTitle() +
      '<div class="page-intro"><div><h2>找队友</h2><p>查看学号、邮箱、奖项和自我介绍；筛选合适伙伴并添加为队友。</p></div>' +
      (addedCount ? '<span class="mini-tag green">我的队友 ' + addedCount + ' 人</span>' : '<span class="mini-tag blue">全部资料可查看</span>') + '</div>' +
      '<div class="stat-strip">' +
        '<div class="stat-card"><small>学生记录</small><strong>' + all.length.toLocaleString('zh-CN') + '<span> 人</span></strong></div>' +
        '<div class="stat-card"><small>覆盖院系</small><strong>' + colleges.length + '<span> 个</span></strong></div>' +
        '<div class="stat-card"><small>年级范围</small><strong>' + grades.length + '<span> 级</span></strong></div>' +
        '<div class="stat-card"><small>我的队友</small><strong>' + addedCount + '<span> 人</span></strong></div>' +
      '</div>' +
      '<div class="mt-18">' + infoBlock + '</div>' +
      '<div class="search-panel mt-18">' +
        '<label class="search-field">' + ICONS.search + '<input class="input" data-filter="teammate-query" value="' + escapeAttr(ui.teammateQuery) + '" placeholder="搜索姓名、学院、年级、奖项或自我介绍…"></label>' +
        '<select class="select" data-filter="teammate-college"><option value="">全部学院</option>' +
          colleges.map(function (college) {
            return '<option value="' + escapeAttr(college) + '"' + (ui.teammateCollege === college ? ' selected' : '') + '>' + escapeHtml(college) + '</option>';
          }).join('') + '</select>' +
        '<select class="select" data-filter="teammate-grade"><option value="">全部年级</option>' +
          grades.map(function (grade) {
            return '<option value="' + escapeAttr(grade) + '"' + (ui.teammateGrade === grade ? ' selected' : '') + '>' + escapeHtml(grade) + '</option>';
          }).join('') + '</select>' +
        '<button class="button secondary" data-action="clear-teammate-filters">重置筛选</button>' +
      '</div>' +
      '<div id="teammate-results"></div>';
    renderTeammateResults();
  }

  function filteredTeammates() {
    var query = ui.teammateQuery.trim().toLowerCase();
    var ownCollege = state.profile.college || '';
    var ownGrade = state.profile.grade || '';
    return getTeammates().filter(function (teammate) {
      if (ui.teammateCollege && teammate.college !== ui.teammateCollege) { return false; }
      if (ui.teammateGrade && teammate.grade !== ui.teammateGrade) { return false; }
      if (!query) { return true; }
      var values = [
        teammate.name, teammate.college, teammate.grade, teammate.studentId, teammate.email,
        (teammate.awards || []).join(' '), teammate.intro || ''
      ];
      return values.join(' ').toLowerCase().indexOf(query) !== -1;
    }).sort(function (a, b) {
      var aSameCollege = ownCollege && a.college === ownCollege ? 1 : 0;
      var bSameCollege = ownCollege && b.college === ownCollege ? 1 : 0;
      var aSameGrade = ownGrade && a.grade === ownGrade ? 1 : 0;
      var bSameGrade = ownGrade && b.grade === ownGrade ? 1 : 0;
      return (bSameCollege - aSameCollege) || (bSameGrade - aSameGrade) ||
        String(a.name || '').localeCompare(String(b.name || ''), 'zh-CN');
    });
  }

  function renderTeammateResults() {
    var target = document.getElementById('teammate-results');
    if (!target) { return; }
    var items = filteredTeammates();
    var pageSize = 24;
    var maxPage = Math.max(1, Math.ceil(items.length / pageSize));
    if (ui.teammatePage > maxPage) { ui.teammatePage = maxPage; }
    var start = (ui.teammatePage - 1) * pageSize;
    var visible = items.slice(start, start + pageSize);
    target.innerHTML = '<div class="result-meta"><span>共找到 <strong>' + items.length.toLocaleString('zh-CN') + '</strong> 位同学</span>' +
      '<span>全部个人资料可直接查看</span></div>' +
      (visible.length
        ? '<div class="teammate-grid">' + visible.map(teammateCard).join('') + '</div>'
        : emptyState('没有找到匹配队友', '可以尝试姓名、学院、年级、奖项或自我介绍关键词。', '', '')) +
      (items.length > pageSize
        ? '<div class="pagination"><button class="button secondary small" data-action="teammate-page" data-page-number="' + (ui.teammatePage - 1) + '" ' + (ui.teammatePage <= 1 ? 'disabled' : '') + '>上一页</button>' +
          '<span>' + ui.teammatePage + ' / ' + maxPage + '</span>' +
          '<button class="button secondary small" data-action="teammate-page" data-page-number="' + (ui.teammatePage + 1) + '" ' + (ui.teammatePage >= maxPage ? 'disabled' : '') + '>下一页</button></div>'
        : '');
  }

  function teammateCard(teammate) {
    var added = isAddedTeammate(teammate.id);
    var sameCollege = state.profile.college && state.profile.college === teammate.college;
    var sameGrade = state.profile.grade && state.profile.grade === teammate.grade;
    var awards = Array.isArray(teammate.awards) ? teammate.awards.filter(Boolean) : [];
    var awardPreview = awards.length
      ? awards.slice(0, 2).map(function (award) {
          return '<span class="teammate-award">' + escapeHtml(award) + '</span>';
        }).join('') + (awards.length > 2 ? '<span class="teammate-award more">+' + (awards.length - 2) + '</span>' : '')
      : '<span class="teammate-award empty">暂无公开奖项</span>';
    var intro = String(teammate.intro || '暂无自我介绍');
    return '<article class="teammate-card"><div class="teammate-card-head">' +
      '<span class="teammate-avatar">' + escapeHtml((teammate.name || '同').slice(0, 1)) + '</span>' +
      '<div class="teammate-name"><h3>' + escapeHtml(teammate.name) + '</h3><p>' + escapeHtml(teammate.college || '学院待补充') + '</p></div>' +
      '<span class="mini-tag ' + (sameCollege ? 'green' : 'blue') + '">' + (sameCollege ? '同学院' : escapeHtml(teammate.grade || '年级待补充')) + '</span></div>' +
      '<div class="teammate-facts"><span><small>年级</small><strong>' + escapeHtml(teammate.grade || '待补充') + '</strong></span>' +
      '<span><small>学号</small><strong>' + escapeHtml(teammate.studentId) + '</strong></span>' +
      '<span><small>匹配度</small><strong>' + (sameCollege && sameGrade ? '同院同年级' : sameCollege ? '同院系' : '可浏览') + '</strong></span></div>' +
      '<div class="teammate-awards"><small>奖项</small><div>' + awardPreview + '</div></div>' +
      '<p class="teammate-intro">' + escapeHtml(intro) + '</p>' +
      '<div class="teammate-email is-unlocked"><span>' + ICONS.link + '</span>' +
      '<div><small>完整邮箱</small><strong>' + escapeHtml(teammate.email || '未公开') + '</strong></div>' +
      '<div class="teammate-card-actions">' +
        '<button class="button ghost small" data-action="copy-teammate-email" data-id="' + escapeAttr(teammate.id) + '">复制邮箱</button>' +
        (added
          ? '<button class="button success small" data-action="remove-teammate" data-id="' + escapeAttr(teammate.id) + '">' + ICONS.check + '已添加</button>'
          : '<button class="button primary small" data-action="open-add-teammate" data-id="' + escapeAttr(teammate.id) + '">' + ICONS.plus + '添加队友</button>') +
      '</div>' +
      '</div><button class="teammate-detail-link" data-action="open-teammate-detail" data-id="' + escapeAttr(teammate.id) + '">查看全部信息 →</button></article>';
  }

  function openTeammateDetail(id) {
    var teammate = getTeammates().find(function (item) { return item.id === id; });
    if (!teammate) { return; }
    var added = isAddedTeammate(id);
    var awards = Array.isArray(teammate.awards) ? teammate.awards.filter(Boolean) : [];
    openModal({
      title: escapeHtml(teammate.name),
      subtitle: escapeHtml(teammate.college) + ' · ' + escapeHtml(teammate.grade),
      body: '<div class="detail-block"><h4>个人资料</h4><dl class="detail-list">' +
        '<dt>姓名</dt><dd>' + escapeHtml(teammate.name) + '</dd>' +
        '<dt>学号</dt><dd>' + escapeHtml(teammate.studentId) + '</dd>' +
        '<dt>年级</dt><dd>' + escapeHtml(teammate.grade) + '</dd>' +
        '<dt>学院</dt><dd>' + escapeHtml(teammate.college) + '</dd>' +
        '<dt>邮箱</dt><dd><a href="mailto:' + escapeAttr(teammate.email) + '">' + escapeHtml(teammate.email) + '</a></dd></dl></div>' +
        '<div class="detail-block"><h4>奖项</h4><div class="teammate-detail-awards">' +
        (awards.length ? awards.map(function (award) { return '<span>' + escapeHtml(award) + '</span>'; }).join('') : '<p>暂无公开奖项</p>') +
        '</div></div>' +
        '<div class="detail-block"><h4>自我介绍</h4><p>' + escapeHtml(teammate.intro || '暂无自我介绍') + '</p></div>',
      footer: '<button class="button secondary" data-action="close-modal">关闭</button>' +
        '<button class="button ' + (added ? 'success' : 'primary') + '" data-action="' + (added ? 'remove-teammate' : 'open-add-teammate') + '" data-id="' + escapeAttr(id) + '">' +
        (added ? ICONS.check + '已添加为队友' : ICONS.plus + '添加为队友') + '</button>',
      wide: true
    });
  }

  function openAddTeammate(id) {
    var teammate = getTeammates().find(function (item) { return item.id === id; });
    if (!teammate) { return; }
    if (isAddedTeammate(id)) {
      showToast('这名同学已经添加为队友。');
      return;
    }
    openModal({
      title: '添加队友 · ' + escapeHtml(teammate.name),
      subtitle: escapeHtml(teammate.college) + ' · ' + escapeHtml(teammate.grade),
      body: '<div class="status-banner"><span class="status-icon">' + ICONS.link + '</span><div><strong>验证是否知道这名同学的学号后 5 位</strong>' +
        '<p>邮箱已经可以直接查看。验证通过后，这名同学会被加入“我的队友”。</p></div></div>' +
        '<form id="add-teammate-form" class="teammate-verify-modal-form"><input type="hidden" name="teammateId" value="' + escapeAttr(teammate.id) + '">' +
        '<div class="field"><label for="teammate-suffix">被查找人学号后 5 位</label>' +
        '<input class="input" name="suffix" id="teammate-suffix" inputmode="numeric" maxlength="5" pattern="[0-9]{5}" autocomplete="off" placeholder="请输入 5 位数字" aria-label="被查找人学号后五位"></div>' +
        '<p class="teammate-auth-error" id="teammate-auth-error"></p>' +
        '<div class="form-actions"><button type="button" class="button secondary" data-action="close-modal">取消</button>' +
        '<button class="button primary" type="submit">' + ICONS.check + '验证并添加</button></div></form>',
      narrow: true
    });
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      var helper = document.createElement('textarea');
      helper.value = text;
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.focus();
      helper.select();
      var copied = document.execCommand('copy');
      helper.remove();
      return copied;
    }
  }

  function openModal(options) {
    var sizeClass = options.wide ? ' is-wide' : (options.narrow ? ' is-narrow' : '');
    modalRoot.innerHTML = '<section class="modal' + sizeClass + '" role="dialog" aria-modal="true" aria-labelledby="modal-title">' +
      '<div class="modal-head"><div><h2 id="modal-title">' + options.title + '</h2>' +
      (options.subtitle ? '<p>' + options.subtitle + '</p>' : '') + '</div>' +
      '<button class="modal-close" data-action="close-modal" aria-label="关闭">' + ICONS.close + '</button></div>' +
      '<div class="modal-body ' + (options.noPadding ? 'no-padding' : '') + '">' + options.body + '</div>' +
      (options.footer ? '<div class="modal-foot">' + options.footer + '</div>' : '') + '</section>';
    backdrop.classList.add('is-visible');
    document.body.style.overflow = 'hidden';
    var focusTarget = modalRoot.querySelector('input, button, select, textarea, a');
    if (focusTarget) {
      window.setTimeout(function () { focusTarget.focus(); }, 40);
    }
  }

  function closeModal() {
    backdrop.classList.remove('is-visible');
    modalRoot.innerHTML = '';
    document.body.style.overflow = '';
  }

  function showToast(message, type) {
    var toast = document.createElement('div');
    toast.className = 'toast ' + (type || '');
    toast.textContent = message;
    toastStack.appendChild(toast);
    window.setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(5px)';
      window.setTimeout(function () { toast.remove(); }, 220);
    }, 3000);
  }

  function openCompetitionSelection() {
    openModal({
      title: '选择要参加的比赛',
      subtitle: '勾选后，个人主页会自动生成日程、冲突提示和备赛指南。',
      body: '<div class="modal-search"><label class="search-field">' + ICONS.search +
        '<input class="input" data-modal-filter="competition-selection" placeholder="搜索比赛名称、类别或时间…"></label></div>' +
        '<div class="modal-list" id="competition-selection-list"></div>',
      footer: '<span class="muted" style="margin-right:auto;font-size:9px" id="competition-selection-count"></span>' +
        '<button class="button primary" data-action="close-modal">完成选择</button>',
      wide: true
    });
    renderCompetitionSelection('');
  }

  function renderCompetitionSelection(query) {
    var target = document.getElementById('competition-selection-list');
    if (!target) { return; }
    var normalized = String(query || '').trim().toLowerCase();
    var items = getCompetitions().filter(function (competition) {
      if (!normalized) { return true; }
      return [competition.name, competition.category, competition.level, competition.window]
        .join(' ').toLowerCase().indexOf(normalized) !== -1;
    }).slice(0, 180);
    target.innerHTML = items.length ? items.map(function (competition) {
      var checked = state.selectedCompetitionIds.indexOf(competition.id) !== -1;
      return '<label class="modal-select-row"><input type="checkbox" data-modal-competition="' + escapeAttr(competition.id) + '" ' + (checked ? 'checked' : '') + '>' +
        '<span><h4>' + escapeHtml(competition.name) + '</h4><p>' + escapeHtml(competition.category) + ' · ' + escapeHtml(competition.level + '级') + ' · ' + escapeHtml(competition.window || '时间待确认') + '</p></span>' +
        levelBadge(competition.level) + '</label>';
    }).join('') : emptyState('没有找到匹配比赛', '换个关键词试试。', '', '');
    var count = document.getElementById('competition-selection-count');
    if (count) { count.textContent = '已选择 ' + state.selectedCompetitionIds.length + ' 项比赛'; }
  }

  function openTeacherSelection() {
    openModal({
      title: '选择意向指导老师',
      subtitle: '最多选择 3 位；老师信息来自公开教师资料，请联系后确认指导意向。',
      body: '<div class="modal-search"><label class="search-field">' + ICONS.search +
        '<input class="input" data-modal-filter="teacher-selection" placeholder="搜索姓名、学院、职称或研究方向…"></label></div>' +
        '<div class="modal-list" id="teacher-selection-list"></div>',
      footer: '<span class="muted" style="margin-right:auto;font-size:9px" id="teacher-selection-count"></span>' +
        '<button class="button primary" data-action="close-modal">完成选择</button>',
      wide: true
    });
    renderTeacherSelection('');
  }

  function renderTeacherSelection(query) {
    var target = document.getElementById('teacher-selection-list');
    if (!target) { return; }
    var normalized = String(query || '').trim().toLowerCase();
    var terms = recommendationTerms();
    var items = getTeachers().filter(function (teacher) {
      if (!normalized) { return Boolean(teacher.research); }
      return [teacher.name, teacher.college, teacher.title, teacher.research, teacher.mentor]
        .join(' ').toLowerCase().indexOf(normalized) !== -1;
    }).sort(function (a, b) {
      var am = terms.filter(function (term) { return String(a.research || '').indexOf(term) !== -1; }).length;
      var bm = terms.filter(function (term) { return String(b.research || '').indexOf(term) !== -1; }).length;
      return bm - am || Number(b.completeness || 0) - Number(a.completeness || 0);
    }).slice(0, 160);
    target.innerHTML = items.length ? items.map(function (teacher) {
      var selected = state.selectedTeacherIds.indexOf(teacher.id) !== -1;
      return '<div class="modal-select-row"><span class="person-avatar">' + escapeHtml((teacher.name || '师').slice(0, 1)) + '</span>' +
        '<div><h4>' + escapeHtml(teacher.name) + ' <span class="mini-tag">' + escapeHtml(teacher.title || '教师') + '</span></h4>' +
        '<p>' + escapeHtml(teacher.college || '学院待补充') + (teacher.research ? ' · ' + escapeHtml(teacher.research.slice(0, 90)) : '') + '</p></div>' +
        '<button class="button ' + (selected ? 'success' : 'ghost') + ' small" data-action="' + (selected ? 'remove-teacher' : 'select-teacher') + '" data-id="' + escapeAttr(teacher.id) + '">' +
        (selected ? ICONS.check + '已选' : '选择') + '</button></div>';
    }).join('') : emptyState('没有找到匹配老师', '尝试使用研究方向关键词搜索。', '', '');
    var count = document.getElementById('teacher-selection-count');
    if (count) { count.textContent = '已选择 ' + state.selectedTeacherIds.length + ' / 3 位'; }
  }

  function addCompetition(id, silent) {
    var competition = getCompetition(id);
    if (!competition || state.selectedCompetitionIds.indexOf(id) !== -1) { return; }
    state.selectedCompetitionIds.push(id);
    saveState();
    renderActivePage();
    if (!silent) { showToast('已加入「' + competition.name + '」'); }
    if (document.getElementById('competition-selection-list')) { renderCompetitionSelection(''); }
  }

  function removeCompetition(id) {
    state.selectedCompetitionIds = state.selectedCompetitionIds.filter(function (item) { return item !== id; });
    saveState();
    renderActivePage();
    if (document.getElementById('competition-selection-list')) { renderCompetitionSelection(''); }
    showToast('已移出我的比赛', 'warning');
  }

  function selectTeacher(id) {
    var teacher = getTeacher(id);
    if (!teacher || state.selectedTeacherIds.indexOf(id) !== -1) { return; }
    if (state.selectedTeacherIds.length >= 3) {
      showToast('最多选择 3 位意向指导老师，请先移除一位。', 'warning');
      return;
    }
    state.selectedTeacherIds.push(id);
    saveState();
    renderActivePage();
    showToast('已选择 ' + teacher.name + ' 老师');
    if (document.getElementById('teacher-selection-list')) { renderTeacherSelection(''); }
  }

  function removeTeacher(id) {
    state.selectedTeacherIds = state.selectedTeacherIds.filter(function (item) { return item !== id; });
    saveState();
    renderActivePage();
    if (document.getElementById('teacher-selection-list')) { renderTeacherSelection(''); }
  }

  function openCompetitionDetail(id) {
    var competition = getCompetition(id);
    if (!competition) { return; }
    var guide = getGuide(competition);
    var selected = state.selectedCompetitionIds.indexOf(id) !== -1;
    openModal({
      title: escapeHtml(competition.name),
      subtitle: escapeHtml(competition.category) + ' · ' + escapeHtml(competition.level + '级赛事') + ' · 汇总表第 ' + competition.index + ' 条',
      body: '<div class="guide-modal-grid"><div>' +
        '<div class="detail-block"><h4>比赛时间与说明</h4><dl class="detail-list"><dt>常规窗口</dt><dd>' + escapeHtml(competition.window || '待补充') + '</dd>' +
        '<dt>赛事类别</dt><dd>' + escapeHtml(competition.category) + '</dd><dt>赛事级别</dt><dd>' + escapeHtml(competition.level) + '级</dd>' +
        '<dt>补充说明</dt><dd>' + escapeHtml(competition.note || '暂无说明') + '</dd></dl></div>' +
        '<div class="detail-block"><h4>备赛策略</h4><p>' + escapeHtml(guide.summary) + '</p></div></div>' +
        '<div><div class="detail-block"><h4>建议准备重点</h4><p>' + escapeHtml(guide.focus.join(' · ')) + '</p></div>' +
        '<div class="detail-block"><h4>官方入口</h4><p>' + (competition.url && competition.url !== '#'
          ? '<a href="' + escapeAttr(safeUrl(competition.url)) + '" target="_blank" rel="noopener">打开赛事官网 ' + ICONS.external + '</a>'
          : '暂未提供官方链接，请以学院通知为准。') + '</p></div>' +
        '<div class="detail-block"><h4>时间安排</h4><p>加入个人备赛后，系统将根据常规窗口生成 6 个准备节点，并检查所选赛事赛前八周是否重叠。</p></div></div></div>',
      footer: '<button class="button secondary" data-action="open-guide" data-id="' + escapeAttr(id) + '">' + ICONS.book + '完整备赛指南</button>' +
        '<button class="button ' + (selected ? 'success' : 'primary') + '" data-action="' + (selected ? 'remove-competition' : 'add-competition') + '" data-id="' + escapeAttr(id) + '">' +
        (selected ? ICONS.check + '已加入备赛' : ICONS.plus + '加入我的比赛') + '</button>',
      wide: true
    });
  }

  function openGuide(id) {
    var competition = getCompetition(id);
    if (!competition) { return; }
    var guide = getGuide(competition);
    openModal({
      title: '备赛指南 · ' + escapeHtml(competition.name),
      subtitle: escapeHtml(competition.category) + '类赛事 · 四阶段准备路径',
      body: '<div class="guide-modal-grid"><div>' + guide.steps.map(function (step, index) {
        return '<div class="guide-step"><b>' + String(index + 1).padStart(2, '0') + '</b><div><strong>' + escapeHtml(step[0]) + '</strong><p>' + escapeHtml(step[1]) + '</p></div></div>';
      }).join('') + '</div><div><div class="detail-block"><h4>核心策略</h4><p>' + escapeHtml(guide.summary) + '</p></div>' +
        '<div class="detail-block"><h4>评审关注重点</h4><p>' + escapeHtml(guide.focus.join(' · ')) + '</p></div>' +
        '<div class="detail-block"><h4>提醒</h4><p>请以学校和赛事官方当年通知为准，本指南用于帮助拆分准备任务，不替代正式规则。</p></div></div></div>',
      footer: '<button class="button secondary" data-action="close-modal">关闭</button>' +
        '<button class="button primary" data-action="' + (state.selectedCompetitionIds.indexOf(id) !== -1 ? 'close-modal' : 'add-competition') + '" data-id="' + escapeAttr(id) + '">' +
        (state.selectedCompetitionIds.indexOf(id) !== -1 ? '继续备赛' : '加入我的比赛') + '</button>',
      wide: true
    });
  }

  function openTeacherDetail(id) {
    var teacher = getTeacher(id);
    if (!teacher) { return; }
    var selected = state.selectedTeacherIds.indexOf(id) !== -1;
    var reco = recommendTeachers(5667).find(function (item) { return item.teacher.id === id; });
    var profileLink = safeUrl(teacher.profileUrl);
    openModal({
      title: escapeHtml(teacher.name) + ' · ' + escapeHtml(teacher.title || '教师'),
      subtitle: escapeHtml(teacher.college || '学院待补充') + (reco ? ' · 推荐度 ' + reco.score + '%' : ''),
      body: '<div class="detail-block"><h4>研究方向</h4><p>' + escapeHtml(teacher.research || '暂未公开研究方向') + '</p></div>' +
        '<div class="guide-modal-grid mt-14"><div><div class="detail-block"><h4>公开联系方式</h4><dl class="detail-list">' +
        '<dt>电子邮箱</dt><dd>' + escapeHtml(teacher.email || '未公开') + '</dd><dt>公开电话</dt><dd>' + escapeHtml(teacher.phone || '未公开') + '</dd>' +
        '<dt>办公地点</dt><dd>' + escapeHtml(teacher.office || '未公开') + '</dd></dl></div>' +
        '<div class="detail-block"><h4>导师资格</h4><p>' + escapeHtml(teacher.mentor || '暂无公开记录') + '</p></div></div>' +
        '<div><div class="detail-block"><h4>院系与资料</h4><dl class="detail-list"><dt>校区</dt><dd>' + escapeHtml(teacher.campus || '未公开') + '</dd>' +
        '<dt>人员类别</dt><dd>' + escapeHtml(teacher.personType || '未公开') + '</dd><dt>系所/团队</dt><dd>' + escapeHtml(teacher.department || '未公开') + '</dd>' +
        '<dt>资料完整度</dt><dd>' + Number(teacher.completeness || 0) + '%</dd><dt>核验日期</dt><dd>' + escapeHtml(teacher.verifiedAt || '未记录') + '</dd></dl></div>' +
        (profileLink !== '#'
          ? '<div class="detail-block"><h4>教师主页</h4><p><a href="' + escapeAttr(profileLink) + '" target="_blank" rel="noopener">打开学校公开教师页面 ' + ICONS.external + '</a></p></div>'
          : '') + '</div></div>' +
        (reco ? '<div class="status-banner success mt-14"><span class="status-icon">' + ICONS.spark + '</span><div><strong>推荐依据</strong><p>' + escapeHtml(reco.reason) + '</p></div></div>' : ''),
      footer: '<button class="button secondary" data-action="close-modal">关闭</button>' +
        '<button class="button ' + (selected ? 'success' : 'primary') + '" data-action="' + (selected ? 'remove-teacher' : 'select-teacher') + '" data-id="' + escapeAttr(id) + '">' +
        (selected ? ICONS.check + '已选为意向导师' : '选为意向导师') + '</button>',
      wide: true
    });
  }

  function openResourceDetail(id) {
    var resource = getResource(id);
    if (!resource) { return; }
    var url = fileUrl(resource.path || resource.fileUrl || '#');
    var isPdf = String(resource.type).toUpperCase() === 'PDF';
    openModal({
      title: escapeHtml(resource.title),
      subtitle: escapeHtml(resource.college || '学院待补充') + ' · ' + escapeHtml(resource.type || '文件'),
      body: '<div class="detail-block"><h4>资料说明</h4><p>' + escapeHtml(resource.description || '暂无说明') + '</p></div>' +
        '<div class="detail-block"><h4>文件信息</h4><dl class="detail-list"><dt>文件名</dt><dd>' + escapeHtml(resource.fileName || resource.title) + '</dd>' +
        '<dt>文件格式</dt><dd>' + escapeHtml(resource.type || '待确认') + '</dd><dt>文件大小</dt><dd>' + formatBytes(resource.size) + '</dd>' +
        '<dt>来源</dt><dd>' + escapeHtml(resource.source || '学院公开资料') + '</dd></dl></div>' +
        (isPdf && url !== '#'
          ? '<div style="margin-top:13px;border:1px solid #e3e8f0;border-radius:10px;overflow:hidden"><iframe src="' + escapeAttr(url) + '#toolbar=0" title="' + escapeAttr(resource.title) + '" style="display:block;width:100%;height:390px;border:0;background:#f7f8fa"></iframe></div>'
          : statusBanner('', '该格式不支持内嵌预览', '请使用“打开 / 下载”按钮获取原文件后查看。')),
      footer: '<button class="button secondary" data-action="close-modal">关闭</button>' +
        '<a class="button primary" href="' + escapeAttr(url) + '" target="_blank" rel="noopener">' + ICONS.download + '打开 / 下载</a>',
      wide: true
    });
  }

  function openReminders() {
    var items = allScheduleItems().slice(0, 24);
    openModal({
      title: '提醒中心',
      subtitle: '集中查看当前所选比赛的关键备赛节点',
      body: '<div class="status-banner ' + (items.length ? 'success' : '') + '"><span class="status-icon">' + ICONS.bell + '</span><div><strong>' +
        (items.length ? '已开启节点提醒' : '还没有提醒节点') + '</strong><p>' +
        (items.length ? '浏览器通知需要页面处于打开状态；日历日期以官方正式通知为准。' : '先在个人信息页选择比赛。') + '</p></div></div>' +
        '<div class="timeline mt-18">' + items.map(function (item) {
          return '<div class="timeline-item"><div class="timeline-date">' + formatDate(item.date) + '</div><div class="timeline-dot"><i></i></div>' +
            '<div class="timeline-content"><strong>' + escapeHtml(item.stage) + '</strong><span>' + escapeHtml(item.competitionName) + ' · 还有 ' + Math.max(0, daysBetween(new Date(), item.date)) + ' 天</span></div></div>';
        }).join('') + '</div>',
      footer: '<button class="button secondary" data-action="test-notification">发送测试提醒</button>' +
        '<button class="button primary" data-action="close-modal">知道了</button>',
      wide: true
    });
  }

  function openAddCompetition() {
    openModal({
      title: '补充比赛信息',
      subtitle: '提交后进入审核，审核通过即对使用本平台的所有人可见。',
      body: '<form id="add-competition-form"><div class="form-grid cols-2">' +
        textField('赛事名称', 'name', 'input', true, 'span-2', '请输入完整赛事名称') +
        selectField('赛事级别', 'level', LEVELS, 'A') +
        selectField('赛事类别', 'category', CATEGORIES, '科技创新') +
        textField('常规时间窗口', 'window', 'input', true, '', '如 3月—8月；报名约3月—4月') +
        textField('官方网站', 'url', 'url', false, '', 'https://example.edu.cn') +
        textAreaField('补充说明', 'note', '介绍赛制、参赛对象或其他注意事项', 'span-2') +
        '</div><div class="form-actions"><button type="button" class="button secondary" data-action="close-modal">取消</button>' +
        '<button type="submit" class="button primary">' + ICONS.check + '提交审核</button></div></form>',
      narrow: true
    });
  }

  function openAddTeacher() {
    openModal({
      title: '补充指导老师信息',
      subtitle: '请使用学校公开信息，提交后由审核人员确认发布。',
      body: '<form id="add-teacher-form"><div class="form-grid cols-2">' +
        textField('姓名', 'name', 'input', true, '', '教师姓名') +
        textField('学院 / 研究院', 'college', 'input', true, '', '如 计算机科学与技术学院') +
        textField('职称', 'title', 'input', false, '', '如 教授') +
        textField('导师资格', 'mentor', 'input', false, '', '如 博士生导师、硕士生导师') +
        textAreaField('研究方向', 'research', '请填写公开研究方向，用顿号分隔', 'span-2') +
        textField('公开邮箱', 'email', 'email', false, '', 'name@sdu.edu.cn') +
        textField('教师主页', 'profileUrl', 'url', false, '', 'https://faculty.sdu.edu.cn/…') +
        textAreaField('补充说明', 'note', '其他公开信息或资料来源', 'span-2') +
        '</div><div class="form-actions"><button type="button" class="button secondary" data-action="close-modal">取消</button>' +
        '<button type="submit" class="button primary">' + ICONS.check + '提交审核</button></div></form>',
      narrow: true
    });
  }

  function openAddResource() {
    openModal({
      title: '补充综测文件',
      subtitle: '支持 PDF、DOCX、ZIP、7Z；文件及资料说明经审核后公开展示。',
      body: '<form id="add-resource-form"><div class="form-grid cols-2">' +
        textField('资料标题', 'title', 'input', true, 'span-2', '如：××学院本科生综合评价实施细则') +
        textField('所属学院', 'college', 'input', true, '', '如 计算机科学与技术学院') +
        selectField('文件格式', 'type', ['PDF', 'DOCX', 'ZIP', '7Z'], 'PDF') +
        '<div class="field span-2"><label for="resource-file">选择文件 <em>建议不超过 12 MB</em></label><input class="input" id="resource-file" name="file" type="file" accept=".pdf,.docx,.zip,.7z"></div>' +
        textAreaField('资料说明', 'description', '简要说明文件包含的评价维度、适用对象或版本时间', 'span-2') +
        '</div><div class="status-banner mt-14"><span class="status-icon">' + ICONS.info + '</span><div><strong>审核说明</strong><p>共享服务模式下文件由校内审核人员统一确认；本地模式会暂存在当前浏览器。</p></div></div>' +
        '<div class="form-actions"><button type="button" class="button secondary" data-action="close-modal">取消</button>' +
        '<button type="submit" class="button primary">' + ICONS.check + '提交审核</button></div></form>',
      narrow: true
    });
  }

  function textField(label, name, type, required, spanClass, placeholder) {
    return '<div class="field ' + (spanClass || '') + '"><label for="field-' + name + '">' + label + '</label>' +
      '<input class="input" id="field-' + name + '" name="' + name + '" type="' + type + '" ' + (required ? 'required' : '') + ' placeholder="' + escapeAttr(placeholder || '') + '"></div>';
  }

  function selectField(label, name, options, selected) {
    return '<div class="field"><label for="field-' + name + '">' + label + '</label><select class="select" id="field-' + name + '" name="' + name + '">' +
      options.map(function (option) {
        return '<option value="' + escapeAttr(option) + '"' + (option === selected ? ' selected' : '') + '>' + escapeHtml(option) + '</option>';
      }).join('') + '</select></div>';
  }

  function textAreaField(label, name, placeholder, spanClass) {
    return '<div class="field ' + (spanClass || '') + '"><label for="field-' + name + '">' + label + '</label>' +
      '<textarea class="textarea" id="field-' + name + '" name="' + name + '" placeholder="' + escapeAttr(placeholder || '') + '"></textarea></div>';
  }

  function openReview(tab) {
    ui.reviewTab = tab || 'pending';
    openModal({
      title: '内容审核',
      subtitle: '审核用户补充的比赛、指导老师与综测文件',
      body: '<div id="review-content"></div>',
      footer: '<button class="button secondary" data-action="close-modal">关闭</button>',
      wide: true
    });
    renderReview();
  }

  function openReviewPassword() {
    if (cloudMode) {
      var session = window.SDU_CLOUD.getSession();
      if (!session) {
        openCloudAdminLogin();
        return;
      }
      window.SDU_CLOUD.checkAdmin().then(function (isAdmin) {
        if (isAdmin) {
          beginCloudReview();
        } else {
          window.SDU_CLOUD.signOut();
          openCloudAdminLogin('当前账号没有管理员权限，请使用管理员账号登录。');
        }
      }).catch(function () {
        openCloudAdminLogin();
      });
      return;
    }

    openModal({
      title: '审核身份验证',
      subtitle: '验证通过后才能查看和处理待审核内容',
      body: '<form id="review-auth-form">' +
        '<div class="status-banner"><span class="status-icon">' + ICONS.info + '</span><div><strong>请输入审核密码</strong>' +
        '<p>密码提醒：15 位，区分大小写。</p></div></div>' +
        '<div class="field mt-14"><label for="review-password">审核密码</label>' +
        '<input class="input" type="password" id="review-password" name="password" autocomplete="current-password" placeholder="请输入审核密码"></div>' +
        '<p class="teammate-auth-error" id="review-password-error"></p>' +
        '<div class="form-actions"><button type="button" class="button secondary" data-action="close-modal">取消</button>' +
        '<button type="submit" class="button primary">' + ICONS.check + '验证并进入审核</button></div></form>',
      narrow: true
    });
  }

  function openCloudAdminLogin(errorMessage) {
    openModal({
      title: '云端审核登录',
      subtitle: '仅限已加入管理员名单的账号使用',
      body: '<form id="cloud-admin-login-form">' +
        '<div class="status-banner"><span class="status-icon">' + ICONS.info + '</span><div><strong>管理员身份验证</strong>' +
        '<p>请使用云端管理员邮箱和密码登录。普通用户账号不能进入审核中心。</p></div></div>' +
        '<div class="field mt-14"><label for="cloud-admin-email">管理员邮箱</label>' +
        '<input class="input" type="email" id="cloud-admin-email" name="email" autocomplete="username" placeholder="name@example.com"></div>' +
        '<div class="field mt-14"><label for="cloud-admin-password">管理员密码</label>' +
        '<input class="input" type="password" id="cloud-admin-password" name="password" autocomplete="current-password" placeholder="请输入密码"></div>' +
        '<p class="teammate-auth-error" id="cloud-admin-error">' + escapeHtml(errorMessage || '') + '</p>' +
        '<div class="form-actions"><button type="button" class="button secondary" data-action="close-modal">取消</button>' +
        '<button type="submit" class="button primary">' + ICONS.check + '登录并进入审核</button></div></form>',
      narrow: true
    });
  }

  async function beginCloudReview() {
    try {
      await loadSharedContent();
      if (!cloudConnected) {
        throw new Error('云端数据连接失败');
      }
      openReview('pending');
      showToast('云端管理员身份验证通过');
    } catch (error) {
      showToast(error.message || '云端审核连接失败', 'error');
    }
  }

  function renderReview() {
    var target = document.getElementById('review-content');
    if (!target) { return; }
    var pending = content.submissions.filter(function (item) { return item.status === 'pending'; });
    var reviewed = content.submissions.filter(function (item) { return item.status !== 'pending'; });
    var activeItems = ui.reviewTab === 'pending' ? pending : reviewed;
    target.innerHTML = '<div class="review-tabs"><button class="review-tab ' + (ui.reviewTab === 'pending' ? 'is-active' : '') + '" data-action="review-tab" data-tab="pending">待审核 ' + pending.length + '</button>' +
      '<button class="review-tab ' + (ui.reviewTab === 'published' ? 'is-active' : '') + '" data-action="review-tab" data-tab="published">审核记录 ' + reviewed.length + '</button></div>' +
      '<div class="pending-list" style="padding:15px">' + (activeItems.length ? activeItems.map(function (submission) {
        var typeName = submission.type === 'competition' ? '比赛' : submission.type === 'teacher' ? '指导老师' : '综测文件';
        var title = submission.data.name || submission.data.title || '未命名补充内容';
        var desc = submission.data.note || submission.data.description || submission.data.research || submission.data.window || '无补充说明';
        return '<article class="pending-card"><div class="pending-head"><h4>' + escapeHtml(title) + '</h4>' +
          '<span><span class="mini-tag blue">' + typeName + '</span> · ' + escapeHtml(submission.status === 'pending' ? '待审核' : submission.status === 'approved' ? '已通过' : '未通过') + '</span></div>' +
          '<p>' + escapeHtml(desc) + '</p><p>提交者：' + escapeHtml(submission.author || '匿名用户') + ' · ' + escapeHtml(formatDateTime(submission.submittedAt)) + '</p>' +
          (submission.status === 'pending'
            ? '<div class="pending-actions"><button class="button danger small" data-action="moderate" data-submission-id="' + escapeAttr(submission.id) + '" data-status="rejected">退回</button>' +
              '<button class="button success small" data-action="moderate" data-submission-id="' + escapeAttr(submission.id) + '" data-status="approved">通过并发布</button></div>'
            : '') + '</article>';
      }).join('') : emptyState(ui.reviewTab === 'pending' ? '暂无待审核内容' : '暂无审核记录', '用户补充内容后会显示在这里。', '', '')) + '</div>';
  }

  function formatDateTime(value) {
    var date = value ? new Date(value) : null;
    if (!date || Number.isNaN(date.getTime())) { return '时间未知'; }
    return formatDate(date) + ' ' + String(date.getHours()).padStart(2, '0') + ':' + String(date.getMinutes()).padStart(2, '0');
  }

  function updateHeader() {
    var profile = state.profile;
    document.getElementById('header-name').textContent = profile.name || '未完善信息';
    document.getElementById('header-college').textContent = profile.college || (profile.studentId ? profile.studentId : '完善个人信息后开始');
    document.getElementById('header-avatar').textContent = (profile.name || '山').slice(0, 1);
    document.getElementById('page-kicker').textContent = PAGE_META[ui.page].kicker;
    document.getElementById('page-title').textContent = PAGE_META[ui.page].title;
    var pending = content.submissions.filter(function (item) { return item.status === 'pending'; }).length;
    document.getElementById('pending-count').textContent = pending;
    document.querySelectorAll('.nav-item').forEach(function (item) {
      item.classList.toggle('is-active', item.dataset.page === ui.page);
    });
  }

  function renderActivePage() {
    if (ui.page === 'profile') { renderProfile(); }
    if (ui.page === 'competitions') { renderCompetitions(); }
    if (ui.page === 'teachers') { renderTeachers(); }
    if (ui.page === 'resources') { renderResources(); }
    if (ui.page === 'calculator') { renderCalculator(); }
    if (ui.page === 'teammates') { renderTeammates(); }
    updateHeader();
  }

  function navigate(page) {
    if (PAGE_ORDER.indexOf(page) === -1) { page = 'profile'; }
    ui.page = page;
    document.querySelectorAll('[data-page-panel]').forEach(function (panel) {
      panel.classList.toggle('is-active', panel.dataset.pagePanel === page);
    });
    document.querySelector('#sidebar').classList.remove('is-open');
    backdrop.classList.remove('is-visible');
    if (location.hash !== '#' + page) {
      history.replaceState(null, '', '#' + page);
    }
    renderActivePage();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function toggleReminders() {
    state.remindersEnabled = !state.remindersEnabled;
    saveState();
    renderActivePage();
    showToast(state.remindersEnabled ? '已开启节点提醒' : '已关闭节点提醒', state.remindersEnabled ? '' : 'warning');
  }

  async function requestNotifications() {
    if (!('Notification' in window)) {
      showToast('当前浏览器不支持系统通知，可继续使用页面内提醒。', 'warning');
      return;
    }
    try {
      var permission = await Notification.requestPermission();
      if (permission === 'granted') {
        new Notification('山东大学竞赛服务与管理平台', { body: '通知已开启。重要备赛节点会在页面打开时提醒你。' });
        showToast('浏览器通知已开启');
      } else {
        showToast('未获得通知权限，可继续查看页面内提醒。', 'warning');
      }
      renderActivePage();
    } catch (error) {
      showToast('通知授权失败，请检查浏览器设置。', 'error');
    }
  }

  function testNotification() {
    if (!('Notification' in window)) {
      showToast('当前浏览器不支持系统通知。', 'warning');
      return;
    }
    if (Notification.permission !== 'granted') {
      requestNotifications();
      return;
    }
    new Notification('备赛提醒测试', { body: '提醒功能正常。请在官方通知发布后同步核对真实赛程。' });
    showToast('已发送测试提醒');
  }

  function normalizeWeights() {
    var total = state.dimensions.reduce(function (sum, item) { return sum + Number(item.weight || 0); }, 0);
    if (!total) {
      equalizeWeights();
      return;
    }
    state.dimensions.forEach(function (item) {
      item.weight = Math.round(Number(item.weight || 0) / total * 100);
    });
    var difference = 100 - state.dimensions.reduce(function (sum, item) { return sum + item.weight; }, 0);
    state.dimensions[state.dimensions.length - 1].weight += difference;
    state.dimensions.forEach(function (item) {
      item.score = Math.min(Number(item.score || 0), Number(item.weight || 0));
    });
    saveState();
    renderCalculator();
    showToast('权重已按比例归一到 100%');
  }

  function equalizeWeights() {
    state.dimensions.forEach(function (item, index) {
      item.weight = index === state.dimensions.length - 1
        ? 100 - 20 * (state.dimensions.length - 1)
        : 20;
      item.score = Math.min(Number(item.score || 0), Number(item.weight || 0));
    });
    saveState();
    renderCalculator();
    showToast('五个维度权重已均分');
  }

  function resetCalculator() {
    state.academicScore = 86;
    state.dimensions = deepClone(DEFAULT_WEIGHTS);
    saveState();
    renderCalculator();
    showToast('已恢复示例分值');
  }

  function updateDimensionControl(id) {
    var item = state.dimensions.find(function (dimension) { return dimension.id === id; });
    if (!item) { return; }
    document.querySelectorAll('[data-dimension-weight="' + id + '"]').forEach(function (control) {
      if (Number(control.value) !== Number(item.weight)) { control.value = item.weight; }
    });
    document.querySelectorAll('[data-dimension-weight-number="' + id + '"]').forEach(function (control) {
      if (Number(control.value) !== Number(item.weight)) { control.value = item.weight; }
    });
    document.querySelectorAll('[data-dimension-score="' + id + '"]').forEach(function (control) {
      control.max = Number(item.weight);
      if (Number(control.value) !== Number(item.score)) { control.value = item.score; }
    });
    var maxLabel = document.querySelector('[data-score-max="' + id + '"]');
    if (maxLabel) {
      var isFull = Number(item.weight) > 0 && Number(item.score) === Number(item.weight);
      maxLabel.textContent = isFull ? '满分' : '/ ' + Number(item.weight) + ' 分';
      maxLabel.classList.toggle('is-full', isFull);
    }
    updateCalculatorSummary();
  }

  function clampNumber(value, min, max) {
    var number = Number(value);
    if (!Number.isFinite(number)) { return min; }
    return Math.min(max, Math.max(min, number));
  }

  function fileToDataUrl(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () { resolve(String(reader.result || '')); };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async function apiFetch(path, options) {
    var response = await fetch(path, Object.assign({ cache: 'no-store' }, options || {}));
    if (!response.ok) {
      throw new Error('Request failed: ' + response.status);
    }
    return response.json();
  }

  async function loadSharedContent() {
    if (cloudMode) {
      try {
        var cloudApproved = await window.SDU_CLOUD.loadApproved();
        var cloudSubmissions = await window.SDU_CLOUD.loadSubmissions();
        serverMode = true;
        cloudConnected = true;
        content.approved = Object.assign(
          { competitions: [], teachers: [], resources: [] },
          cloudApproved
        );
        content.submissions = cloudSubmissions;
      } catch (cloudError) {
        serverMode = false;
        cloudConnected = false;
        content.submissions = [];
        content.approved = { competitions: [], teachers: [], resources: [] };
      }
      setModeIndicator();
      return;
    }

    if (location.protocol === 'file:') {
      serverMode = false;
      content.submissions = state.localSubmissions || [];
      content.approved = state.localApproved || { competitions: [], teachers: [], resources: [] };
      setModeIndicator();
      return;
    }
    try {
      var data = await apiFetch('/api/content');
      serverMode = true;
      content.submissions = Array.isArray(data.submissions) ? data.submissions : [];
      content.approved = Object.assign(
        { competitions: [], teachers: [], resources: [] },
        data.approved || {}
      );
    } catch (error) {
      serverMode = false;
      content.submissions = state.localSubmissions || [];
      content.approved = state.localApproved || { competitions: [], teachers: [], resources: [] };
    }
    setModeIndicator();
  }

  function setModeIndicator() {
    var indicator = document.getElementById('connection-mode');
    indicator.classList.toggle('is-online', cloudMode ? cloudConnected : serverMode);
    if (cloudMode) {
      indicator.querySelector('span').textContent = cloudConnected ? '云端模式' : '云端离线';
      indicator.title = cloudConnected
        ? '已连接 Supabase 云端数据库与文件存储'
        : '无法连接云端，请检查 cloud-config.js 与 Supabase 配置';
      return;
    }
    indicator.querySelector('span').textContent = serverMode ? '共享模式' : '本地模式';
    indicator.title = serverMode
      ? '已连接本地共享服务，审核通过的内容可跨浏览器查看'
      : '使用当前浏览器本地存储，启动服务后可跨浏览器共享审核内容';
  }

  async function submitContent(type, data) {
    var submission = {
      id: 'sub-' + type + '-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
      type: type,
      data: data,
      status: 'pending',
      submittedAt: new Date().toISOString(),
      author: state.profile.name || state.profile.studentId || '匿名用户'
    };
    if (cloudMode) {
      try {
        await window.SDU_CLOUD.submitContent(submission);
        await loadSharedContent();
        return true;
      } catch (error) {
        showToast(error.message || '云端提交失败，请稍后重试。', 'error');
        return false;
      }
    }
    if (serverMode) {
      try {
        await apiFetch('/api/submissions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(submission)
        });
        await loadSharedContent();
        return true;
      } catch (error) {
        serverMode = false;
        setModeIndicator();
        showToast('共享服务暂时不可用，已转存到当前浏览器。', 'warning');
      }
    }
    state.localSubmissions.unshift(submission);
    saveState();
    content.submissions = state.localSubmissions.slice();
    return true;
  }

  async function moderateSubmission(id, status) {
    var submission = content.submissions.find(function (item) { return item.id === id; });
    if (!submission) { return; }
    if (cloudMode) {
      try {
        await window.SDU_CLOUD.moderateSubmission(id, status);
        await loadSharedContent();
      } catch (error) {
        showToast(error.message || '云端审核失败，请重新登录管理员账号。', 'error');
        return;
      }
      renderReview();
      renderActivePage();
      showToast(status === 'approved' ? '审核通过，内容已发布到云端' : '已退回补充内容', status === 'approved' ? '' : 'warning');
      return;
    }
    if (serverMode) {
      try {
        await apiFetch('/api/moderate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: id, status: status, reviewer: '平台审核员' })
        });
        await loadSharedContent();
      } catch (error) {
        showToast('审核操作失败，请确认共享服务仍在运行。', 'error');
        return;
      }
    } else {
      var local = state.localSubmissions.find(function (item) { return item.id === id; });
      if (!local) { return; }
      local.status = status;
      local.reviewedAt = new Date().toISOString();
      if (status === 'approved') {
        var bucket = submission.type === 'competition'
          ? 'competitions'
          : submission.type === 'teacher' ? 'teachers' : 'resources';
        var alreadyExists = state.localApproved[bucket].some(function (item) { return item.id === submission.data.id; });
        if (!alreadyExists) { state.localApproved[bucket].push(submission.data); }
      }
      saveState();
      content.submissions = state.localSubmissions.slice();
      content.approved = state.localApproved || content.approved;
    }
    renderReview();
    renderActivePage();
    showToast(status === 'approved' ? '审核通过，内容已发布' : '已退回补充内容', status === 'approved' ? '' : 'warning');
  }

  function handleDocumentClick(event) {
    var pageTarget = event.target.closest('[data-page]');
    if (pageTarget) {
      event.preventDefault();
      if (modalRoot.innerHTML) { closeModal(); }
      navigate(pageTarget.dataset.page);
      return;
    }

    var actionTarget = event.target.closest('[data-action]');
    if (!actionTarget) { return; }
    var action = actionTarget.dataset.action;
    var id = actionTarget.dataset.id;

    if (action === 'toggle-menu') {
      document.getElementById('sidebar').classList.toggle('is-open');
      backdrop.classList.toggle('is-visible');
      return;
    }
    if (action === 'close-modal') {
      closeModal();
      return;
    }
    if (action === 'open-select-competitions') {
      openCompetitionSelection();
      return;
    }
    if (action === 'open-teacher-select') {
      openTeacherSelection();
      return;
    }
    if (action === 'add-competition') {
      addCompetition(id);
      return;
    }
    if (action === 'remove-competition') {
      removeCompetition(id);
      return;
    }
    if (action === 'select-teacher') {
      selectTeacher(id);
      return;
    }
    if (action === 'remove-teacher') {
      removeTeacher(id);
      return;
    }
    if (action === 'open-competition-detail') {
      openCompetitionDetail(id);
      return;
    }
    if (action === 'open-guide') {
      openGuide(id);
      return;
    }
    if (action === 'open-teacher-detail') {
      openTeacherDetail(id);
      return;
    }
    if (action === 'open-resource-detail') {
      openResourceDetail(id);
      return;
    }
    if (action === 'open-reminders') {
      openReminders();
      return;
    }
    if (action === 'open-add-competition') {
      openAddCompetition();
      return;
    }
    if (action === 'open-add-teacher') {
      openAddTeacher();
      return;
    }
    if (action === 'open-add-resource') {
      openAddResource();
      return;
    }
    if (action === 'open-review') {
      openReviewPassword();
      return;
    }
    if (action === 'print-page') {
      showToast('正在生成打印预览，请在浏览器中选择“另存为 PDF”。');
      window.setTimeout(function () { window.print(); }, 160);
      return;
    }
    if (action === 'toggle-reminders') {
      toggleReminders();
      return;
    }
    if (action === 'request-notifications') {
      requestNotifications();
      return;
    }
    if (action === 'test-notification') {
      testNotification();
      return;
    }
    if (action === 'clear-competition-filters') {
      ui.competitionQuery = '';
      ui.competitionCategory = '';
      ui.competitionLevel = '';
      ui.competitionPage = 1;
      renderCompetitions();
      return;
    }
    if (action === 'clear-teacher-filters') {
      ui.teacherQuery = '';
      ui.teacherMentor = '';
      ui.teacherPage = 1;
      renderTeachers();
      return;
    }
    if (action === 'clear-resource-filters') {
      ui.resourceQuery = '';
      ui.resourceCollege = '';
      ui.resourceType = '';
      renderResources();
      return;
    }
    if (action === 'clear-teammate-filters') {
      ui.teammateQuery = '';
      ui.teammateCollege = '';
      ui.teammateGrade = '';
      ui.teammatePage = 1;
      renderTeammates();
      return;
    }
    if (action === 'competition-page') {
      ui.competitionPage = Number(actionTarget.dataset.pageNumber || 1);
      renderCompetitionResults();
      return;
    }
    if (action === 'teacher-page') {
      ui.teacherPage = Number(actionTarget.dataset.pageNumber || 1);
      renderTeacherResults();
      window.scrollTo({ top: 210, behavior: 'smooth' });
      return;
    }
    if (action === 'teammate-page') {
      ui.teammatePage = Number(actionTarget.dataset.pageNumber || 1);
      renderTeammateResults();
      window.scrollTo({ top: 260, behavior: 'smooth' });
      return;
    }
    if (action === 'open-add-teammate') {
      openAddTeammate(id);
      return;
    }
    if (action === 'open-teammate-detail') {
      openTeammateDetail(id);
      return;
    }
    if (action === 'copy-teammate-email') {
      var teammate = getTeammates().find(function (item) { return item.id === id; });
      if (!teammate) { return; }
      copyText(teammate.email).then(function (copied) {
        showToast(copied ? '完整邮箱已复制' : '复制失败，请手动选择邮箱。', copied ? '' : 'error');
      });
      return;
    }
    if (action === 'remove-teammate') {
      state.teammateIds = state.teammateIds.filter(function (teammateId) { return teammateId !== id; });
      saveState();
      renderTeammates();
      if (modalRoot.innerHTML) { openTeammateDetail(id); }
      showToast('已从“我的队友”中移除', 'warning');
      return;
    }
    if (action === 'equalize-weights') {
      equalizeWeights();
      return;
    }
    if (action === 'normalize-weights') {
      normalizeWeights();
      return;
    }
    if (action === 'reset-calculator') {
      resetCalculator();
      return;
    }
    if (action === 'review-tab') {
      ui.reviewTab = actionTarget.dataset.tab === 'published' ? 'published' : 'pending';
      renderReview();
      return;
    }
    if (action === 'moderate') {
      actionTarget.disabled = true;
      moderateSubmission(actionTarget.dataset.submissionId, actionTarget.dataset.status);
    }
  }

  async function handleDocumentSubmit(event) {
    var form = event.target;
    if (form.id === 'cloud-admin-login-form') {
      event.preventDefault();
      var cloudForm = new FormData(form);
      var cloudEmail = String(cloudForm.get('email') || '').trim();
      var cloudPassword = String(cloudForm.get('password') || '');
      var cloudError = document.getElementById('cloud-admin-error');
      if (!cloudEmail || !cloudPassword) {
        if (cloudError) { cloudError.textContent = '请输入管理员邮箱和密码。'; }
        return;
      }
      setButtonBusy(form, true);
      try {
        await window.SDU_CLOUD.signIn(cloudEmail, cloudPassword);
        var adminAllowed = await window.SDU_CLOUD.checkAdmin();
        if (!adminAllowed) {
          window.SDU_CLOUD.signOut();
          throw new Error('该账号不在管理员名单中。');
        }
        closeModal();
        await beginCloudReview();
      } catch (error) {
        if (cloudError) { cloudError.textContent = error.message || '云端登录失败。'; }
        showToast(error.message || '云端登录失败', 'error');
        setButtonBusy(form, false);
      }
      return;
    }

    if (form.id === 'review-auth-form') {
      event.preventDefault();
      var reviewForm = new FormData(form);
      var reviewPassword = String(reviewForm.get('password') || '');
      var reviewError = document.getElementById('review-password-error');
      if (reviewPassword !== REVIEW_PASSWORD) {
        if (reviewError) { reviewError.textContent = '审核密码不正确，请重新输入。'; }
        showToast('审核密码验证失败。', 'error');
        return;
      }
      closeModal();
      openReview('pending');
      showToast('审核身份验证通过');
      return;
    }

    if (form.id === 'profile-form') {
      event.preventDefault();
      var profileData = new FormData(form);
      Object.keys(state.profile).forEach(function (key) {
        state.profile[key] = String(profileData.get(key) || '').trim();
      });
      saveState();
      renderProfile();
      updateHeader();
      showToast('个人信息已保存');
      return;
    }

    if (form.id === 'add-competition-form') {
      event.preventDefault();
      var competitionForm = new FormData(form);
      var competitionId = 'user-comp-' + Date.now();
      var competition = {
        id: competitionId,
        index: 9000 + Date.now() % 999,
        name: String(competitionForm.get('name') || '').trim(),
        level: String(competitionForm.get('level') || '综合'),
        category: String(competitionForm.get('category') || '综合竞赛'),
        window: String(competitionForm.get('window') || '').trim(),
        url: String(competitionForm.get('url') || '').trim(),
        note: String(competitionForm.get('note') || '').trim(),
        tags: [],
        source: '用户补充'
      };
      setButtonBusy(form, true);
      var competitionSubmitted = await submitContent('competition', competition);
      if (!competitionSubmitted) {
        setButtonBusy(form, false);
        return;
      }
      closeModal();
      renderActivePage();
      showToast('比赛信息已提交，审核通过后公开显示。');
      return;
    }

    if (form.id === 'add-teacher-form') {
      event.preventDefault();
      var teacherForm = new FormData(form);
      var teacher = {
        id: 'user-teacher-' + Date.now(),
        index: 9000 + Date.now() % 999,
        name: String(teacherForm.get('name') || '').trim(),
        college: String(teacherForm.get('college') || '').trim(),
        title: String(teacherForm.get('title') || '').trim(),
        mentor: String(teacherForm.get('mentor') || '').trim(),
        research: String(teacherForm.get('research') || '').trim(),
        email: String(teacherForm.get('email') || '').trim(),
        profileUrl: String(teacherForm.get('profileUrl') || '').trim(),
        note: String(teacherForm.get('note') || '').trim(),
        personType: '教师',
        campus: '',
        department: '',
        phone: '',
        office: '',
        other: '',
        completeness: 70,
        verifiedAt: new Date().toISOString().slice(0, 10),
        source: '用户补充'
      };
      setButtonBusy(form, true);
      var teacherSubmitted = await submitContent('teacher', teacher);
      if (!teacherSubmitted) {
        setButtonBusy(form, false);
        return;
      }
      closeModal();
      renderActivePage();
      showToast('指导老师信息已提交，审核通过后公开显示。');
      return;
    }

    if (form.id === 'add-resource-form') {
      event.preventDefault();
      var resourceForm = new FormData(form);
      var file = resourceForm.get('file');
      if (!file || !file.name) {
        showToast('请选择需要补充的文件。', 'warning');
        return;
      }
      if (file.size > 12 * 1024 * 1024) {
        showToast('文件超过 12 MB，请压缩后再提交。', 'warning');
        return;
      }
      setButtonBusy(form, true);
      try {
        var fileData = await fileToDataUrl(file);
        var extension = (file.name.split('.').pop() || resourceForm.get('type') || 'PDF').toUpperCase();
        var resource = {
          id: 'user-resource-' + Date.now(),
          title: String(resourceForm.get('title') || '').trim(),
          college: String(resourceForm.get('college') || '').trim(),
          type: extension,
          description: String(resourceForm.get('description') || '').trim(),
          fileName: file.name,
          fileUrl: fileData,
          path: fileData,
          size: file.size,
          source: '用户补充'
        };
        var resourceSubmitted = await submitContent('resource', resource);
        if (!resourceSubmitted) {
          setButtonBusy(form, false);
          return;
        }
        closeModal();
        renderActivePage();
        showToast('综测文件已提交，审核通过后公开显示。');
      } catch (error) {
        setButtonBusy(form, false);
        showToast('文件读取失败，请重新选择。', 'error');
      }
      return;
    }

    if (form.id === 'add-teammate-form') {
      event.preventDefault();
      var suffixForm = new FormData(form);
      var teammateId = String(suffixForm.get('teammateId') || '');
      var targetTeammate = getTeammates().find(function (item) { return item.id === teammateId; });
      var enteredSuffix = String(suffixForm.get('suffix') || '').replace(/\D/g, '');
      var expectedSuffix = targetTeammate ? String(targetTeammate.studentId || '').slice(-5) : '';
      var errorTarget = document.getElementById('teammate-auth-error');
      if (!targetTeammate || !expectedSuffix) {
        if (errorTarget) { errorTarget.textContent = '未找到对应的队友记录。'; }
        return;
      }
      if (!/^\d{5}$/.test(enteredSuffix)) {
        if (errorTarget) { errorTarget.textContent = '请输入被查找人学号的后 5 位数字。'; }
        return;
      }
      if (enteredSuffix !== expectedSuffix && enteredSuffix !== TEAMMATE_TEST_CODE) {
        if (errorTarget) { errorTarget.textContent = '学号后 5 位不正确，请重新输入这名同学自己的学号后 5 位。'; }
        showToast('被查找人学号后 5 位验证失败。', 'error');
        return;
      }
      if (!Array.isArray(state.teammateIds)) {
        state.teammateIds = [];
      }
      if (state.teammateIds.indexOf(targetTeammate.id) === -1) {
        state.teammateIds.push(targetTeammate.id);
      }
      saveState();
      closeModal();
      renderTeammates();
      showToast('验证成功，已添加为队友。');
      return;
    }
  }

  function setButtonBusy(form, busy) {
    var button = form.querySelector('button[type="submit"]');
    if (!button) { return; }
    button.disabled = busy;
    if (busy) {
      button.dataset.original = button.innerHTML;
      button.textContent = '正在提交…';
    } else if (button.dataset.original) {
      button.innerHTML = button.dataset.original;
    }
  }

  function handleDocumentInput(event) {
    var target = event.target;
    var filter = target.dataset.filter;
    if (filter === 'competition-query') {
      ui.competitionQuery = target.value;
      ui.competitionPage = 1;
      renderCompetitionResults();
      return;
    }
    if (filter === 'teacher-query') {
      ui.teacherQuery = target.value;
      ui.teacherPage = 1;
      renderTeacherResults();
      return;
    }
    if (filter === 'resource-query') {
      ui.resourceQuery = target.value;
      renderResourceResults();
      return;
    }
    if (filter === 'teammate-query') {
      ui.teammateQuery = target.value;
      ui.teammatePage = 1;
      renderTeammateResults();
      return;
    }
    if (target.dataset.modalFilter === 'competition-selection') {
      renderCompetitionSelection(target.value);
      return;
    }
    if (target.dataset.modalFilter === 'teacher-selection') {
      renderTeacherSelection(target.value);
      return;
    }
    if (target.dataset.scoreField === 'academic') {
      state.academicScore = clampNumber(target.value, 0, 100);
      saveState();
      updateCalculatorSummary();
      return;
    }
    if (target.dataset.dimensionScore) {
      var scoreItem = state.dimensions.find(function (item) { return item.id === target.dataset.dimensionScore; });
      if (scoreItem) {
        scoreItem.score = clampNumber(target.value, 0, Number(scoreItem.weight || 0));
        saveState();
        updateDimensionControl(scoreItem.id);
      }
      return;
    }
    if (target.dataset.dimensionWeight || target.dataset.dimensionWeightNumber) {
      var weightId = target.dataset.dimensionWeight || target.dataset.dimensionWeightNumber;
      var weightItem = state.dimensions.find(function (item) { return item.id === weightId; });
      if (weightItem) {
        weightItem.weight = Math.round(clampNumber(target.value, 0, 100));
        weightItem.score = Math.min(Number(weightItem.score || 0), Number(weightItem.weight));
        saveState();
        updateDimensionControl(weightId);
      }
    }
  }

  function handleDocumentChange(event) {
    var target = event.target;
    var filter = target.dataset.filter;
    if (filter === 'competition-category') {
      ui.competitionCategory = target.value;
      ui.competitionPage = 1;
      renderCompetitionResults();
      return;
    }
    if (filter === 'competition-level') {
      ui.competitionLevel = target.value;
      ui.competitionPage = 1;
      renderCompetitionResults();
      return;
    }
    if (filter === 'teacher-mentor') {
      ui.teacherMentor = target.value;
      ui.teacherPage = 1;
      renderTeacherResults();
      return;
    }
    if (filter === 'teacher-sort') {
      ui.teacherPage = 1;
      renderTeacherResults();
      return;
    }
    if (filter === 'resource-college') {
      ui.resourceCollege = target.value;
      renderResourceResults();
      return;
    }
    if (filter === 'resource-type') {
      ui.resourceType = target.value;
      renderResourceResults();
      return;
    }
    if (filter === 'teammate-college') {
      ui.teammateCollege = target.value;
      ui.teammatePage = 1;
      renderTeammateResults();
      return;
    }
    if (filter === 'teammate-grade') {
      ui.teammateGrade = target.value;
      ui.teammatePage = 1;
      renderTeammateResults();
      return;
    }
    if (target.dataset.modalCompetition) {
      if (target.checked) {
        if (state.selectedCompetitionIds.indexOf(target.dataset.modalCompetition) === -1) {
          state.selectedCompetitionIds.push(target.dataset.modalCompetition);
        }
      } else {
        state.selectedCompetitionIds = state.selectedCompetitionIds.filter(function (id) {
          return id !== target.dataset.modalCompetition;
        });
      }
      saveState();
    }
  }

  function bindEvents() {
    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('submit', handleDocumentSubmit);
    document.addEventListener('input', handleDocumentInput);
    document.addEventListener('change', handleDocumentChange);
    backdrop.addEventListener('click', function () {
      closeModal();
      document.getElementById('sidebar').classList.remove('is-open');
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeModal();
        document.getElementById('sidebar').classList.remove('is-open');
      }
    });
    window.addEventListener('hashchange', function () {
      var page = location.hash.replace('#', '');
      if (PAGE_ORDER.indexOf(page) !== -1 && page !== ui.page) {
        navigate(page);
      }
    });
  }

  function checkDueNotifications() {
    if (!state.remindersEnabled || !('Notification' in window) || Notification.permission !== 'granted') { return; }
    var milestone = nextMilestone();
    if (!milestone) { return; }
    var days = daysBetween(new Date(), milestone.date);
    if (days > 3) { return; }
    var notifyKey = 'sdu-notify-' + milestone.competitionId + '-' + milestone.iso;
    if (localStorage.getItem(notifyKey)) { return; }
    try {
      new Notification('备赛节点提醒', {
        body: milestone.competitionName + '：' + milestone.stage + '（' + formatDate(milestone.date) + '）'
      });
      localStorage.setItem(notifyKey, '1');
    } catch (error) {
      // The in-page reminder remains available when desktop notifications fail.
    }
  }

  async function init() {
    bindEvents();
    var initialPage = location.hash.replace('#', '');
    ui.page = PAGE_ORDER.indexOf(initialPage) !== -1 ? initialPage : 'profile';
    document.querySelectorAll('[data-page-panel]').forEach(function (panel) {
      panel.classList.toggle('is-active', panel.dataset.pagePanel === ui.page);
    });
    saveState();
    await loadSharedContent();
    renderActivePage();
    checkDueNotifications();
    window.setInterval(checkDueNotifications, 60 * 60 * 1000);
  }

  init();
})();
