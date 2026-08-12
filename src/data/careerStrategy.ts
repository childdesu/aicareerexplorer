import type { Career } from '../types'

// 职业战略层数据：趋势 / 壁垒 / 可迁移能力 / 反向风险 / 多路径 / 可能后悔
// 按职业 id 索引，在 careers.ts 加载后合并

type StrategicFields = Pick<Career,
  'trend' | 'barriers' | 'transferable' | 'reverseRisk' | 'paths' | 'regretIfChoose' | 'regretIfNotChoose'
>

export const careerStrategy: Record<string, StrategicFields> = {
  ai_visual_designer: {
    trend: {
      currentDemand: 'AIGC 内容需求旺盛，岗位 2 年内增长明显',
      futureTrend: '未来 3–5 年持续增长，但岗位结构会分化',
      industryGrowth: '数字内容 / 营销 / 电商持续投入 AI 视觉',
      aiImpact: '高度受益——AI 是工具而非替代，关键在于创意判断',
      automationRisk: '中低：纯执行被替代，概念与判断不可替代',
      newRolesChance: '可能出现 AI 创意总监、AIGC 工作流设计师等新岗位',
      salaryChange: '初级薪资平稳，能驾驭 AI 的高级岗溢价上升',
      talentCompetition: '中高：入门门槛降低导致初级竞争激烈',
      geoConcentration: '集中于一线及新一线创意城市',
      eduChange: '学历权重下降，作品集权重上升',
      skillChange: '从"会软件"转向"会调教 AI + 有审美"',
      outlook: '上升',
      evidenceConfidence: 'medium'
    },
    barriers: { professional: 3, portfolio: 5, experience: 4, cognition: 4, communication: 3, business: 3, resource: 2, relationship: 2, execution: 4 },
    transferable: [{ problemDef: 6, creativity: 8, aesthetic: 8, complexInfo: 5, humanMind: 3, communication: 5, negotiation: 3, sales: 3, resourceIntegration: 4, aiCollaboration: 8, projectDelivery: 6, businessJudgment: 4 }],
    reverseRisk: [
      '如果只停在"会用 AI 出图"而不建立审美与概念判断，容易被工具同质化淘汰。',
      '商业项目里创意自由度有限，可能长期做"别人要的东西"而非"自己想做的"。',
      '故事结构与长期项目执行是当前短板，影响向更高层级发展。'
    ],
    paths: [
      {
        type: '稳健', income: '8–18k → 15–30k（3 年）', growth: '中', risk: '低',
        learningCost: '中', resourceNeed: '低', entryDifficulty: '中',
        longTermCeiling: '资深设计师 / 设计主管',
        steps: ['入职中型公司设计岗', '积累商业项目', '建立稳定作品集', '向资深或主管晋升']
      },
      {
        type: '平衡', income: '10–25k + 副业项目', growth: '中高', risk: '中',
        learningCost: '中高', resourceNeed: '中', entryDifficulty: '中',
        longTermCeiling: '独立设计师 / 小型工作室',
        steps: ['主业 + 接自由项目', '建立个人作品账号', '逐步提高客单价', '过渡到半独立']
      },
      {
        type: '高风险高回报', income: '波动大，0–50k+', growth: '高', risk: '高',
        learningCost: '高', resourceNeed: '中高', entryDifficulty: '高',
        longTermCeiling: 'AI 创意工作室主理人 / 个人 IP',
        steps: ['All in AIGC 创作', '持续输出建立受众', '接高客单价项目', '组建小团队或个人 IP']
      }
    ],
    regretIfChoose: '你可能会因为长期做商业命题、创作自由受限而感到疲惫，尤其在还没建立个人风格时。',
    regretIfNotChoose: '如果不选择，你可能会错过 AI 时代创意表达的最佳窗口期，看着别人用你本可掌握的工具做出你脑海里的画面。'
  },

  ux_designer: {
    trend: {
      currentDemand: '稳定，AI 产品带来新需求',
      futureTrend: '平稳增长，向 AI 体验与策略倾斜',
      industryGrowth: '产品体验需求持续',
      aiImpact: 'AI 辅助提效，用户洞察仍为核心',
      automationRisk: '低：执行层部分替代，研究与判断不可替代',
      newRolesChance: 'AI 交互设计师、体验策略师等',
      salaryChange: '平稳上升，策略岗溢价',
      talentCompetition: '中高',
      geoConcentration: '一线互联网城市',
      eduChange: '本科为主，跨专业增多',
      skillChange: '从画原型到懂 AI + 用户心理 + 商业',
      outlook: '稳定',
      evidenceConfidence: 'medium'
    },
    barriers: { professional: 4, portfolio: 4, experience: 5, cognition: 4, communication: 5, business: 4, resource: 2, relationship: 3, execution: 4 },
    transferable: [{ problemDef: 8, creativity: 5, aesthetic: 6, complexInfo: 7, humanMind: 7, communication: 8, negotiation: 5, sales: 3, resourceIntegration: 5, aiCollaboration: 6, projectDelivery: 8, businessJudgment: 6 }],
    reverseRisk: [
      '大量时间花在沟通与协调，可能压缩纯创造时间。',
      '如果倾向高度独立创作，团队协作环境可能让你能量消耗较快。',
      '需要持续学习商业与用户心理，否则容易停留在画图层面。'
    ],
    paths: [
      { type: '稳健', income: '10–22k → 18–35k', growth: '中', risk: '低', learningCost: '中', resourceNeed: '低', entryDifficulty: '中', longTermCeiling: '资深 UX / 体验负责人', steps: ['入职产品公司', '积累完整产品案例', '建立研究能力', '向体验策略发展'] },
      { type: '平衡', income: '12–28k + 顾问', growth: '中高', risk: '中', learningCost: '中高', resourceNeed: '中', entryDifficulty: '中高', longTermCeiling: '体验顾问 / 自由咨询师', steps: ['主业深耕', '业余做顾问', '建立行业口碑', '过渡到独立顾问'] },
      { type: '高风险高回报', income: '波动 + 股权', growth: '高', risk: '高', learningCost: '高', resourceNeed: '高', entryDifficulty: '高', longTermCeiling: '产品负责人 / 创业', steps: ['加入早期创业', '主导产品体验', '获得股权', '向产品负责人或创业发展'] }
    ],
    regretIfChoose: '你可能会因为工作高度依赖沟通协调、创造空间被产品目标约束而感到不满足。',
    regretIfNotChoose: '如果不选择，你可能会错过把"洞察 + 逻辑 + 同理心"整合成可用产品的满足感。'
  },

  content_strategist: {
    trend: {
      currentDemand: '旺盛，内容营销需求持续',
      futureTrend: '增长，但要求更高判断力',
      industryGrowth: '内容 / 品牌投入增加',
      aiImpact: 'AI 大幅提效，策划与判断价值上升',
      automationRisk: '中：纯写作被替代，策划与创意不可替代',
      newRolesChance: 'AI 内容总监、品牌叙事师',
      salaryChange: '策划岗溢价，纯写手承压',
      talentCompetition: '中高',
      geoConcentration: '一线 + 远程',
      eduChange: '专业不限，作品为王',
      skillChange: '从写到策划 + 调教 AI + 商业',
      outlook: '上升',
      evidenceConfidence: 'medium'
    },
    barriers: { professional: 3, portfolio: 4, experience: 5, cognition: 5, communication: 6, business: 5, resource: 3, relationship: 3, execution: 4 },
    transferable: [{ problemDef: 7, creativity: 7, aesthetic: 5, complexInfo: 7, humanMind: 7, communication: 8, negotiation: 5, sales: 5, resourceIntegration: 5, aiCollaboration: 7, projectDelivery: 6, businessJudgment: 6 }],
    reverseRisk: [
      '内容行业节奏快、KPI 压力大，长期可能消耗创造欲。',
      '商业内容与个人表达冲突，可能逐渐失去"为自己写"的动力。',
      '需要稳定的商业判断，否则容易沦为流量工具。'
    ],
    paths: [
      { type: '稳健', income: '7–16k → 12–22k', growth: '中', risk: '低', learningCost: '中', resourceNeed: '低', entryDifficulty: '中', longTermCeiling: '内容负责人 / 品牌经理', steps: ['入职内容团队', '积累案例', '建立策划能力', '向品牌策略发展'] },
      { type: '平衡', income: '10–20k + 自媒体', growth: '中高', risk: '中', learningCost: '中', resourceNeed: '中', entryDifficulty: '中', longTermCeiling: '独立内容人 / 个人 IP', steps: ['主业 + 自媒体', '积累受众', '探索变现', '过渡到独立'] },
      { type: '高风险高回报', income: '波动 + IP 收入', growth: '高', risk: '高', learningCost: '高', resourceNeed: '中', entryDifficulty: '高', longTermCeiling: '个人 IP / 创意工作室', steps: ['All in 个人内容', '建立独特风格', '多元变现', '组建小团队'] }
    ],
    regretIfChoose: '你可能会因为长期被流量和 KPI 驱动、失去创作纯粹性而感到倦怠。',
    regretIfNotChoose: '如果不选择，你可能会错过把"洞察 + 故事 + 表达"变成影响力的机会。'
  },

  researcher: {
    trend: {
      currentDemand: '稳定，AI 与商业研究需求上升',
      futureTrend: '深度洞察更稀缺',
      industryGrowth: '研究型岗位在 AI 时代价值上升',
      aiImpact: 'AI 加速资料处理，深度判断更稀缺',
      automationRisk: '低：信息收集被替代，洞察不可替代',
      newRolesChance: 'AI 研究科学家、商业洞察师',
      salaryChange: '深度研究岗溢价',
      talentCompetition: '中',
      geoConcentration: '一线 + 高校',
      eduChange: '研究生起步，博士加分',
      skillChange: '从查资料到调教 AI + 批判性思维',
      outlook: '稳定',
      evidenceConfidence: 'medium'
    },
    barriers: { professional: 5, portfolio: 3, experience: 5, cognition: 6, communication: 4, business: 3, resource: 3, relationship: 3, execution: 4 },
    transferable: [{ problemDef: 8, creativity: 5, aesthetic: 3, complexInfo: 9, humanMind: 5, communication: 6, negotiation: 3, sales: 2, resourceIntegration: 4, aiCollaboration: 6, projectDelivery: 6, businessJudgment: 5 }],
    reverseRisk: [
      '研究周期长、回报慢，与高收入动机可能冲突。',
      '容易停留在学术层面，缺乏落地能力。',
      '如果创造欲强，纯研究可能无法满足表达需求。'
    ],
    paths: [
      { type: '稳健', income: '10–20k → 15–28k', growth: '中', risk: '低', learningCost: '高', resourceNeed: '中', entryDifficulty: '中高', longTermCeiling: '研究负责人 / 策略师', steps: ['读研深造', '进入研究院或大厂', '积累论文与报告', '向研究负责人发展'] },
      { type: '平衡', income: '12–25k + 顾问', growth: '中', risk: '中', learningCost: '高', resourceNeed: '中', entryDifficulty: '中高', longTermCeiling: '独立研究顾问', steps: ['主业研究', '业余做行业顾问', '建立专业声誉', '过渡到独立顾问'] },
      { type: '高风险高回报', income: '股权 + 长期回报', growth: '高', risk: '高', learningCost: '极高', resourceNeed: '高', entryDifficulty: '高', longTermCeiling: '研究科学家 / 创业', steps: ['博士深造', '前沿研究', '技术转化', '创业或加入深科技'] }
    ],
    regretIfChoose: '你可能会因为研究周期长、看不到即时反馈、与创造表达脱节而感到焦虑。',
    regretIfNotChoose: '如果不选择，你可能会错过把"对问题的深度好奇"转化为专业深度与影响力的路径。'
  },

  product_manager: {
    trend: {
      currentDemand: '旺盛，AI 产品需求增加',
      futureTrend: '增长，但要求更高整合能力',
      industryGrowth: '产品岗位在 AI 时代仍是核心',
      aiImpact: 'AI 改变部分执行，协调与判断更关键',
      automationRisk: '低：文档被替代，决策不可替代',
      newRolesChance: 'AI 产品经理、产品策略师',
      salaryChange: '高位稳定，AI 方向溢价',
      talentCompetition: '高',
      geoConcentration: '一线互联网城市',
      eduChange: '本科为主，复合背景加分',
      skillChange: '从画原型到懂 AI + 商业 + 用户',
      outlook: '稳定',
      evidenceConfidence: 'medium'
    },
    barriers: { professional: 4, portfolio: 3, experience: 6, cognition: 5, communication: 7, business: 6, resource: 4, relationship: 5, execution: 6 },
    transferable: [{ problemDef: 8, creativity: 5, aesthetic: 4, complexInfo: 8, humanMind: 6, communication: 8, negotiation: 7, sales: 5, resourceIntegration: 7, aiCollaboration: 6, projectDelivery: 8, businessJudgment: 8 }],
    reverseRisk: [
      '高强度多方协调，长期可能透支精力。',
      '创造空间被业务目标约束，纯创造欲难以满足。',
      '高压 KPI 环境，与追求平衡的价值观冲突。'
    ],
    paths: [
      { type: '稳健', income: '12–25k → 20–40k', growth: '中高', risk: '中', learningCost: '中高', resourceNeed: '中', entryDifficulty: '中高', longTermCeiling: '产品负责人', steps: ['入职产品岗', '主导产品线', '积累商业结果', '向负责人发展'] },
      { type: '平衡', income: '15–30k + 顾问', growth: '中高', risk: '中', learningCost: '高', resourceNeed: '中', entryDifficulty: '高', longTermCeiling: '产品顾问', steps: ['深耕主业', '业余顾问', '建立行业资源', '过渡到顾问'] },
      { type: '高风险高回报', income: '股权 + 高薪', growth: '高', risk: '高', learningCost: '高', resourceNeed: '高', entryDifficulty: '高', longTermCeiling: '创业 / VP', steps: ['加入创业', '主导核心产品', '获得股权', '向 VP 或创业发展'] }
    ],
    regretIfChoose: '你可能会因为长期被会议、协调、KPI 占满、失去纯粹创造时间而感到疲惫。',
    regretIfNotChoose: '如果不选择，你可能会错过把"多方需求整合成产品决策"的影响力与成就感。'
  },

  ai_video_artist: {
    trend: {
      currentDemand: '快速增长，AI 视频需求爆发',
      futureTrend: '高速增长，但竞争同步加剧',
      industryGrowth: '短视频 / 广告 / 影视都在用 AI',
      aiImpact: '核心受益者',
      automationRisk: '中：工具迭代快，需持续学习',
      newRolesChance: 'AI 导演、AI 短片创作者',
      salaryChange: '头部溢价明显，底部承压',
      talentCompetition: '高且上升',
      geoConcentration: '一线 + 远程',
      eduChange: '作品集为主，学历权重低',
      skillChange: '从剪辑到 AI 生成 + 镜头语言 + 故事',
      outlook: '上升',
      evidenceConfidence: 'low'
    },
    barriers: { professional: 2, portfolio: 5, experience: 3, cognition: 4, communication: 3, business: 3, resource: 2, relationship: 2, execution: 4 },
    transferable: [{ problemDef: 6, creativity: 8, aesthetic: 8, complexInfo: 5, humanMind: 4, communication: 5, negotiation: 3, sales: 4, resourceIntegration: 4, aiCollaboration: 9, projectDelivery: 6, businessJudgment: 4 }],
    reverseRisk: [
      '收入波动大，缺乏稳定项目时压力明显。',
      'AI 视频工具迭代极快，技术负债持续存在。',
      '需要稳定的故事能力，否则容易沦为"会调工具但讲不出故事"。'
    ],
    paths: [
      { type: '稳健', income: '8–16k + 项目', growth: '中', risk: '中', learningCost: '中', resourceNeed: '低', entryDifficulty: '中', longTermCeiling: 'AI 视频主创', steps: ['入职影视或广告', '积累 AI 视频作品', '建立风格', '向主创发展'] },
      { type: '平衡', income: '10–20k + 自由项目', growth: '中高', risk: '中高', learningCost: '中高', resourceNeed: '中', entryDifficulty: '中', longTermCeiling: '独立 AI 视频创作者', steps: ['主业 + 自由项目', '建立个人账号', '提高客单价', '过渡到独立'] },
      { type: '高风险高回报', income: '波动 + IP', growth: '高', risk: '高', learningCost: '高', resourceNeed: '中', entryDifficulty: '高', longTermCeiling: 'AI 创意工作室 / 个人 IP', steps: ['All in AI 短片', '建立独特风格', '多元变现', '组建团队'] }
    ],
    regretIfChoose: '你可能会因为收入不稳定、长期缺乏商业项目沉淀而感到焦虑。',
    regretIfNotChoose: '如果不选择，你可能会错过 AI 视频这一波最大的创作红利期。'
  },

  architect_spatial: {
    trend: {
      currentDemand: '平稳偏弱，行业承压',
      futureTrend: '分化，AI 与体验设计带来新机会',
      industryGrowth: '传统建筑放缓，空间体验设计增长',
      aiImpact: 'AI 辅助出图与方案，落地仍需人',
      automationRisk: '中：出图被替代，综合判断不可替代',
      newRolesChance: '空间体验设计师、AI 建筑设计师',
      salaryChange: '传统岗平稳，新方向溢价',
      talentCompetition: '中高',
      geoConcentration: '一线 + 重点城市',
      eduChange: '本科建筑 / 环艺为主',
      skillChange: '从画图到 AI + 体验 + 跨学科',
      outlook: '分化',
      evidenceConfidence: 'medium'
    },
    barriers: { professional: 5, portfolio: 4, experience: 5, cognition: 4, communication: 4, business: 3, resource: 3, relationship: 3, execution: 5 },
    transferable: [{ problemDef: 7, creativity: 7, aesthetic: 8, complexInfo: 6, humanMind: 4, communication: 5, negotiation: 4, sales: 3, resourceIntegration: 4, aiCollaboration: 6, projectDelivery: 7, businessJudgment: 4 }],
    reverseRisk: [
      '行业强度高、回报周期长，与高收入或平衡动机冲突。',
      '传统建筑市场承压，新机会需要主动转型。',
      '如果排斥重复技术工作，长期可能感到枯燥。'
    ],
    paths: [
      { type: '稳健', income: '7–14k → 12–20k', growth: '中', risk: '中', learningCost: '高', resourceNeed: '中', entryDifficulty: '中', longTermCeiling: '主创建筑师', steps: ['入职设计院', '积累项目', '考取资格', '向主创发展'] },
      { type: '平衡', income: '8–16k + 跨界', growth: '中', risk: '中', learningCost: '高', resourceNeed: '中', entryDifficulty: '中', longTermCeiling: '空间体验设计师', steps: ['主业 + 跨界体验设计', '学习 AI 工具', '转型空间体验', '建立新方向'] },
      { type: '高风险高回报', income: '波动 + 工作室', growth: '高', risk: '高', learningCost: '高', resourceNeed: '高', entryDifficulty: '高', longTermCeiling: '独立工作室主理人', steps: ['建立个人风格', '接独立项目', '组建小工作室', '向品牌发展'] }
    ],
    regretIfChoose: '你可能会因为行业强度高、回报周期长、创造自由被甲方约束而感到疲惫。',
    regretIfNotChoose: '如果不选择，你可能会错过把"空间想象 + 概念构建"变成可落地作品的机会。'
  },

  data_analyst: {
    trend: {
      currentDemand: '稳定增长',
      futureTrend: '向业务分析倾斜',
      industryGrowth: '数据驱动决策持续',
      aiImpact: 'AI 工具提效，业务理解更重要',
      automationRisk: '中：基础分析被替代，洞察不可替代',
      newRolesChance: 'AI 数据科学家、商业分析负责人',
      salaryChange: '业务分析岗溢价',
      talentCompetition: '中高',
      geoConcentration: '一线互联网城市',
      eduChange: '本科，统计 / 数学 / CS 加分',
      skillChange: '从 SQL 到 AI + 业务 + 沟通',
      outlook: '稳定',
      evidenceConfidence: 'medium'
    },
    barriers: { professional: 5, portfolio: 3, experience: 5, cognition: 5, communication: 5, business: 5, resource: 3, relationship: 3, execution: 5 },
    transferable: [{ problemDef: 7, creativity: 4, aesthetic: 3, complexInfo: 9, humanMind: 4, communication: 6, negotiation: 4, sales: 3, resourceIntegration: 4, aiCollaboration: 7, projectDelivery: 6, businessJudgment: 7 }],
    reverseRisk: [
      '创造欲强的人长期面对数据可能感到枯燥。',
      '需要持续学习工具，技术负债存在。',
      '若排斥重复分析，长期可能失去动力。'
    ],
    paths: [
      { type: '稳健', income: '10–22k → 18–30k', growth: '中', risk: '低', learningCost: '中', resourceNeed: '低', entryDifficulty: '中', longTermCeiling: '数据分析负责人', steps: ['入职数据岗', '积累业务案例', '建立分析框架', '向负责人发展'] },
      { type: '平衡', income: '12–25k + 顾问', growth: '中', risk: '中', learningCost: '中高', resourceNeed: '中', entryDifficulty: '中', longTermCeiling: '商业分析顾问', steps: ['主业深耕', '业余顾问', '建立行业口碑', '过渡到顾问'] },
      { type: '高风险高回报', income: '股权 + 高薪', growth: '高', risk: '高', learningCost: '高', resourceNeed: '高', entryDifficulty: '高', longTermCeiling: '数据科学负责人 / 创业', steps: ['加入创业', '主导数据驱动', '获得股权', '向负责人或创业发展'] }
    ],
    regretIfChoose: '你可能会因为长期与数字打交道、缺乏创造表达而感到不满足。',
    regretIfNotChoose: '如果不选择，你可能会错过把"逻辑 + 数据"转化为商业决策影响力的机会。'
  },

  marketer: {
    trend: {
      currentDemand: '旺盛',
      futureTrend: '增长，向增长与品牌策略倾斜',
      industryGrowth: '品牌 / 增长投入持续',
      aiImpact: 'AI 辅助内容与投放',
      automationRisk: '中：执行被替代，策略不可替代',
      newRolesChance: 'AI 增长策略师、品牌总监',
      salaryChange: '增长岗溢价',
      talentCompetition: '高',
      geoConcentration: '一线 + 重点城市',
      eduChange: '本科为主',
      skillChange: '从执行到 AI + 数据 + 策略',
      outlook: '上升',
      evidenceConfidence: 'medium'
    },
    barriers: { professional: 3, portfolio: 3, experience: 5, cognition: 5, communication: 7, business: 7, resource: 5, relationship: 5, execution: 6 },
    transferable: [{ problemDef: 7, creativity: 6, aesthetic: 5, complexInfo: 7, humanMind: 7, communication: 8, negotiation: 7, sales: 7, resourceIntegration: 7, aiCollaboration: 6, projectDelivery: 7, businessJudgment: 8 }],
    reverseRisk: [
      '节奏快、KPI 压力大，长期可能透支。',
      '创造空间被增长目标约束。',
      '需要强抗压能力，与低压力偏好冲突。'
    ],
    paths: [
      { type: '稳健', income: '8–18k → 15–28k', growth: '中', risk: '低', learningCost: '中', resourceNeed: '低', entryDifficulty: '中', longTermCeiling: '市场 / 品牌负责人', steps: ['入职市场岗', '积累增长案例', '建立策略能力', '向负责人发展'] },
      { type: '平衡', income: '10–22k + 顾问', growth: '中高', risk: '中', learningCost: '中', resourceNeed: '中', entryDifficulty: '中', longTermCeiling: '增长顾问', steps: ['主业深耕', '业余顾问', '建立案例', '过渡到顾问'] },
      { type: '高风险高回报', income: '股权 + 高薪', growth: '高', risk: '高', learningCost: '高', resourceNeed: '高', entryDifficulty: '高', longTermCeiling: 'CMO / 创业', steps: ['加入创业', '主导增长', '获得股权', '向 CMO 或创业发展'] }
    ],
    regretIfChoose: '你可能会因为长期被 KPI 驱动、创造自由受限而感到倦怠。',
    regretIfNotChoose: '如果不选择，你可能会错过把"创意 + 商业 + 影响力"整合成增长结果的机会。'
  },

  indie_creator: {
    trend: {
      currentDemand: '机会多但竞争激烈',
      futureTrend: '两极分化，头部受益',
      industryGrowth: '创作者经济持续扩张',
      aiImpact: 'AI 极大降低个人创作门槛',
      automationRisk: '中：工具替代部分执行，创意不可替代',
      newRolesChance: 'AI 个人 IP、独立创作者',
      salaryChange: '头部高，长尾承压',
      talentCompetition: '极高',
      geoConcentration: '任意 / 远程',
      eduChange: '无硬性要求，作品与受众为王',
      skillChange: '从单一技能到 AI + 个人品牌 + 商业',
      outlook: '分化',
      evidenceConfidence: 'low'
    },
    barriers: { professional: 2, portfolio: 5, experience: 4, cognition: 5, communication: 5, business: 6, resource: 4, relationship: 4, execution: 6 },
    transferable: [{ problemDef: 7, creativity: 9, aesthetic: 8, complexInfo: 6, humanMind: 6, communication: 7, negotiation: 6, sales: 6, resourceIntegration: 6, aiCollaboration: 9, projectDelivery: 7, businessJudgment: 7 }],
    reverseRisk: [
      '收入极度不稳定，可能长期处于经济压力中。',
      '需要极强的自我驱动与执行，否则容易停滞。',
      '缺乏团队支持，所有环节都要自己扛。'
    ],
    paths: [
      { type: '稳健', income: '低 + 兼职', growth: '低', risk: '极高', learningCost: '中', resourceNeed: '低', entryDifficulty: '低', longTermCeiling: '业余创作者', steps: ['业余创作', '积累作品', '探索变现', '保持主业'] },
      { type: '平衡', income: '波动 + 副业', growth: '中', risk: '高', learningCost: '高', resourceNeed: '中', entryDifficulty: '中', longTermCeiling: '半独立创作者', steps: ['主业 + 持续输出', '建立受众', '多元变现', '过渡到半独立'] },
      { type: '高风险高回报', income: '波动 + IP', growth: '高', risk: '极高', learningCost: '高', resourceNeed: '中', entryDifficulty: '高', longTermCeiling: '个人 IP / 小型工作室', steps: ['All in 创作', '建立独特风格', '多元变现', '组建小团队'] }
    ],
    regretIfChoose: '你可能会因为收入长期不稳定、缺乏社会保障而承受巨大压力。',
    regretIfNotChoose: '如果不选择，你可能会一生遗憾没有尝试过"完全按自己的方式创作"。'
  },

  academic_researcher: {
    trend: {
      currentDemand: '稳定',
      futureTrend: 'AI 时代深度研究价值上升',
      industryGrowth: '科研投入持续',
      aiImpact: 'AI 辅助文献与写作',
      automationRisk: '低：深度思考不可替代',
      newRolesChance: 'AI 研究科学家',
      salaryChange: '教职稳定，深科技溢价',
      talentCompetition: '高',
      geoConcentration: '高校所在城市',
      eduChange: '研究生起步，通常需博士',
      skillChange: '从文献到 AI + 跨学科',
      outlook: '稳定',
      evidenceConfidence: 'medium'
    },
    barriers: { professional: 6, portfolio: 3, experience: 6, cognition: 7, communication: 5, business: 2, resource: 4, relationship: 4, execution: 5 },
    transferable: [{ problemDef: 9, creativity: 6, aesthetic: 3, complexInfo: 9, humanMind: 5, communication: 6, negotiation: 3, sales: 2, resourceIntegration: 4, aiCollaboration: 6, projectDelivery: 6, businessJudgment: 4 }],
    reverseRisk: [
      '周期长、回报慢，与高收入动机冲突。',
      '如果创造欲强，纯学术可能无法满足。',
      '学术圈竞争激烈，资源依赖导师与机构。'
    ],
    paths: [
      { type: '稳健', income: '补贴 3–8k → 教职 10–25k', growth: '慢', risk: '中', learningCost: '极高', resourceNeed: '高', entryDifficulty: '高', longTermCeiling: '教授 / 研究员', steps: ['读研读博', '发表论著', '申请教职', '逐步晋升'] },
      { type: '平衡', income: '研究 + 顾问', growth: '中', risk: '中', learningCost: '极高', resourceNeed: '高', entryDifficulty: '高', longTermCeiling: '独立研究顾问', steps: ['学术深耕', '业余顾问', '建立声誉', '过渡到顾问'] },
      { type: '高风险高回报', income: '股权 + 长期', growth: '高', risk: '高', learningCost: '极高', resourceNeed: '高', entryDifficulty: '极高', longTermCeiling: '研究科学家 / 创业', steps: ['博士深造', '前沿研究', '技术转化', '创业或加入深科技'] }
    ],
    regretIfChoose: '你可能会因为研究周期长、看不到即时反馈、与创造表达脱节而感到焦虑。',
    regretIfNotChoose: '如果不选择，你可能会错过把"对问题的深度好奇"转化为专业深度与影响力的路径。'
  },

  accountant: {
    trend: {
      currentDemand: '稳定',
      futureTrend: '基础核算承压，分析岗增长',
      industryGrowth: '平稳',
      aiImpact: '基础核算被 AI 替代，分析岗价值上升',
      automationRisk: '高：基础核算高度可替代',
      newRolesChance: '财务分析、AI 财务',
      salaryChange: '基础岗平稳，分析岗溢价',
      talentCompetition: '中',
      geoConcentration: '各主要城市',
      eduChange: '本科财务 / 会计',
      skillChange: '从核算到 AI + 分析 + 业务',
      outlook: '承压',
      evidenceConfidence: 'high'
    },
    barriers: { professional: 5, portfolio: 2, experience: 5, cognition: 4, communication: 4, business: 5, resource: 3, relationship: 3, execution: 5 },
    transferable: [{ problemDef: 5, creativity: 2, aesthetic: 2, complexInfo: 7, humanMind: 3, communication: 5, negotiation: 4, sales: 3, resourceIntegration: 3, aiCollaboration: 5, projectDelivery: 6, businessJudgment: 6 }],
    reverseRisk: [
      '与高创造欲画像严重冲突，长期可能感到枯燥。',
      '基础核算被 AI 替代风险高，需主动转向分析。',
      '重复流程多，开放性低的人容易倦怠。'
    ],
    paths: [
      { type: '稳健', income: '6–12k → 10–18k', growth: '慢', risk: '低', learningCost: '中', resourceNeed: '低', entryDifficulty: '低', longTermCeiling: '财务负责人', steps: ['入职财务岗', '考取证书', '积累经验', '向分析或负责人发展'] },
      { type: '平衡', income: '8–15k + 顾问', growth: '中', risk: '低', learningCost: '中', resourceNeed: '低', entryDifficulty: '中', longTermCeiling: '财务顾问', steps: ['主业深耕', '业余顾问', '建立客户', '过渡到顾问'] },
      { type: '高风险高回报', income: '合伙人 + 分红', growth: '中', risk: '中', learningCost: '高', resourceNeed: '高', entryDifficulty: '高', longTermCeiling: '事务所合伙人 / CFO', steps: ['积累行业资源', '转型管理', '成为合伙人', '向 CFO 发展'] }
    ],
    regretIfChoose: '你可能会因为长期重复流程、创造空间几乎为零而感到自我消耗。',
    regretIfNotChoose: '如果不选择，你可能会失去一个最稳妥的经济底盘选项——但它本就不是为创造者设计的。'
  }
}
