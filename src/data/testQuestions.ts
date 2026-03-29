import { TestQuestion } from '../types';

export const TEST_QUESTIONS: TestQuestion[] = [
  {
    id: 'q1',
    title: '你最感兴趣的社团活动类型是？',
    type: 'multiple',
    options: [
      { label: '舞台演出与创作', value: 'show', tags: ['文艺', '创意表达', '舞台'] },
      { label: '体育训练与比赛', value: 'sports', tags: ['体育', '竞技', '团队合作'] },
      { label: '技术实践与项目开发', value: 'tech', tags: ['学术科技', '技能提升', '项目实践'] },
      { label: '公益服务与社会实践', value: 'service', tags: ['公益志愿', '服务', '社会实践'] },
      { label: '采访拍摄与内容传播', value: 'media', tags: ['媒体宣传', '传播', '创作'] }
    ]
  },
  {
    id: 'q2',
    title: '你希望加入社团后最大的收获是？',
    type: 'single',
    options: [
      { label: '提升实用技能', value: 'skill', tags: ['技能提升', '项目实践'] },
      { label: '认识更多朋友', value: 'social', tags: ['社交活跃', '团队合作'] },
      { label: '参加比赛拿成绩', value: 'competition', tags: ['比赛导向', '竞技'] },
      { label: '丰富履历和经验', value: 'experience', tags: ['社会实践', '成长'] }
    ]
  },
  {
    id: 'q3',
    title: '你每周能投入社团活动的时间是？',
    type: 'single',
    options: [
      { label: '1-2小时，偏灵活', value: 'low', tags: ['时间灵活'] },
      { label: '3-4小时，能稳定参与', value: 'mid', tags: ['稳定参与'] },
      { label: '5小时以上，愿意深度投入', value: 'high', tags: ['深度投入', '比赛导向'] }
    ]
  },
  {
    id: 'q4',
    title: '你对社交氛围的偏好是？',
    type: 'single',
    options: [
      { label: '喜欢热闹，越多人越有动力', value: 'active', tags: ['社交活跃', '团队合作'] },
      { label: '适中就好，有固定伙伴最好', value: 'balanced', tags: ['稳定参与', '团队合作'] },
      { label: '更喜欢安静专注的氛围', value: 'focused', tags: ['专注', '技能提升'] }
    ]
  },
  {
    id: 'q5',
    title: '你更偏向哪种参与方式？',
    type: 'single',
    options: [
      { label: '台前展示（上台、出镜、比赛）', value: 'front', tags: ['舞台', '表达', '竞技'] },
      { label: '幕后支持（策划、技术、执行）', value: 'back', tags: ['幕后', '项目实践', '执行'] },
      { label: '都可以，看团队需要', value: 'both', tags: ['团队合作', '灵活'] }
    ]
  },
  {
    id: 'q6',
    title: '你最想优先尝试哪一类社团？',
    type: 'single',
    options: [
      { label: '文艺类', value: 'art', tags: ['文艺'] },
      { label: '体育类', value: 'sport', tags: ['体育'] },
      { label: '学术科技类', value: 'academic', tags: ['学术科技'] },
      { label: '公益志愿类', value: 'public', tags: ['公益志愿'] },
      { label: '媒体宣传类', value: 'media', tags: ['媒体宣传'] }
    ]
  },
  {
    id: 'q7',
    title: '如果社团需要选拔，你的态度是？',
    type: 'single',
    options: [
      { label: '愿意接受面试和训练', value: 'accept', tags: ['需面试', '深度投入'] },
      { label: '更希望低门槛、先参与再提升', value: 'friendly', tags: ['零基础友好', '时间灵活'] }
    ]
  }
];
