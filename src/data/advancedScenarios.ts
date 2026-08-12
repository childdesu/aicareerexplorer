import type { ScenarioQuestion } from '../types'

// 进阶题库：多交互模式 + 新测评维度（Adaptability / DecisionDiff / PEFit）
// 让访谈有"游戏化探索感"，每隔几题切换交互形式

export const advancedScenarios: ScenarioQuestion[] = [
  // —— 二选一：价值冲突 ——
  {
    id: 'q2_either_freedom_money',
    category: '价值冲突',
    scene: '你必须选一个长期状态，没有折中。',
    prompt: 'A：完全自由但收入不稳定；B：高收入但没有创作自由。',
    allowMulti: false,
    allowFree: true,
    mode: 'either',
    science: 'behavioral',
    freeHint: '也可以说说你权衡的关键点。',
    targets: ['values.freedom', 'values.income'],
    options: [
      { id: 'A', label: '完全自由，收入不稳定', example: '我能决定做什么、什么时候做，但收入会波动。', delta: { values: { freedom: 3, autonomy: 2, interest: 1 }, bigFive: { openness: 1 } } },
      { id: 'B', label: '高收入，没有创作自由', example: '稳定高薪，但做的是别人定好的事。', delta: { values: { income: 3, stability: 2, prestige: 1 } } }
    ]
  },

  // —— 排序：你最看重的 ——
  {
    id: 'q2_rank_values',
    category: '职业价值观',
    scene: '把下面四项按"你最在意 → 最不在意"排序。',
    prompt: '拖动你的顺序（最上方最重要）。',
    allowMulti: false,
    allowFree: false,
    mode: 'rank',
    rankMin: 4,
    science: 'standardized',
    targets: ['values'],
    options: [
      { id: 'growth', label: '持续成长', delta: { values: { growth: 1 } } },
      { id: 'income', label: '高收入', delta: { values: { income: 1 } } },
      { id: 'meaning', label: '做有意义的事', delta: { values: { meaning: 1 } } },
      { id: 'balance', label: '工作生活平衡', delta: { values: { balance: 1 } } }
    ]
  },

  // —— 微型任务：发散思维 ——
  {
    id: 'q2_micro_rain',
    category: '能力探索',
    scene: '一个微型创作任务，不会评分，只是想看你怎么想。',
    prompt: '主题是「雨」。请在一分钟内写出三种完全不同的表达方式（文字即可）。',
    allowMulti: false,
    allowFree: true,
    mode: 'microTask',
    science: 'behavioral',
    microTaskRubric: ['发散思维', '概念生成', '联想能力'],
    freeHint: '例如：1. … 2. … 3. …',
    targets: ['abilities.creativity', 'abilities.concept'],
    options: [
      // 占位选项：微型任务以自由输入为主
      { id: 'done', label: '我写好了', delta: { abilities: { creativity: 2, concept: 1 } } }
    ]
  },

  // —— 微型任务：约束下的问题解决 ——
  {
    id: 'q2_micro_budget',
    category: '能力探索',
    scene: '接上一个主题。现在你的预算被砍掉 50%。',
    prompt: '你会怎么修改方案，让它仍然成立？',
    allowMulti: false,
    allowFree: true,
    mode: 'microTask',
    science: 'behavioral',
    microTaskRubric: ['约束下的问题解决', '资源利用', '判断力'],
    freeHint: '简单说你的思路即可。',
    targets: ['abilities.execution', 'abilities.logic'],
    options: [
      { id: 'done', label: '我写好了', delta: { abilities: { execution: 1, logic: 1 } } }
    ]
  },

  // —— 微型任务：信息压缩 / 沟通 ——
  {
    id: 'q2_micro_explain',
    category: '能力探索',
    scene: '把你正在做或最感兴趣的一个复杂概念，解释给一个 12 岁的小孩听。',
    prompt: '用一段话写下来。',
    allowMulti: false,
    allowFree: true,
    mode: 'microTask',
    science: 'behavioral',
    microTaskRubric: ['信息压缩', '语言表达', '沟通能力'],
    freeHint: '不用很长，两三句即可。',
    targets: ['abilities.communication', 'abilities.story'],
    options: [
      { id: 'done', label: '我写好了', delta: { abilities: { communication: 1, story: 1 } } }
    ]
  },

  // —— Adaptability: Concern ——
  {
    id: 'q2_future_think',
    category: '职业适应力',
    scene: '想象 5 年后的自己。',
    prompt: '你最近一次认真想"5 年后想成为什么样"是什么时候？',
    allowMulti: false,
    allowFree: true,
    mode: 'choice',
    science: 'standardized',
    targets: ['adaptability.concern'],
    options: [
      { id: 'A', label: '经常想，已经有大致方向', delta: { adaptability: { concern: 3, control: 1 } } },
      { id: 'B', label: '偶尔想，但比较模糊', delta: { adaptability: { concern: 2 } } },
      { id: 'C', label: '很少想，先过好当下', delta: { adaptability: { concern: 0 } } },
      { id: 'D', label: '想很多但越想越乱', delta: { adaptability: { concern: 2, control: -1 }, decisionDiff: { goalConflict: 1 } } }
    ]
  },

  // —— Adaptability: Control ——
  {
    id: 'q2_decision_control',
    category: '职业适应力',
    scene: '关于"选什么工作"这件事。',
    prompt: '你觉得最终决定你职业方向的，主要会是谁？',
    allowMulti: false,
    allowFree: true,
    mode: 'choice',
    science: 'standardized',
    targets: ['adaptability.control', 'decisionDiff.familyExpect'],
    options: [
      { id: 'A', label: '我自己', delta: { adaptability: { control: 3 } } },
      { id: 'B', label: '我和家人商量后共同决定', delta: { adaptability: { control: 2 }, decisionDiff: { familyExpect: 1 } } },
      { id: 'C', label: '看机会和市场', delta: { adaptability: { control: 0 }, decisionDiff: { marketUnclear: 1 } } },
      { id: 'D', label: '还没想清楚怎么决定', delta: { adaptability: { control: -1 }, decisionDiff: { noAction: 1, lowConfidence: 1 } } }
    ]
  },

  // —— Adaptability: Curiosity ——
  {
    id: 'q2_explore_active',
    category: '职业适应力',
    scene: '过去半年里。',
    prompt: '你主动了解过多少种"你没做过的工作"？（看文章、问人、试做都算）',
    allowMulti: false,
    allowFree: false,
    mode: 'choice',
    science: 'standardized',
    targets: ['adaptability.curiosity'],
    options: [
      { id: 'A', label: '0 种', delta: { adaptability: { curiosity: 0 }, decisionDiff: { infoLack: 1 } } },
      { id: 'B', label: '1–3 种', delta: { adaptability: { curiosity: 2 } } },
      { id: 'C', label: '4–10 种', delta: { adaptability: { curiosity: 3 } } },
      { id: 'D', label: '记不清，但很多', delta: { adaptability: { curiosity: 2 }, decisionDiff: { choiceOverload: 1 } } }
    ]
  },

  // —— Adaptability: Confidence ——
  {
    id: 'q2_confidence',
    category: '职业适应力',
    scene: '假设你 30 岁，发现自己走错了方向。',
    prompt: '你有多相信"我能重新调整并走出来"?',
    allowMulti: false,
    allowFree: true,
    mode: 'choice',
    science: 'standardized',
    targets: ['adaptability.confidence'],
    options: [
      { id: 'A', label: '非常相信', delta: { adaptability: { confidence: 3 } } },
      { id: 'B', label: '比较相信，但会焦虑', delta: { adaptability: { confidence: 2 }, bigFive: { neuroticism: 1 } } },
      { id: 'C', label: '不确定', delta: { adaptability: { confidence: 0 }, decisionDiff: { fearWrong: 1, lowConfidence: 1 } } },
      { id: 'D', label: '不太相信', delta: { adaptability: { confidence: -1 }, decisionDiff: { fearWrong: 2, lowConfidence: 2 } } }
    ]
  },

  // —— Decision Difficulty: 信息不足 ——
  {
    id: 'q2_info_lack',
    category: '决策困难',
    scene: '当你说"不知道做什么"的时候。',
    prompt: '更接近哪种情况？',
    allowMulti: false,
    allowFree: true,
    mode: 'choice',
    science: 'standardized',
    targets: ['decisionDiff.infoLack', 'decisionDiff.selfUnclear'],
    options: [
      { id: 'A', label: '不知道外面有哪些工作', delta: { decisionDiff: { infoLack: 2 } } },
      { id: 'B', label: '不知道自己喜欢什么', delta: { decisionDiff: { selfUnclear: 2 } } },
      { id: 'C', label: '知道喜欢什么，但不知道能不能养活自己', delta: { decisionDiff: { goalConflict: 1, economicPressure: 1 } } },
      { id: 'D', label: '选择太多，不知道怎么取舍', delta: { decisionDiff: { choiceOverload: 2, goalConflict: 1 } } }
    ]
  },

  // —— Decision Difficulty: 害怕选错 ——
  {
    id: 'q2_fear_wrong',
    category: '决策困难',
    scene: '面对一个需要承诺 2–3 年的选择。',
    prompt: '你最担心的是？',
    allowMulti: false,
    allowFree: true,
    mode: 'choice',
    science: 'standardized',
    targets: ['decisionDiff.fearWrong', 'decisionDiff.economicPressure'],
    options: [
      { id: 'A', label: '选错方向，浪费时间', delta: { decisionDiff: { fearWrong: 2 } } },
      { id: 'B', label: '收入不够养活自己', delta: { decisionDiff: { economicPressure: 2 }, values: { income: 1 } } },
      { id: 'C', label: '让家人失望', delta: { decisionDiff: { familyExpect: 2 } } },
      { id: 'D', label: '发现自己其实做不好', delta: { decisionDiff: { lowConfidence: 2 } } }
    ]
  },

  // —— P-E Fit：通过场景判断（不直接问"喜欢什么环境"）——
  {
    id: 'q2_env_judge',
    category: '工作环境适配',
    scene: '你刚进入一个新团队，第一周。',
    prompt: '哪种情况更让你不舒服？',
    allowMulti: false,
    allowFree: false,
    mode: 'either',
    science: 'behavioral',
    targets: ['peFit.openStructured', 'peFit.autonomousManaged'],
    options: [
      { id: 'A', label: '完全没有流程，每天要自己摸索', example: '太开放、太模糊让我焦虑。', delta: { peFit: { openStructured: -1, autonomousManaged: -1 }, bigFive: { conscientiousness: 1 } } },
      { id: 'B', label: '流程严格死板，每天都被规定做什么', example: '太结构化让我没有发挥空间。', delta: { peFit: { openStructured: 1, autonomousManaged: 1 }, bigFive: { openness: 1 } } }
    ]
  },

  // —— P-E Fit：压力 / 项目周期 ——
  {
    id: 'q2_pace',
    category: '工作环境适配',
    scene: '两种工作节奏二选一。',
    prompt: 'A：每周一个小项目，节奏快但都较短；B：一个项目做半年，节奏慢但深入。',
    allowMulti: false,
    allowFree: true,
    mode: 'either',
    science: 'behavioral',
    targets: ['peFit.shortLong', 'peFit.lowHighPressure'],
    options: [
      { id: 'A', label: '短周期快节奏', delta: { peFit: { shortLong: 1, lowHighPressure: 1 }, workStyle: { deadline: 1, feedback: 1 } } },
      { id: 'B', label: '长周期深投入', delta: { peFit: { shortLong: -1, lowHighPressure: -1 }, workStyle: { longterm: 1 } } }
    ]
  },

  // —— 价值冲突：兴趣 vs 收入 ——
  {
    id: 'q2_conflict_interest_income',
    category: '价值冲突',
    scene: '一个你非常喜欢但起薪 6k 的方向，和一个你不感兴趣但起薪 1.8w 的方向。',
    prompt: '如果只能选一个长期发展，你会？',
    allowMulti: false,
    allowFree: true,
    mode: 'valueConflict',
    science: 'behavioral',
    freeHint: '说说你真实的取舍逻辑。',
    targets: ['values.interest', 'values.income'],
    options: [
      { id: 'A', label: '选喜欢的，钱够活就行', delta: { values: { interest: 3, meaning: 1 }, bigFive: { openness: 1 } } },
      { id: 'B', label: '选高薪，业余再做喜欢的', delta: { values: { income: 2, stability: 1 }, bigFive: { conscientiousness: 1 } } },
      { id: 'C', label: '找一个能兼顾的中间方向', delta: { values: { balance: 1 }, decisionDiff: { goalConflict: 1 } } }
    ]
  },

  // —— 价值冲突：成长 vs 平衡 ——
  {
    id: 'q2_conflict_growth_balance',
    category: '价值冲突',
    scene: '两个 offer。',
    prompt: 'A：高强度但 2 年能学到很多；B：节奏舒适但成长较慢。',
    allowMulti: false,
    allowFree: false,
    mode: 'valueConflict',
    science: 'behavioral',
    targets: ['values.growth', 'values.balance'],
    options: [
      { id: 'A', label: '高强度高成长', delta: { values: { growth: 3 }, bigFive: { neuroticism: 1 } } },
      { id: 'B', label: '舒适平衡', delta: { values: { balance: 3, stability: 1 } } }
    ]
  },

  // —— 微型场景：空房间（开放式探索）——
  {
    id: 'q2_empty_room',
    category: '行为探索',
    scene: '现在给你一间空房间，30 分钟，不限用途。',
    prompt: '你最可能先做什么？',
    allowMulti: false,
    allowFree: true,
    mode: 'choice',
    science: 'behavioral',
    freeHint: '凭直觉，第一反应。',
    targets: ['workStyle.concept', 'abilities.creativity'],
    options: [
      { id: 'A', label: '想这间房间能用来做什么', delta: { abilities: { concept: 2, creativity: 1 }, workStyle: { concept: 2 } } },
      { id: 'B', label: '开始动手布置，边做边想', delta: { abilities: { execution: 2 }, workStyle: { feedback: 1 } } },
      { id: 'C', label: '找参考，看别人怎么用空房间', delta: { abilities: { research: 2 }, workStyle: { research: 2 } } },
      { id: 'D', label: '叫朋友一起来想', delta: { abilities: { communication: 1 }, workStyle: { teamwork: 1 }, bigFive: { extraversion: 1 } } }
    ],
    followUps: [
      {
        triggerKeywords: ['分钟', '时间'],
        question: {
          id: 'q2_empty_room_fu1',
          category: '行为探索',
          scene: '如果时间从 30 分钟缩短到 5 分钟呢？',
          prompt: '你会改变做法吗？',
          allowMulti: false,
          allowFree: true,
          mode: 'choice',
          science: 'behavioral',
          options: [
            { id: 'A', label: '会，更果断地动手', delta: { workStyle: { deadline: 2 }, bigFive: { conscientiousness: 1 } } },
            { id: 'B', label: '不会，思路不变只是更精简', delta: { abilities: { concept: 1 }, bigFive: { openness: 1 } } },
            { id: 'C', label: '会慌，可能反而做不动', delta: { bigFive: { neuroticism: 2 } } }
          ]
        }
      }
    ]
  },

  // —— 反向探查：明确说出想了解的方向（允许用户改变方向）——
  {
    id: 'q2_pivot',
    category: '探索方向',
    scene: '在继续之前。',
    prompt: '你有没有特别想了解的某个职业方向？（没有就选"由你来引导"）',
    allowMulti: false,
    allowFree: true,
    mode: 'choice',
    science: 'aiInferred',
    freeHint: '例如：心理学相关 / 数据方向 / 完全不确定，由你引导。',
    targets: ['adaptability.curiosity'],
    options: [
      { id: 'pivot', label: '我想换个方向探索', example: '我其实更想了解 XX 相关的职业。', delta: { adaptability: { curiosity: 1 } } },
      { id: 'free', label: '由你来引导', delta: { adaptability: { control: 1 } } }
    ]
  }
]

export const advancedScenarioMap: Record<string, ScenarioQuestion> = Object.fromEntries(
  advancedScenarios.map((s) => [s.id, s])
)
