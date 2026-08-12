import type { Answer, BasicInfo } from '../types'

// 模拟数据：构造一组连贯的回答，画像为偏「艺术型 / 研究型」、
// 看重「成长 / 自由」、视觉/概念/故事能力突出的探索者，
// 目标职业会自然落到 AI 视觉设计师 / 内容策划 / AI 视频创作者 等方向

export const demoBasicInfo: BasicInfo = {
  nickname: '林溪',
  age: '20',
  eduStage: '大学',
  major: '视觉传达设计',
  city: '上海',
  graduation: '2027 年',
  planPostgrad: false,
  workCity: '上海',
  minIncome: '8000',
  acceptOvertime: true,
  willingTransfer: true,
  acceptTrial: true,
  hasGoal: false,
  goalText: ''
}

// 18 道主问题 + 2 道追问，覆盖全部维度
export const demoAnswers: Answer[] = [
  {
    questionId: 'q_design',
    optionIds: ['A', 'C'],
    freeText: '我会先在脑子里出现黑暗空间、雨声、灯光这些画面，然后再问自己雨到底意味着什么。',
    followUp: {
      questionId: 'q_design_fu1',
      optionIds: ['A'],
      freeText: '宁可慢也要找到一个别人不容易想到的角度。'
    },
    timestamp: Date.now() - 1700000
  },
  {
    questionId: 'q_idea',
    optionIds: ['C'],
    freeText: '第一幅画面是雨夜的城市天台，一个机器人撑着伞看着霓虹倒影在水洼里。',
    followUp: {
      questionId: 'q_idea_fu1',
      optionIds: ['A'],
      freeText: '我想负责画面与视觉风格的部分。'
    },
    timestamp: Date.now() - 1600000
  },
  {
    questionId: 'q_difficulty',
    optionIds: ['C'],
    freeText: '概念是作品的灵魂，我会换一种表达方式但保住核心想法。',
    timestamp: Date.now() - 1500000
  },
  {
    questionId: 'q_teamwork',
    optionIds: ['B'],
    freeText: '可以合作，但我提出的核心创意必须被署名和认可。',
    timestamp: Date.now() - 1400000
  },
  {
    questionId: 'q_choice',
    optionIds: ['B'],
    freeText: '钱够活就行，我更想去做真正喜欢、能成长的事。',
    timestamp: Date.now() - 1300000
  },
  {
    questionId: 'q_learning',
    optionIds: ['C'],
    freeText: '找一个真实的小项目边做边学，遇到问题再查，学得最快。',
    timestamp: Date.now() - 1200000
  },
  {
    questionId: 'q_deadline',
    optionIds: ['A'],
    freeText: '先列清单，把次要的部分砍掉，保住最核心的表达。',
    timestamp: Date.now() - 1100000
  },
  {
    questionId: 'q_social',
    optionIds: ['A'],
    freeText: '连续讨论后我需要一个人安静地恢复能量。',
    timestamp: Date.now() - 1000000
  },
  {
    questionId: 'q_money',
    optionIds: ['B'],
    freeText: '比起高薪但不感兴趣，我更想要能让我投入的事。',
    timestamp: Date.now() - 900000
  },
  {
    questionId: 'q_detail',
    optionIds: ['C'],
    freeText: '收尾的细节打磨最容易让我陷进去，总想再改一版。',
    timestamp: Date.now() - 800000
  },
  {
    questionId: 'q_feedback',
    optionIds: ['C'],
    freeText: '我会判断哪些建议真的有效，其余的坚持自己的判断。',
    timestamp: Date.now() - 700000
  },
  {
    questionId: 'q_meaning',
    optionIds: ['A'],
    freeText: '我希望别人说"他做的作品很有想象力"。',
    timestamp: Date.now() - 600000
  },
  {
    questionId: 'q_env',
    optionIds: ['B'],
    freeText: '我更能在独立安静的环境里进入状态。',
    timestamp: Date.now() - 500000
  },
  {
    questionId: 'q_ai',
    optionIds: ['C'],
    freeText: '把 AI 省下的时间用来提升不可替代的创意和判断。',
    timestamp: Date.now() - 400000
  },
  {
    questionId: 'q_uncertain',
    optionIds: ['B'],
    freeText: '先稳住主业，业余时间试这个方向，确认了再全力投入。',
    timestamp: Date.now() - 300000
  },
  {
    questionId: 'q_communicate',
    optionIds: ['B'],
    freeText: '我会直接做一张图给他们看，比讲道理有效。',
    timestamp: Date.now() - 200000
  },
  {
    questionId: 'q_routine',
    optionIds: ['B'],
    freeText: '每周都在变、有压力，但半年下来我更能忍受这种节奏。',
    timestamp: Date.now() - 100000
  },
  {
    questionId: 'q_lead',
    optionIds: ['B'],
    freeText: '我更愿意默默把没人做的那部分做掉，而不是站出来当 leader。',
    timestamp: Date.now()
  }
]
