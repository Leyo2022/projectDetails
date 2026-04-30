export interface Scene {
  id: string;
  productionScene: string; // 制作场次 (主要字段)
  scriptScene: string; // 剧本场次
  scriptSceneName: string; // 剧本场景名称
  sceneAssetName: string; // 场景资产名
  previewUrl?: string; // 场景预览图
  levelThumbnail?: string; // 关卡缩略图
  site: '内景' | '外景'; // 内外 (内景/外景)
  timeOfDay: '日' | '夜'; // 时间 (日/夜)
  weather?: string; // 天气
  season?: string; // 季节
  description: string; // 制作描述
  scriptContent?: string; // 剧本内容
  status: '未开始' | '处理中' | '审核中' | '停止' | '完成'; // 制作状态
  previzStatus?: string; // 预演环节状态
  qcResult?: 'Pass' | 'Fail' | '待定'; // QC 结果
  relatedAssetIds?: string[]; // 关联资产 IDs
  progress: number;
  thumbnail?: string; // 主要缩略图
  // --- 兼容性字段 ---
  number?: string;
  title?: string;
  location?: string;
  cast?: string[];
}

export interface Asset {
  assetId: string; // 资产标识
  assetCode: string; // 资产编码
  name: string; // 资产名称
  scriptNames?: string[]; // 剧本资产名称
  nicknames?: string[]; // 资产昵称
  productionLevel?: 'S' | 'A' | 'B' | 'C' | 'D'; // 资产制作等级
  productionDifficulty?: '高' | '中' | '低'; // 资产制作难度
  type: '角色' | '道具' | '场景' | '材质' | '贴图' | '数字资产' | '其他'; // 资产类型
  subType?: string; // 资产子类型
  status: '草稿' | '审核中' | '已发布' | '修订中' | '已弃用'; // 资产状态
  version?: string; // 当前版本号
  versionStatus?: '草稿' | '审核中' | '已发布' | '已弃用'; // 当前版本状态
  currentStep?: string; // 资产当前制作步骤
  projectId: string; // 所属项目
  ownerId: string; // 资产负责人
  artists?: string[]; // 制作人员 (汇总)
  pipelineId?: string; // 关联管线
  usedInScenes?: string[]; // 关联制作场次
  totalWorkHours?: number; // 资产总工时
  plannedWorkHours?: number; // 计划工时
  thumbnail?: string; // 缩略图
  tags?: string[]; // 资产标签
  createdBy: string; // 创建人
  createdAt: string; // 创建时间
  updatedBy?: string; // 修改人
  updatedAt?: string; // 修改时间
  isDeleted?: boolean;
}

export interface Meeting {
  id: string;
  title: string;
  date: string;
  time: string; // 会议具体时间 (HH:mm)
  source: 'Manual' | 'Zoom' | 'Lark' | 'Notion' | 'DingTalk';
  content: string; // 纪要全文或原始转写
  link?: string;
  summary?: string; // 核心总结 (不超过200字)
  actionItems?: string[]; // 个人关注点
  participants?: string[]; // 参会人
  aiReportImageUrl?: string; // AI 生成的可视化报告图片
  transcript?: { // 转转写片段
    time: string;
    speaker: string;
    text: string;
  }[];
}

export interface MediaAsset {
  id: string;
  name: string;
  thumbnail: string;
  videoUrl?: string;
  duration?: string;
  type: 'video' | 'image' | 'audio';
  commentsCount?: number;
  size?: string;
  status?: '审核中' | '已批准' | '待修改' | '草稿';
}

export interface Folder {
  id: string;
  name: string;
  itemsCount: number;
  thumbnails: string[];
}

export interface ProjectMember {
  id: string;
  name: string;
  account?: string; // 账号/手机号
  title: string;
  avatar?: string;
  category: '内部制作人员' | '外部制作人员' | '创作团队';
  joinDate: string;
  lastActive: string;
  invitationStatus: '待邀请' | '已邀请' | '已接受' | '已过期';
  remarks?: string;

  // 内部制作人员专属
  department?: string;
  projectRoles?: string[];
  employeeId?: string;
  level?: string;
  hireDate?: string;
  costCenter?: string;
  permissions?: string[];
  contact?: string;

  // 外部制作人员专属
  unit?: string;
  accountStatus?: '已开通' | '未开通' | '已禁用';
  sharedDrive?: string;
  vendorContactName?: string;
  contractNumber?: string;
  feeType?: '固定总价' | '按天计费' | '按镜头计费' | '免费合作';
  accountCreationDate?: string;
  accountExpiryDate?: string;
  loginMethod?: '邮箱密码' | '手机号' | 'SSO' | '临时链接';

  // 创作团队专属
  description?: string;
  works?: string[];
  socialLinks?: string[];
  contractStatus?: '已签约' | '未签约' | '意向中';
  paymentAmount?: number;
  wechat?: string;
}

export interface Project {
  id: string;
  title: string;
  status: '筹备中' | '前期筹备' | '拍摄中' | '后期制作' | '宣发中';
  projectType: string; // 项目类型
  businessType: '内部' | '外部'; // 业务类型
  owner: { name: string; avatar?: string }; // 负责人
  producer: { name: string; avatar?: string }; // 制片人
  healthScore: number;
  schedule: {
    progress: number;
    daysRemaining: number;
    totalDays: number;
    currentDay: number;
  };
  heroImage: string;
  scenes: Scene[];
  assets: Asset[];
  members: ProjectMember[];
  meetings: Meeting[];
  folders: Folder[];
  mediaAssets: MediaAsset[];
  hasAssets: boolean;
  hasPreviz: boolean;
}

export const MOCK_PROJECT: Project = {
  id: 'proj-882',
  title: '霓虹地平线 (Neon Horizon)',
  status: '拍摄中',
  projectType: '科幻电影',
  businessType: '内部',
  owner: { name: '张导', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Director' },
  producer: { name: 'Sarah Jenkins', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
  hasAssets: true,
  hasPreviz: true,
  healthScore: 88,
  schedule: {
    progress: 42,
    daysRemaining: 58,
    totalDays: 100,
    currentDay: 42,
  },
  heroImage: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=2070',
  scenes: [
    { 
      id: 's1', 
      productionScene: 'PROD_042',
      scriptScene: '42',
      scriptSceneName: '雷克雅未克追逐',
      sceneAssetName: '冰岛街道组',
      site: '外景',
      timeOfDay: '夜',
      weather: '雨',
      season: '冬',
      description: '主角A驾驶概念跑车在狭窄街道躲避反派B的追捕，包含三个翻车特技点。',
      scriptContent: '【夜。外。街道】主角A猛踩油门，发动机轰鸣。反派B在后方紧追不舍...',
      status: '完成',
      previzStatus: '已完结',
      qcResult: 'Pass',
      relatedAssetIds: ['ASSET-1001'],
      progress: 100,
      previewUrl: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1000',
      thumbnail: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1000',
      number: '42',
      title: '雷克雅未克追逐',
      location: '雷克雅未克街道',
      cast: ['主角A', '反派B']
    },
    { 
      id: 's2', 
      productionScene: 'PROD_043',
      scriptScene: '43',
      scriptSceneName: '哈尔格林姆教堂顶',
      sceneAssetName: '教堂顶层模型',
      site: '外景',
      timeOfDay: '日',
      weather: '晴',
      season: '冬',
      description: '主角A与反派B在极其狭窄的边缘对决，情感节奏较快，注意风声处理。',
      scriptContent: '【日。外。天台】两人相距不到一米。主角A：你已经无路可走了。',
      status: '处理中',
      previzStatus: '第一阶段完成',
      qcResult: '待定',
      relatedAssetIds: ['ASSET-1004'],
      progress: 65,
      previewUrl: 'https://images.unsplash.com/photo-1449156059273-77291176e053?auto=format&fit=crop&q=80&w=1000',
      thumbnail: 'https://images.unsplash.com/photo-1449156059273-77291176e053?auto=format&fit=crop&q=80&w=1000',
      number: '43',
      title: '哈尔格林姆教堂顶',
      location: '教堂顶层',
      cast: ['主角A', '反派B']
    },
    { 
      id: 's3', 
      productionScene: 'PROD_044',
      scriptScene: '44',
      scriptSceneName: '蓝湖中心实验室',
      sceneAssetName: '水下实验室模型',
      site: '内景',
      timeOfDay: '夜',
      weather: '无',
      season: '无',
      description: '实验室遭遇入侵，灯光闪烁，水流涌入，需要极高精度的粒子渲染。',
      scriptContent: '【夜。内。实验室】红灯闪烁，警报震耳欲聋。主角A试图在系统崩溃前下载数据。',
      status: '未开始',
      previzStatus: '模型匹配中',
      qcResult: '待定',
      progress: 0,
      previewUrl: 'https://images.unsplash.com/photo-1481349518771-20055b2a7b24?auto=format&fit=crop&q=80&w=1000',
      thumbnail: 'https://images.unsplash.com/photo-1481349518771-20055b2a7b24?auto=format&fit=crop&q=80&w=1000',
      number: '44',
      title: '蓝湖中心实验室',
      location: '水下实验室',
      cast: ['主角A']
    },
    { 
      id: 's4', 
      productionScene: '', // 故意留空以触发展示警告
      scriptScene: '45',
      scriptSceneName: '遗忘之塔外围',
      sceneAssetName: '塔楼环境包',
      site: '外景',
      timeOfDay: '夜',
      weather: '雪',
      season: '冬',
      description: '未分配制作编号的剧本场次，测试系统提醒功能。',
      scriptContent: '【夜。外。塔楼】风雪交加，塔楼显得格外阴森。',
      status: '未开始',
      progress: 0,
      thumbnail: 'https://images.unsplash.com/photo-1476900543704-4312b78632f8?auto=format&fit=crop&q=80&w=1000',
      number: '45',
      title: '遗忘之塔外围',
      location: '遗忘之塔',
      cast: ['主角A']
    },
  ],
  assets: [
    { 
      assetId: 'ASSET-1001', 
      assetCode: '跑车_A001',
      name: '定制概念跑车', 
      scriptNames: ['兰博基尼', '神车'],
      productionLevel: 'S',
      productionDifficulty: '高',
      type: '道具', 
      subType: '交通工具',
      status: '已发布', 
      version: 'v1.2.0',
      versionStatus: '已发布',
      currentStep: '后期渲染',
      projectId: 'proj-882',
      ownerId: 'm2',
      artists: ['陈小明', '王五'],
      pipelineId: 'pipe-car-v2',
      usedInScenes: ['s1'],
      totalWorkHours: 156.5,
      plannedWorkHours: 200,
      thumbnail: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=1000',
      tags: ['写实', '高精度', '主角座驾'],
      createdBy: 'm2',
      createdAt: '2026-01-15 10:00',
      updatedAt: '2026-03-10 15:30'
    },
    { 
      assetId: 'ASSET-1002', 
      assetCode: '怪物_M001',
      name: '外星生物模型', 
      scriptNames: ['触手怪'],
      productionLevel: 'A',
      productionDifficulty: '中',
      type: '角色', 
      subType: '怪物',
      status: '修订中', 
      version: 'v0.9.5',
      versionStatus: '审核中',
      currentStep: '材质贴图',
      projectId: 'proj-882',
      ownerId: 'm5',
      artists: ['陈小明'],
      pipelineId: 'pipe-creature-v1',
      totalWorkHours: 89.0,
      plannedWorkHours: 120,
      thumbnail: 'https://images.unsplash.com/photo-1590184014761-862012125c61?auto=format&fit=crop&q=80&w=1000',
      tags: ['科幻', '生物', '复杂材质'],
      createdBy: 'm5',
      createdAt: '2026-02-01 09:00',
      updatedAt: '2026-03-20 11:00'
    },
    { 
      assetId: 'ASSET-1003', 
      assetCode: '服装_S001',
      name: '主角战服', 
      scriptNames: ['战斗装'],
      productionLevel: 'B',
      productionDifficulty: '低',
      type: '数字资产', 
      subType: '服装',
      status: '已发布', 
      version: 'v1.0.0',
      versionStatus: '已发布',
      currentStep: '模型确认',
      projectId: 'proj-882',
      ownerId: 'm2',
      artists: ['李华'],
      pipelineId: 'pipe-cloth-v1',
      usedInScenes: ['s1', 's2'],
      totalWorkHours: 45.5,
      plannedWorkHours: 60,
      thumbnail: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=1000',
      tags: ['赛博朋克', '发光', '功能性'],
      createdBy: 'm2',
      createdAt: '2026-01-20 14:00',
      updatedAt: '2026-02-28 10:00'
    },
    { 
      assetId: 'ASSET-1004', 
      assetCode: '场景_L001',
      name: '粒子加速器', 
      scriptNames: ['加速器'],
      productionLevel: 'S',
      productionDifficulty: '高',
      type: '场景', 
      subType: '大型实验室',
      status: '审核中', 
      version: 'v0.8.0',
      versionStatus: '审核中',
      currentStep: '灯光渲染',
      projectId: 'proj-882',
      ownerId: 'm5',
      artists: ['王五'],
      pipelineId: 'pipe-env-v3',
      totalWorkHours: 210.0,
      plannedWorkHours: 250,
      thumbnail: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000',
      tags: ['工业', '高科技', '巨大型'],
      createdBy: 'm5',
      createdAt: '2026-01-05 08:30',
      updatedAt: '2026-03-18 16:45'
    },
  ],
  members: [
    { 
      id: 'm1', 
      name: '张艺谋', 
      title: '导演', 
      category: '创作团队', 
      joinDate: '2026-01-01',
      lastActive: '2026-03-20 10:30',
      invitationStatus: '已接受',
      description: '享誉国际的著名导演，负责影片整体艺术风格与叙事把握。',
      works: ['英雄', '红高粱', '满江红'],
      socialLinks: ['https://imdb.com/name/nm0957017/'],
      contractStatus: '已签约',
      paymentAmount: 500,
      contact: '138-0000-0001',
      wechat: 'zym_director'
    },
    { 
      id: 'm2', 
      name: 'Sarah Jenkins', 
      title: '制片人', 
      category: '内部制作人员', 
      joinDate: '2026-01-01',
      lastActive: '2026-03-20 11:45',
      invitationStatus: '已接受',
      department: '制片组', 
      projectRoles: ['财务管控', '进度监督'],
      employeeId: 'EMP001',
      level: '资深制片',
      hireDate: '2020-05-20',
      costCenter: 'CC-PROD-01',
      permissions: ['预算审批人', '资产审核人'],
      contact: '138-0000-0002'
    },
    { 
      id: 'm3', 
      name: '罗杰·狄金斯', 
      title: '摄影指导', 
      category: '创作团队', 
      joinDate: '2026-01-05',
      lastActive: '2026-03-19 16:20',
      invitationStatus: '已接受',
      description: '奥斯卡最佳摄影奖得主，为本项目提供顶级的视觉影像支持。',
      works: ['1917', '银翼杀手2049'],
      contractStatus: '已签约',
      paymentAmount: 300,
      contact: '138-0000-0003'
    },
    { 
      id: 'm4', 
      name: '叶锦添', 
      title: '美术指导', 
      category: '创作团队', 
      joinDate: '2026-01-10',
      lastActive: '2026-03-18 09:00',
      invitationStatus: '已接受',
      description: '奥斯卡最佳美术指导，负责“新东方主义”美学在赛博场景中的呈现。',
      works: ['卧虎藏龙'],
      socialLinks: ['https://weibo.com/timyip'],
      contractStatus: '已签约',
      paymentAmount: 200,
      contact: '138-0000-0004'
    },
    { 
      id: 'm5', 
      name: '李华', 
      title: '后期统筹', 
      category: '内部制作人员', 
      joinDate: '2026-02-01',
      lastActive: '2026-03-20 08:30',
      invitationStatus: '已接受',
      department: '后期组', 
      projectRoles: ['VFX 联络', 'Dailies 审核'],
      employeeId: 'EMP042',
      level: '高级统筹',
      contact: '138-0000-0005'
    },
    { 
      id: 'm6', 
      name: '王五', 
      title: '特效供应商', 
      category: '外部制作人员', 
      unit: '维塔数码 (Weta Digital)',
      accountStatus: '未开通',
      joinDate: '2026-03-01',
      lastActive: '2026-03-01 00:00',
      invitationStatus: '待邀请',
      contact: '138-0000-0006',
      vendorContactName: '王经理',
      contractNumber: 'CONT-2026-088',
      feeType: '按镜头计费'
    },
    { 
      id: 'm7', 
      name: '陈小明', 
      title: '三维建模师', 
      category: '外部制作人员', 
      unit: '个人',
      accountStatus: '已开通',
      joinDate: '2026-03-10',
      lastActive: '2026-03-20 15:00',
      invitationStatus: '已接受',
      contact: '138-0000-1111',
      sharedDrive: 'https://pan.baidu.com/s/7',
      accountCreationDate: '2026-03-10 10:00',
      accountExpiryDate: '2026-12-25 00:00',
      loginMethod: '手机号'
    },
  ],
  meetings: [
    {
      id: 'm1',
      title: '产研协同5月目标对齐',
      date: '2026-04-23',
      time: '13:12',
      source: 'Lark',
      content: '讨论了5月份产研协同的核心目标，包括VR交付、UB项目资源占用以及跨部门资源冲突的处理方案。会议重点强调了技术中台的支持力度和后期剪辑的时间节点。',
      link: 'https://larksuite.com/docs/meeting-501',
      summary: '本次会议聚焦5月产研目标对齐，核心解决VR交付延期与资源冲突。明确了后期初剪时间点，并将UB项目优先级调高，确保核心产线不受阻。AI 已自动同步最新节点至看板。',
      participants: ['张思琪Cora', '刘志镜', '李骁龙', '徐淼', '徐森', '徐要强', 'Weidong Wang', '俞庭', 'LeftGod', '李志鹏', '语林'],
      aiReportImageUrl: 'https://images.unsplash.com/photo-1551288049-bbbda5366991?auto=format&fit=crop&q=80&w=2000',
      transcript: [
        { time: '04:07', speaker: 'Weldong Wang', text: '不，嗯。那到期了。对对对，你这个就不行。不用不用，就这个。产品那边也到期了是吧？就这边到期了。' },
        { time: '04:51', speaker: '徐淼', text: '啊，思琪是在线下吗？' },
        { time: '05:54', speaker: 'Weldong Wang', text: '是在线线下，对，我们在会议室，你跟他他说一下，我拒绝他了。等于到十二点吧？嗯，OK，那我们就开始会议了。嗯，好好的。现在都能听到是吧？那我们就开始吧，那个是这样的，今天我们这个会议简单开一下，就是很快的。呃，我们从四月份开始不是正式进入考核了嘛，然后之前呢科研发和产品这边呢，我们各自在跑各自的这个流程嘛，可以这么说，就是大家在熟悉各自身的一个呢业务业务，然后产品这边现在应该也了解差不多了。' },
        { time: '05:36', speaker: '徐志林', text: '那徐志林那边呢？' },
        { time: '06:12', speaker: 'Weldong Wang', text: '所以说从5月份我们开始的话，就后续的话，这个每个月的目标都要跟产品这边对齐一下。就产研这边我们都要对齐一下，因为我每个月的月底之前，像这个月的话，4月27号也就是下周一会开5月份的月度会议，然后会汇报4月份的一些结果，包括5月份的一些规划。所以我们在一个会议之前，后续希望产品这边也参与，然后的话去汇总一下我们整体的一个计划。' }
      ],
      actionItems: [
        '确认5月VR交付的最终资源包',
        '协调后期组进行初剪压力测试',
        '在下周一前提交UB项目资源评估报告'
      ]
    },
    {
      id: 'm2',
      title: '剧本围读会议',
      date: '2026-03-15',
      time: '10:30',
      source: 'Lark',
      content: '讨论了第42场戏的飞车追逐细节，导演要求增加更多的光影对比。参与人员：导演、摄影指导、制片人。重点讨论了特技驾驶员的安全保障方案。',
      link: 'https://larksuite.com/docs/meeting-123',
      summary: '本次会议深入探讨了第42场飞车戏的视觉呈现与安全执行。导演强调了光影对比对氛围的重要性，并初步确定了特技拍摄的安全红线。',
      participants: ['张导', 'Sarah Jenkins', '罗杰·狄金斯'],
      aiReportImageUrl: 'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&q=80&w=2000',
      actionItems: [
        '确认特技驾驶员的保险覆盖范围',
        '协调灯光组准备高反差照明设备',
        '在下周一前提交初步的拍摄安全手册'
      ]
    }
  ],
  folders: [
    { id: 'f1', name: 'Footage', itemsCount: 19, thumbnails: ['https://picsum.photos/seed/f1/200/120', 'https://picsum.photos/seed/f2/200/120'] },
    { id: 'f2', name: 'Graphics', itemsCount: 6, thumbnails: ['https://picsum.photos/seed/g1/200/120', 'https://picsum.photos/seed/g2/200/120'] },
    { id: 'f3', name: 'Sound Effects', itemsCount: 9, thumbnails: ['https://picsum.photos/seed/s1/200/120'] },
    { id: 'f4', name: 'untitled folder', itemsCount: 0, thumbnails: [] },
  ],
  mediaAssets: [
    { id: 'v1', name: 'DRYP_30_FINAL_9x16.mp4', thumbnail: 'https://picsum.photos/seed/v1/400/225', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', duration: '00:34', type: 'video', commentsCount: 1, size: '45MB', status: '已批准' },
    { id: 'v2', name: 'DRYP_30_FINAL_4x5.mp4', thumbnail: 'https://picsum.photos/seed/v2/400/225', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4', duration: '00:34', type: 'video', commentsCount: 0, size: '38MB', status: '审核中' },
    { id: 'v3', name: 'DRYP_30_4K_H265_Final.mp4', thumbnail: 'https://picsum.photos/seed/v3/400/225', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', duration: '00:34', type: 'video', commentsCount: 0, size: '120MB', status: '已批准' },
    { id: 'v4', name: 'DRYP_15_FINAL_9x16.mp4', thumbnail: 'https://picsum.photos/seed/v4/400/225', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4', duration: '00:15', type: 'video', commentsCount: 0, size: '22MB', status: '待修改' },
    { id: 'v5', name: 'DRYP_15_FINAL_4x5.mp4', thumbnail: 'https://picsum.photos/seed/v5/400/225', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4', duration: '00:15', type: 'video', commentsCount: 0, size: '18MB', status: '草稿' },
  ]
};
