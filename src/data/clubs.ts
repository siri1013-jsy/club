import { Club } from '../types';

export const CLUBS: Club[] = [
  {
    id: 'club-001',
    name: '流光合唱团',
    category: '文艺类',
    tags: ['零基础友好', '社交活跃', '时间灵活'],
    shortDescription: '用合唱认识朋友，在舞台上找到属于自己的声音。',
    description:
      '流光合唱团面向全校同学开放，设有分声部训练和舞台实践。每学期都会参与校园音乐会和校庆演出，适合希望在轻松氛围中提升音乐表达能力的同学。',
    activities: ['每周分声部排练', '校园音乐会演出', '周末合唱工作坊'],
    requirements: ['热爱音乐', '能按时参加排练', '愿意团队协作'],
    weeklyTime: '每周 2-3 小时',
    interview: false,
    matchKeywords: ['唱歌', '音乐', '舞台', '团队', '文艺'],
    image: 'https://picsum.photos/seed/chorus/400/300'
  },
  {
    id: 'club-002',
    name: '墨韵书画社',
    category: '文艺类',
    tags: ['技能提升', '时间灵活', '零基础友好'],
    shortDescription: '书法与国画爱好者的交流空间，静心也能很有成就感。',
    description:
      '墨韵书画社以书法、国画、篆刻体验为核心活动，社内会定期组织作品点评和校内展览。无基础同学可从入门课程开始，逐步形成个人风格。',
    activities: ['书法临摹课', '国画入门分享', '学期作品展'],
    requirements: ['对书画有兴趣', '愿意持续练习'],
    weeklyTime: '每周 2 小时',
    interview: false,
    matchKeywords: ['书法', '国画', '艺术', '安静', '审美'],
    image: 'https://picsum.photos/seed/calligraphy/400/300'
  },
  {
    id: 'club-003',
    name: '追风跑团',
    category: '体育类',
    tags: ['零基础友好', '社交活跃', '时间灵活'],
    shortDescription: '从夜跑到半马，和伙伴一起把运动坚持下来。',
    description:
      '追风跑团组织晨跑、夜跑和拉伸训练，帮助不同水平同学建立科学跑步习惯。每学期还会参与城市公益跑活动，氛围积极，适合想规律运动的人。',
    activities: ['每周两次集体夜跑', '运动损伤预防讲座', '校内接力赛'],
    requirements: ['身体健康', '遵守训练安排'],
    weeklyTime: '每周 3-4 小时',
    interview: false,
    matchKeywords: ['跑步', '体能', '健康', '打卡', '坚持'],
    image: 'https://picsum.photos/seed/running/400/300'
  },
  {
    id: 'club-004',
    name: '旋风篮球社',
    category: '体育类',
    tags: ['社交活跃', '比赛导向', '技能提升'],
    shortDescription: '校内最有活力的篮球社群，训练和比赛都很硬核。',
    description:
      '旋风篮球社设有基础技术组和联赛备战组，覆盖传切配合、攻防体系和体能训练。社团长期参加学院联赛，欢迎想提升实战能力的同学加入。',
    activities: ['周中基本功训练', '周末对抗赛', '院系联赛备战'],
    requirements: ['热爱篮球', '有团队意识', '能接受固定训练频率'],
    weeklyTime: '每周 4-6 小时',
    interview: true,
    matchKeywords: ['篮球', '对抗', '团队', '联赛', '竞技'],
    image: 'https://picsum.photos/seed/basketball/400/300'
  },
  {
    id: 'club-005',
    name: '星火编程社',
    category: '学术科技类',
    tags: ['技能提升', '零基础友好', '比赛导向'],
    shortDescription: '从入门到项目实战，和同学一起写出第一个完整作品。',
    description:
      '星火编程社聚焦前端、后端与算法训练，采用学长带学弟的学习模式。社团会组织项目结对开发和技术分享，帮助成员积累竞赛与实践经历。',
    activities: ['每周技术分享', '开源项目共创', '程序设计竞赛训练'],
    requirements: ['对编程有兴趣', '愿意主动学习', '可参加例会'],
    weeklyTime: '每周 4-5 小时',
    interview: true,
    matchKeywords: ['编程', '开发', '算法', '项目', '技术'],
    image: 'https://picsum.photos/seed/coding/400/300'
  },
  {
    id: 'club-006',
    name: '智造机器人社',
    category: '学术科技类',
    tags: ['技能提升', '比赛导向', '需面试'],
    shortDescription: '动手搭建与调试机器人，体验工程协作的乐趣。',
    description:
      '智造机器人社围绕机械结构、单片机控制和视觉识别开展实践。社内采用项目小组制，面向电子设计竞赛和机器人挑战赛进行长期训练。',
    activities: ['硬件装配实践', '控制算法调试', '科技竞赛备赛'],
    requirements: ['基础物理或编程能力', '愿意参加项目制训练'],
    weeklyTime: '每周 5-7 小时',
    interview: true,
    matchKeywords: ['机器人', '硬件', '工程', '竞赛', '创新'],
    image: 'https://picsum.photos/seed/robot/400/300'
  },
  {
    id: 'club-007',
    name: '青禾支教队',
    category: '公益志愿类',
    tags: ['社交活跃', '技能提升', '时间灵活'],
    shortDescription: '把知识带到更多地方，也在服务中认识更好的自己。',
    description:
      '青禾支教队长期与周边社区学校合作，开展课后辅导和素质拓展课程。社团注重教学能力培养，适合有耐心、愿意长期参与公益服务的同学。',
    activities: ['周末社区课堂', '教案共备会', '假期公益支教'],
    requirements: ['有责任心', '沟通表达清晰', '能稳定参与'],
    weeklyTime: '每周 3-4 小时',
    interview: true,
    matchKeywords: ['公益', '支教', '志愿', '教育', '服务'],
    image: 'https://picsum.photos/seed/teaching/400/300'
  },
  {
    id: 'club-008',
    name: '暖阳志愿服务社',
    category: '公益志愿类',
    tags: ['零基础友好', '时间灵活', '社交活跃'],
    shortDescription: '常态化志愿活动，适合想从小事开始做公益的同学。',
    description:
      '暖阳志愿服务社联合校内外机构开展敬老助残、环保宣传和大型活动志愿服务。活动类型丰富，参与门槛低，适合首次接触志愿服务的同学。',
    activities: ['敬老院陪伴服务', '校园环保行动', '赛事志愿服务'],
    requirements: ['遵守志愿服务规范', '按时报名参加活动'],
    weeklyTime: '每周 2-3 小时',
    interview: false,
    matchKeywords: ['志愿', '公益', '环保', '服务', '社会实践'],
    image: 'https://picsum.photos/seed/volunteer/400/300'
  },
  {
    id: 'club-009',
    name: '校园影像工作室',
    category: '媒体宣传类',
    tags: ['技能提升', '需面试', '比赛导向'],
    shortDescription: '拍摄、剪辑、策划一站式实践，记录校园真实故事。',
    description:
      '校园影像工作室负责校内活动视频与人物采访短片制作，设有策划、摄影、后期三个小组。成员可参与完整项目流程，快速提升内容生产能力。',
    activities: ['活动跟拍', '短视频策划会', '后期剪辑训练营'],
    requirements: ['对影像创作有兴趣', '具备基础审美', '能按项目节点交付'],
    weeklyTime: '每周 4-6 小时',
    interview: true,
    matchKeywords: ['摄影', '剪辑', '视频', '新媒体', '创作'],
    image: 'https://picsum.photos/seed/video/400/300'
  },
  {
    id: 'club-010',
    name: '新声校园媒体社',
    category: '媒体宣传类',
    tags: ['社交活跃', '技能提升', '时间灵活'],
    shortDescription: '从选题到发布，体验校园新媒体内容运营全流程。',
    description:
      '新声校园媒体社负责图文推送、校园热点专题与账号运营，强调内容策划和团队协同。适合喜欢写作、采访和社交传播的同学。',
    activities: ['选题会', '采访写作训练', '新媒体账号运营'],
    requirements: ['有内容表达意愿', '执行力强', '具备基本文字能力'],
    weeklyTime: '每周 3-5 小时',
    interview: false,
    matchKeywords: ['运营', '采访', '写作', '宣传', '传播'],
    image: 'https://picsum.photos/seed/media/400/300'
  }
];
