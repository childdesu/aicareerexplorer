import type { ScenarioQuestion } from '../types'

// 情境式职业访谈题库
// 每道题进入一个具体场景，选项描述具体行为（而非"喜欢/不喜欢"）
// 每个选项携带对各维度的打分增量，构成分析引擎的数据源

export const scenarios: ScenarioQuestion[] = [
  {
    id: 'q_design',
    category: '创造与执行',
    scene:
      '老师给你一个开放式设计任务：“以雨为主题设计一个空间作品。”没有规定具体形式，距离提交还有 7 天。',
    prompt: '你打开电脑，最可能先做什么？',
    allowMulti: true,
    allowFree: true,
    freeHint: '也可以描述你真实会怎么开始，比如“我先 A，没灵感就转 B”。',
    targets: ['workStyle.concept', 'workStyle.research', 'abilities.execution'],
    options: [
      {
        id: 'A',
        label: '灵感涌现期',
        example: '我脑子里可能已经出现黑暗空间、雨声、水面、灯光等画面，我会先把这些画面记录下来。',
        delta: {
          riasec: { A: 3, I: 1 },
          abilities: { visual: 2, creativity: 2, spatial: 1 },
          workStyle: { visual: 2, concept: 1 }
        }
      },
      {
        id: 'B',
        label: '资料探索期',
        example: '我会搜索雨在不同文化、宗教、历史时期中的意义，再看看其他设计师怎么表达。',
        delta: {
          riasec: { I: 3, A: 1 },
          abilities: { research: 3, concept: 1 },
          workStyle: { research: 3 }
        }
      },
      {
        id: 'C',
        label: '概念构建期',
        example: '我会先问自己，雨到底意味着什么？我希望这个作品表达什么？',
        delta: {
          riasec: { I: 2, A: 2 },
          abilities: { concept: 3, creativity: 2, logic: 1 },
          workStyle: { concept: 3 }
        }
      },
      {
        id: 'D',
        label: '技术尝试期',
        example: '先确定使用什么软件、AI 工具、建模方式，再决定作品如何实现。',
        delta: {
          riasec: { R: 2, C: 1, A: 1 },
          abilities: { tech: 3, execution: 2 },
          workStyle: { logic: 2 }
        }
      },
      {
        id: 'E',
        label: '任务拆解期',
        example: '先拆成 概念 / 平面 / 模型 / 效果图 / 排版 / 文本 / 汇报，再排时间表。',
        delta: {
          riasec: { C: 3, E: 1 },
          abilities: { execution: 3, logic: 2 },
          workStyle: { logic: 2, deadline: 2 },
          bigFive: { conscientiousness: 2 }
        }
      },
      {
        id: 'F',
        label: '案例模仿期',
        example: '先找一个喜欢的作品，在其基础上做变化。',
        delta: {
          riasec: { A: 2, C: 1 },
          abilities: { aesthetic: 2, execution: 1 },
          workStyle: { research: 1 }
        }
      }
    ],
    followUps: [
      {
        triggerOptions: ['A', 'C'],
        question: {
          id: 'q_design_fu1',
          category: '创造与执行',
          scene: '你提到会先从画面或概念入手。',
          prompt: '如果在动手前，这个“核心概念”一直不够独特，你会？',
          allowMulti: false,
          allowFree: true,
          freeHint: '也可以用自己的话补充。',
          options: [
            {
              id: 'A',
              label: '继续追问，宁可慢也要找到独特角度',
              delta: { abilities: { concept: 2, research: 1 }, bigFive: { openness: 1, conscientiousness: 1 }, values: { interest: 1, growth: 1 } }
            },
            {
              id: 'B',
              label: '先做一个能跑通的版本，再迭代',
              delta: { abilities: { execution: 2, tech: 1 }, workStyle: { deadline: 1 } }
            },
            {
              id: 'C',
              label: '请教别人或参考其他领域',
              delta: { abilities: { communication: 1, research: 1 }, riasec: { S: 1, I: 1 }, workStyle: { teamwork: 1 } }
            },
            {
              id: 'D',
              label: '用 AI 快速生成多个方向来挑选',
              delta: { abilities: { tech: 2, creativity: 1 }, workStyle: { visual: 1 } }
            }
          ]
        }
      }
    ]
  },

  {
    id: 'q_idea',
    category: '兴趣触发',
    scene:
      '你在电影院看完一部科幻电影。结束后你突然想到一个问题：“如果 AI 真的拥有了情感，人类还有存在的必要吗？”',
    prompt: '你接下来最可能做什么？',
    allowMulti: true,
    allowFree: true,
    freeHint: '如果你选 C/D，你脑子里的第一幅画面可能是什么？',
    targets: ['riasec.I', 'riasec.A', 'abilities.story'],
    options: [
      {
        id: 'A',
        label: '马上搜索相关哲学、科技、历史资料',
        delta: { riasec: { I: 3 }, abilities: { research: 3, logic: 1 }, workStyle: { research: 2 } }
      },
      {
        id: 'B',
        label: '继续思考，试图找到自己的答案',
        delta: { riasec: { I: 2, A: 1 }, abilities: { concept: 2, logic: 1 }, bigFive: { openness: 2 } }
      },
      {
        id: 'C',
        label: '脑子里出现画面，想把它做成短片',
        delta: { riasec: { A: 3 }, abilities: { visual: 2, story: 2, creativity: 2 }, workStyle: { visual: 2 } }
      },
      {
        id: 'D',
        label: '开始构思一个人物和故事',
        delta: { riasec: { A: 3, S: 1 }, abilities: { story: 3, creativity: 2 }, workStyle: { concept: 1 } }
      },
      {
        id: 'E',
        label: '和朋友 / AI 讨论这个问题',
        delta: { riasec: { S: 2, I: 1 }, abilities: { communication: 2 }, workStyle: { teamwork: 1 }, bigFive: { extraversion: 2, agreeableness: 1 } }
      },
      {
        id: 'F',
        label: '记录下来，但很快去做别的事',
        delta: { riasec: {}, abilities: {}, workStyle: { feedback: 1 }, bigFive: { conscientiousness: -1 } }
      }
    ],
    followUps: [
      {
        triggerOptions: ['C', 'D'],
        question: {
          id: 'q_idea_fu1',
          category: '兴趣触发',
          scene: '假设你需要把这种感受变成作品。',
          prompt: '你更愿意负责哪一部分？',
          allowMulti: false,
          allowFree: true,
          options: [
            { id: 'A', label: '画面与视觉风格', delta: { abilities: { visual: 2, aesthetic: 2 }, workStyle: { visual: 2 }, riasec: { A: 2 } } },
            { id: 'B', label: '人物与故事结构', delta: { abilities: { story: 2, concept: 1 }, riasec: { A: 2, S: 1 } } },
            { id: 'C', label: '世界观与设定', delta: { abilities: { concept: 2, research: 1 }, riasec: { I: 2, A: 1 } } },
            { id: 'D', label: '技术与实现', delta: { abilities: { tech: 2, execution: 1 }, riasec: { R: 2 } } },
            { id: 'E', label: '统筹与协调', delta: { abilities: { execution: 2, communication: 1 }, riasec: { E: 2, C: 1 }, workStyle: { teamwork: 2 } } }
          ]
        }
      }
    ]
  },

  {
    id: 'q_difficulty',
    category: '问题解决与韧性',
    scene: '你正在做一个作品，核心概念很好，但实际做出来的效果和想象差距很大。',
    prompt: '你更可能怎么做？',
    allowMulti: false,
    allowFree: true,
    targets: ['bigFive.neuroticism', 'abilities.execution', 'workStyle.deadline'],
    options: [
      {
        id: 'A',
        label: '放弃原概念，重新做一个容易实现的',
        delta: { abilities: { execution: 1 }, bigFive: { conscientiousness: -1, neuroticism: 1 }, workStyle: { deadline: 1 } }
      },
      {
        id: 'B',
        label: '寻找案例，看别人怎么解决',
        delta: { abilities: { research: 2, execution: 1 }, workStyle: { research: 1 } }
      },
      {
        id: 'C',
        label: '保留核心概念，修改表达方式',
        delta: { abilities: { concept: 2, creativity: 1 }, bigFive: { openness: 1, conscientiousness: 1 } }
      },
      {
        id: 'D',
        label: '寻找 AI 或其他工具帮助解决技术问题',
        delta: { abilities: { tech: 2, execution: 1 }, workStyle: { logic: 1 } }
      },
      {
        id: 'E',
        label: '询问老师 / 同学',
        delta: { abilities: { communication: 2 }, riasec: { S: 1 }, workStyle: { teamwork: 1 }, bigFive: { extraversion: 1 } }
      },
      {
        id: 'F',
        label: '先放着，deadline 临近时集中解决',
        delta: { workStyle: { deadline: 2 }, bigFive: { conscientiousness: -1, neuroticism: 1 } }
      }
    ]
  },

  {
    id: 'q_teamwork',
    category: '团队合作与价值观',
    scene:
      '你和一个 AI 技术非常强的同学共同完成一个项目。他能完成你做不到的技术部分，但最终作品署名和收益分配存在竞争。',
    prompt: '你的第一反应更接近哪种？',
    allowMulti: false,
    allowFree: true,
    targets: ['workStyle.teamwork', 'values.prestige', 'values.income'],
    options: [
      {
        id: 'A',
        label: '非常愿意合作，把技术部分交给他',
        delta: { workStyle: { teamwork: 2 }, riasec: { S: 1, E: 1 }, bigFive: { agreeableness: 2, extraversion: 1 }, values: { growth: 1 } }
      },
      {
        id: 'B',
        label: '合作，但必须确保自己核心创意价值被认可',
        delta: { values: { prestige: 2, autonomy: 1 }, abilities: { concept: 1 }, riasec: { A: 1, E: 1 } }
      },
      {
        id: 'C',
        label: '自己学习技术，尽量不依赖对方',
        delta: { abilities: { tech: 2, execution: 1 }, values: { autonomy: 2, growth: 1 }, workStyle: { solo: 2 }, bigFive: { conscientiousness: 1 } }
      },
      {
        id: 'D',
        label: '负责概念和方向，让对方负责实现',
        delta: { abilities: { concept: 2, communication: 1 }, workStyle: { teamwork: 1 }, riasec: { E: 1, A: 1 }, values: { autonomy: 1 } }
      },
      {
        id: 'E',
        label: '如果收益分配不公平，就减少合作',
        delta: { values: { income: 2, prestige: 1 }, bigFive: { agreeableness: -1 } }
      }
    ]
  },

  {
    id: 'q_choice',
    category: '决策与价值观',
    scene: '毕业前你拿到两个机会，只能选一个。',
    prompt: 'A：稳定但枯燥的大厂岗位，月薪 1.2 万；B：喜欢的初创团队，月薪 6 千但有期权和成长空间。你更倾向？',
    allowMulti: false,
    allowFree: true,
    freeHint: '也可以说说你的权衡。',
    targets: ['values.stability', 'values.income', 'values.growth'],
    options: [
      { id: 'A', label: '选稳定大厂', delta: { values: { stability: 3, income: 2, balance: 1 }, riasec: { C: 2 } } },
      { id: 'B', label: '选喜欢的初创', delta: { values: { interest: 2, growth: 3, freedom: 2 }, riasec: { E: 1, I: 1 }, bigFive: { openness: 2 } } },
      { id: 'C', label: '先选大厂攒经验，再跳到喜欢的方向', delta: { values: { stability: 1, growth: 2, income: 1 }, bigFive: { conscientiousness: 2 } } },
      { id: 'D', label: '都不选，继续找更平衡的', delta: { values: { balance: 2, autonomy: 2 }, bigFive: { openness: 1 } } }
    ]
  },

  {
    id: 'q_learning',
    category: '学习方式',
    scene: '你要学一个全新的工具（比如一款 AI 生成软件）。',
    prompt: '你最可能怎么开始？',
    allowMulti: false,
    allowFree: true,
    targets: ['workStyle.research', 'abilities.tech'],
    options: [
      { id: 'A', label: '先看官方文档和系统教程', delta: { abilities: { tech: 1, logic: 2 }, workStyle: { research: 2 }, bigFive: { conscientiousness: 2 } } },
      { id: 'B', label: '直接上手乱点，遇到问题再查', delta: { abilities: { tech: 2, execution: 1 }, workStyle: { feedback: 2 }, bigFive: { openness: 1 } } },
      { id: 'C', label: '找一个真实小项目，边做边学', delta: { abilities: { execution: 2, tech: 1 }, workStyle: { deadline: 1 }, values: { growth: 1 } } },
      { id: 'D', label: '看别人的作品反推做法', delta: { abilities: { aesthetic: 1, research: 1 }, workStyle: { visual: 1, research: 1 } } },
      { id: 'E', label: '报班或找人带', delta: { abilities: { communication: 1 }, riasec: { S: 1 }, workStyle: { teamwork: 1 } } }
    ]
  },

  {
    id: 'q_deadline',
    category: '压力与节奏',
    scene: '一个重要项目只剩 3 天，而你才完成 40%。',
    prompt: '你的真实状态更接近？',
    allowMulti: false,
    allowFree: true,
    targets: ['bigFive.neuroticism', 'workStyle.deadline', 'abilities.execution'],
    options: [
      { id: 'A', label: '立刻列清单，砍掉次要部分', delta: { abilities: { execution: 2, logic: 1 }, workStyle: { deadline: 2 }, bigFive: { conscientiousness: 2 } } },
      { id: 'B', label: '焦虑但硬扛，熬夜做完', delta: { workStyle: { deadline: 1 }, bigFive: { neuroticism: 2, conscientiousness: 1 } } },
      { id: 'C', label: '用 AI 工具批量提速', delta: { abilities: { tech: 2, execution: 1 }, workStyle: { logic: 1 } } },
      { id: 'D', label: '找人分工合作', delta: { abilities: { communication: 2, execution: 1 }, workStyle: { teamwork: 2 }, riasec: { S: 1 } } },
      { id: 'E', label: '先放松一下理清思路再做', delta: { bigFive: { neuroticism: -1, openness: 1 }, values: { balance: 1 } } }
    ]
  },

  {
    id: 'q_social',
    category: '社交与能量',
    scene: '连续 3 天的高强度团队讨论后，今晚你终于有空。',
    prompt: '你更想怎么度过？',
    allowMulti: false,
    allowFree: true,
    targets: ['bigFive.extraversion', 'workStyle.solo'],
    options: [
      { id: 'A', label: '一个人安静地做点自己的事', delta: { bigFive: { extraversion: -2 }, workStyle: { solo: 2 }, values: { autonomy: 1 } } },
      { id: 'B', label: '约一两个好朋友聊聊', delta: { bigFive: { extraversion: 1, agreeableness: 1 }, riasec: { S: 1 } } },
      { id: 'C', label: '去人多热闹的地方放松', delta: { bigFive: { extraversion: 2 }, riasec: { E: 1 } } },
      { id: 'D', label: '继续推进自己的项目', delta: { abilities: { execution: 1 }, workStyle: { solo: 1 }, bigFive: { conscientiousness: 1 } } }
    ]
  },

  {
    id: 'q_money',
    category: '现实与价值观',
    scene: '一个你不太感兴趣但收入很高的岗位（月薪 2.5 万）和一个你很喜欢但收入一般（月薪 8 千）的岗位同时给你 offer。',
    prompt: '抛开其他因素，纯凭直觉你更想要哪个？',
    allowMulti: false,
    allowFree: true,
    targets: ['values.income', 'values.interest'],
    options: [
      { id: 'A', label: '高薪但不感兴趣的', delta: { values: { income: 3, stability: 1, prestige: 1 } } },
      { id: 'B', label: '低薪但喜欢的', delta: { values: { interest: 3, growth: 1, meaning: 1 }, bigFive: { openness: 1 } } },
      { id: 'C', label: '看哪个能学到东西', delta: { values: { growth: 2, interest: 1 } } },
      { id: 'D', label: '先高薪攒钱，再做喜欢的', delta: { values: { income: 1, stability: 1, growth: 1 }, bigFive: { conscientiousness: 2 } } }
    ]
  },

  {
    id: 'q_detail',
    category: '工作偏好',
    scene: '你在整理一份资料 / 作品集。',
    prompt: '你更容易卡在哪一步？',
    allowMulti: false,
    allowFree: true,
    targets: ['bigFive.conscientiousness', 'abilities.execution'],
    options: [
      { id: 'A', label: '一开始的构思，迟迟定不下方向', delta: { abilities: { concept: 1 }, bigFive: { conscientiousness: -1, openness: 1 } } },
      { id: 'B', label: '中期的执行，做不完', delta: { abilities: { execution: -1 }, workStyle: { deadline: 1 }, bigFive: { conscientiousness: -1 } } },
      { id: 'C', label: '收尾的细节打磨，总想再改', delta: { abilities: { aesthetic: 1, execution: 1 }, bigFive: { conscientiousness: 2, neuroticism: 1 } } },
      { id: 'D', label: '几乎不卡，按计划走完', delta: { abilities: { execution: 2 }, bigFive: { conscientiousness: 2 }, workStyle: { logic: 1 } } }
    ]
  },

  {
    id: 'q_feedback',
    category: '反馈与成长',
    scene: '你提交了一份作品，老师 / 主管给了很多批评意见。',
    prompt: '你心里最真实的反应是？',
    allowMulti: false,
    allowFree: true,
    targets: ['bigFive.neuroticism', 'bigFive.agreeableness', 'values.growth'],
    options: [
      { id: 'A', label: '认真记录，逐条改进', delta: { abilities: { execution: 1 }, bigFive: { conscientiousness: 2, agreeableness: 1 }, values: { growth: 2 } } },
      { id: 'B', label: '先难过一阵，缓过来再改', delta: { bigFive: { neuroticism: 2, agreeableness: 1 } } },
      { id: 'C', label: '判断哪些建议有效，其余坚持自己', delta: { abilities: { concept: 1, logic: 1 }, values: { autonomy: 2 }, bigFive: { openness: 1 } } },
      { id: 'D', label: '当场辩解，维护自己的设计', delta: { values: { autonomy: 1, prestige: 1 }, bigFive: { agreeableness: -1, extraversion: 1 } } }
    ]
  },

  {
    id: 'q_meaning',
    category: '社会意义',
    scene: '想象 10 年后，别人提起你的工作。',
    prompt: '你最希望听到哪种评价？',
    allowMulti: false,
    allowFree: true,
    targets: ['values.meaning', 'values.prestige'],
    options: [
      { id: 'A', label: '“他做的作品很有想象力”', delta: { values: { interest: 1, prestige: 1 }, riasec: { A: 2 }, abilities: { creativity: 1 } } },
      { id: 'B', label: '“他帮助了很多人”', delta: { values: { meaning: 3 }, riasec: { S: 3 } } },
      { id: 'C', label: '“他赚了很多钱，很成功”', delta: { values: { income: 2, prestige: 2 }, riasec: { E: 2 } } },
      { id: 'D', label: '“他在某个领域研究得很深”', delta: { values: { growth: 2, prestige: 1 }, riasec: { I: 3 }, abilities: { research: 1 } } },
      { id: 'E', label: '“他自由地过着自己想要的生活”', delta: { values: { freedom: 3, autonomy: 2, balance: 1 }, bigFive: { openness: 1 } } }
    ]
  },

  {
    id: 'q_env',
    category: '工作环境',
    scene: '两种工作环境二选一。',
    prompt: 'A：开放工位、频繁协作、节奏快；B：独立空间、安静专注、节奏自主。你更倾向？',
    allowMulti: false,
    allowFree: true,
    targets: ['workStyle.solo', 'workStyle.teamwork'],
    options: [
      { id: 'A', label: '开放协作型', delta: { workStyle: { teamwork: 2, feedback: 1 }, riasec: { S: 1, E: 1 }, bigFive: { extraversion: 2 } } },
      { id: 'B', label: '独立专注型', delta: { workStyle: { solo: 2, longterm: 1 }, bigFive: { extraversion: -1 }, values: { autonomy: 1 } } },
      { id: 'C', label: '看任务，灵活切换', delta: { workStyle: { teamwork: 1, solo: 1 }, bigFive: { openness: 1 } } }
    ]
  },

  {
    id: 'q_ai',
    category: '技术态度',
    scene: '同事用 AI 一晚上完成了你原本要一周做完的视觉稿。',
    prompt: '你的真实感受更接近？',
    allowMulti: false,
    allowFree: true,
    targets: ['abilities.tech', 'bigFive.openness'],
    options: [
      { id: 'A', label: '立刻研究他用的工具和流程', delta: { abilities: { tech: 2, research: 1 }, workStyle: { research: 1 }, bigFive: { openness: 2 } } },
      { id: 'B', label: '有点焦虑，担心被取代', delta: { bigFive: { neuroticism: 2 } } },
      { id: 'C', label: '把省下的时间用来提升不可替代的部分（创意 / 判断）', delta: { abilities: { concept: 1, creativity: 1 }, values: { growth: 2 } } },
      { id: 'D', label: '无所谓，AI 做不了我擅长的事', delta: { bigFive: { openness: -1 }, values: { autonomy: 1 } } }
    ]
  },

  {
    id: 'q_uncertain',
    category: '不确定性',
    scene: '一个方向你很喜欢，但前景很不确定，可能 2 年后才有结果。',
    prompt: '你会？',
    allowMulti: false,
    allowFree: true,
    targets: ['values.stability', 'values.growth', 'bigFive.openness'],
    options: [
      { id: 'A', label: '全身心投入，赌一把', delta: { values: { interest: 2, growth: 2, freedom: 1 }, bigFive: { openness: 2, neuroticism: -1 } } },
      { id: 'B', label: '主业稳定，业余试这个方向', delta: { values: { stability: 2, interest: 1 }, bigFive: { conscientiousness: 2 } } },
      { id: 'C', label: '先观察一段时间再决定', delta: { values: { stability: 1 }, bigFive: { conscientiousness: 1, neuroticism: 1 } } },
      { id: 'D', label: '放弃，选更稳妥的路', delta: { values: { stability: 3, income: 1 }, bigFive: { openness: -1 } } }
    ]
  },

  {
    id: 'q_communicate',
    category: '沟通与表达',
    scene: '你要向一群完全不懂你专业的人解释你的一个创意。',
    prompt: '你最常用的方式是？',
    allowMulti: false,
    allowFree: true,
    targets: ['abilities.communication', 'abilities.story'],
    options: [
      { id: 'A', label: '讲故事，从场景带入', delta: { abilities: { story: 2, communication: 2 }, riasec: { A: 1, S: 1 } } },
      { id: 'B', label: '用图 / 视觉直接展示', delta: { abilities: { visual: 2, communication: 1 }, workStyle: { visual: 1 } } },
      { id: 'C', label: '讲逻辑，从问题推导到方案', delta: { abilities: { logic: 2, communication: 1 }, workStyle: { logic: 1 } } },
      { id: 'D', label: '找类比，用他们熟悉的事物解释', delta: { abilities: { concept: 1, communication: 2 }, riasec: { I: 1 } } },
      { id: 'E', label: '不太擅长，更愿意直接做出来给他们看', delta: { abilities: { execution: 1 }, bigFive: { extraversion: -1 }, workStyle: { solo: 1 } } }
    ]
  },

  {
    id: 'q_routine',
    category: '重复与变化',
    scene: '一份工作需要每天重复相似流程，但很稳定；另一份每周都在变，但压力大。',
    prompt: '半年下来，你更能忍受哪种？',
    allowMulti: false,
    allowFree: true,
    targets: ['riasec.C', 'bigFive.openness'],
    options: [
      { id: 'A', label: '重复稳定的', delta: { riasec: { C: 3 }, values: { stability: 2, balance: 1 }, bigFive: { openness: -1, conscientiousness: 1 } } },
      { id: 'B', label: '变化压力的', delta: { riasec: { A: 1, E: 1, I: 1 }, values: { growth: 2, interest: 1 }, bigFive: { openness: 2, neuroticism: 1 } } },
      { id: 'C', label: '想要稳定的底盘 + 偶尔的变化', delta: { values: { stability: 1, growth: 1, balance: 1 } } }
    ]
  },

  {
    id: 'q_lead',
    category: '领导与影响',
    scene: '团队陷入僵局，没人推动。',
    prompt: '你更可能？',
    allowMulti: false,
    allowFree: true,
    targets: ['riasec.E', 'abilities.execution'],
    options: [
      { id: 'A', label: '主动站出来定方向', delta: { riasec: { E: 3 }, abilities: { execution: 1, communication: 1 }, bigFive: { extraversion: 2, conscientiousness: 1 } } },
      { id: 'B', label: '默默把没人做的部分做掉', delta: { abilities: { execution: 2 }, workStyle: { solo: 1 }, bigFive: { agreeableness: 1, conscientiousness: 1 } } },
      { id: 'C', label: '提建议但不当 leader', delta: { abilities: { concept: 1, communication: 1 }, riasec: { I: 1 } } },
      { id: 'D', label: '等别人推动', delta: { bigFive: { extraversion: -1, conscientiousness: -1 } } }
    ]
  }
]

// 按 id 索引
export const scenarioMap: Record<string, ScenarioQuestion> = Object.fromEntries(
  scenarios.map((s) => [s.id, s])
)
