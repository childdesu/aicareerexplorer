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
  },

  psychological_counselor: {
    trend: {
      currentDemand: '心理健康需求快速增长，高校与企业 EAP 岗位增加',
      futureTrend: '未来 3–5 年持续增长，情绪劳动价值被重新认知',
      industryGrowth: '心理咨询 / 心理健康 / 企业员工关怀',
      aiImpact: 'AI 辅助资料整理与初筛，深度共情与干预不可替代',
      automationRisk: '极低：人际信任建立无法自动化',
      newRolesChance: 'AI 心理测评师、数字心理治疗师',
      salaryChange: '资深咨询师与督导岗溢价明显',
      talentCompetition: '中高：入门培训泛滥但高质量人才稀缺',
      geoConcentration: '一二线城市为主，远程咨询兴起',
      eduChange: '学历门槛提高，研究生+系统培训成为主流',
      skillChange: '从"会聊天"到循证干预+个案概念化+边界管理',
      outlook: '上升',
      evidenceConfidence: 'medium'
    },
    barriers: { professional: 5, portfolio: 3, experience: 5, cognition: 5, communication: 5, business: 2, resource: 3, relationship: 4, execution: 4 },
    transferable: [{ problemDef: 7, creativity: 5, aesthetic: 3, complexInfo: 7, humanMind: 9, communication: 9, negotiation: 5, sales: 3, resourceIntegration: 4, aiCollaboration: 5, projectDelivery: 5, businessJudgment: 4 }],
    reverseRisk: [
      '情绪劳动强度极高，若缺乏自我觉察与督导体系容易共情耗竭。',
      '前 3–5 年收入低、成长慢，需大量自费培训和个人体验。',
      '若追求高收入或快速晋升，心理咨询的回报节奏可能与预期冲突。'
    ],
    paths: [
      { type: '稳健', income: '6–12k → 12–20k', growth: '中', risk: '低', learningCost: '高', resourceNeed: '中', entryDifficulty: '中', longTermCeiling: '资深咨询师 / 督导', steps: ['心理学本科+系统培训', '机构实习+个案积累', '考取资质+持续督导', '向资深或督导发展'] },
      { type: '平衡', income: '8–15k + 独立执业', growth: '中高', risk: '中', learningCost: '高', resourceNeed: '中', entryDifficulty: '中高', longTermCeiling: '独立执业咨询师', steps: ['机构积累经验', '建立个人品牌', '逐步转独立执业', '提高个案单价'] },
      { type: '高风险高回报', income: '波动 + 工作室', growth: '高', risk: '高', learningCost: '极高', resourceNeed: '中高', entryDifficulty: '高', longTermCeiling: '心理机构创始人 / 行业 IP', steps: ['深耕细分领域', '建立专业影响力', '组建团队或平台', '向行业 IP 发展'] }
    ],
    regretIfChoose: '你可能会因为长期承载他人情绪、自我空间被压缩而感到身心俱疲，尤其在缺乏督导支持时。',
    regretIfNotChoose: '如果不选择，你可能会错过深度理解人性、在人与人之间建立真实连接的独特路径。'
  },

  educator: {
    trend: {
      currentDemand: '体制内教师稳定，市场化机构分化',
      futureTrend: 'AI 辅助个性化教学，教师角色向引导者转变',
      industryGrowth: '教育数字化、素质教育、职业培训持续投入',
      aiImpact: 'AI 辅助备课与学情分析，课堂管理与情感连接不可替代',
      automationRisk: '低：教学核心是人际互动，难以被替代',
      newRolesChance: 'AI 教学设计师、在线教育策划师',
      salaryChange: '体制内平稳，市场化机构头部溢价',
      talentCompetition: '中高：名校教师编制竞争激烈',
      geoConcentration: '全国分布，一二线城市市场化岗位集中',
      eduChange: '本科师范为主，学科教学要求提高',
      skillChange: '从讲授到引导+AI工具+课程设计+班级运营',
      outlook: '稳定',
      evidenceConfidence: 'high'
    },
    barriers: { professional: 4, portfolio: 2, experience: 4, cognition: 4, communication: 6, business: 3, resource: 2, relationship: 4, execution: 5 },
    transferable: [{ problemDef: 6, creativity: 6, aesthetic: 5, complexInfo: 6, humanMind: 7, communication: 8, negotiation: 5, sales: 4, resourceIntegration: 5, aiCollaboration: 6, projectDelivery: 7, businessJudgment: 5 }],
    reverseRisk: [
      '体制内晋升通道窄、速度慢，可能长期处于"舒适但停滞"的状态。',
      '市场化机构 KPI 压力大，教学热情可能被续费率和完课率消耗。',
      '如果追求高收入或快速成长，教育行业的回报节奏可能不匹配。'
    ],
    paths: [
      { type: '稳健', income: '5–10k → 8–15k', growth: '慢', risk: '低', learningCost: '中', resourceNeed: '低', entryDifficulty: '中', longTermCeiling: '骨干教师 / 教学管理', steps: ['师范本科+教资', '考取编制或入职机构', '积累教学经验', '向骨干或管理发展'] },
      { type: '平衡', income: '8–15k + 课外/在线', growth: '中', risk: '低', learningCost: '中', resourceNeed: '低', entryDifficulty: '中', longTermCeiling: '资深教师 / 课程负责人', steps: ['主业深耕', '业余在线教学', '打磨课程体系', '向课程负责人发展'] },
      { type: '高风险高回报', income: '波动 + 个人品牌', growth: '高', risk: '高', learningCost: '高', resourceNeed: '中', entryDifficulty: '高', longTermCeiling: '教育创业者 / 教育 IP', steps: ['深耕教学领域', '建立个人风格', '打造教育产品', '向 IP 或创业发展'] }
    ],
    regretIfChoose: '你可能会因为长期面对重复的教学内容、创造空间有限而感到职业倦怠。',
    regretIfNotChoose: '如果不选择，你可能会错过通过影响一代人的思想与成长来获得深度意义感的机会。'
  },

  management_consultant: {
    trend: {
      currentDemand: '企业数字化转型与组织变革需求旺盛',
      futureTrend: '未来 3–5 年稳步增长，AI 改变研究方式但洞察价值上升',
      industryGrowth: '战略 / 管理 / 数字化 / 组织咨询持续扩张',
      aiImpact: 'AI 加速行业研究与数据处理，洞察与交付能力更稀缺',
      automationRisk: '低：客户信任与战略判断不可替代',
      newRolesChance: 'AI 战略咨询顾问、数字化转型专家',
      salaryChange: 'Tier1 顾问公司溢价明显，独立顾问收入弹性大',
      talentCompetition: '极高：顶尖院校MBA与优秀应届生激烈竞争',
      geoConcentration: '集中于北上广深蓉等一线城市',
      eduChange: '研究生学历成为标配，海外背景加分',
      skillChange: '从结构化分析到AI+行业洞察+客户影响力',
      outlook: '上升',
      evidenceConfidence: 'high'
    },
    barriers: { professional: 6, portfolio: 4, experience: 5, cognition: 6, communication: 7, business: 7, resource: 5, relationship: 6, execution: 6 },
    transferable: [{ problemDef: 9, creativity: 5, aesthetic: 4, complexInfo: 9, humanMind: 6, communication: 9, negotiation: 8, sales: 7, resourceIntegration: 8, aiCollaboration: 7, projectDelivery: 9, businessJudgment: 9 }],
    reverseRisk: [
      '工作强度极高、出差频繁，可能严重影响生活质量与健康。',
      '前两年以执行和画PPT为主，若追求创造性工作可能感到落差。',
      '行业资源壁垒高，若无顶尖院校背景或强内推，入行门槛极高。'
    ],
    paths: [
      { type: '稳健', income: '15–30k → 30–60k（3–5 年）', growth: '高', risk: '中', learningCost: '极高', resourceNeed: '高', entryDifficulty: '极高', longTermCeiling: '项目经理 / 高级顾问', steps: ['顶尖院校+实习', '入职Tier1或Tier2', '积累行业专长', '向项目经理发展'] },
      { type: '平衡', income: '20–40k + 独立顾问', growth: '中高', risk: '中', learningCost: '高', resourceNeed: '中高', entryDifficulty: '高', longTermCeiling: '独立顾问 / 行业专家', steps: ['咨询公司深耕', '积累行业资源', '建立个人品牌', '过渡到独立顾问'] },
      { type: '高风险高回报', income: '合伙人分成 / 股权', growth: '高', risk: '高', learningCost: '极高', resourceNeed: '极高', entryDifficulty: '极高', longTermCeiling: '咨询合伙人 / 创业', steps: ['积累顶级项目', '发展客户关系', '成为合伙人或创业', '向行业领袖发展'] }
    ],
    regretIfChoose: '你可能会因为长期高强度工作、家庭与社交被压缩而感到人生失衡，即使收入丰厚。',
    regretIfNotChoose: '如果不选择，你可能会错过在职业早期就接触商业最核心问题、与顶级决策者对话的成长加速器。'
  },

  software_engineer: {
    trend: {
      currentDemand: 'AI 与基础设施岗位需求旺盛，初级岗竞争加剧',
      futureTrend: '未来 3–5 年稳定增长，AI 工程师与系统架构师溢价',
      industryGrowth: '人工智能 / 云计算 / 大数据 / 基础设施持续投入',
      aiImpact: 'AI 辅助编码与调试，系统设计与业务理解更关键',
      automationRisk: '中：基础编码被 AI 替代，架构与决策不可替代',
      newRolesChance: 'AI 应用工程师、LLM 系统工程师',
      salaryChange: 'AI 与基础设施岗溢价，纯 CRUD 开发承压',
      talentCompetition: '高：名校 CS 毕业生与转行程序员竞争激烈',
      geoConcentration: '集中于北上杭深成，远程机会增多',
      eduChange: '本科 CS 为主，自学路径可行但进阶受限',
      skillChange: '从写代码到AI协作+系统设计+业务理解',
      outlook: '稳定',
      evidenceConfidence: 'high'
    },
    barriers: { professional: 5, portfolio: 4, experience: 5, cognition: 6, communication: 4, business: 3, resource: 3, relationship: 3, execution: 7 },
    transferable: [{ problemDef: 8, creativity: 5, aesthetic: 3, complexInfo: 8, humanMind: 3, communication: 5, negotiation: 4, sales: 3, resourceIntegration: 5, aiCollaboration: 8, projectDelivery: 7, businessJudgment: 6 }],
    reverseRisk: [
      '技术迭代极快，需要终身持续学习，若排斥学习新事物会非常痛苦。',
      '长期伏案与屏幕工作，身体健康风险（颈椎、视力、久坐）较高。',
      '若追求大量人际互动或创造性表达，纯工程工作可能无法满足。'
    ],
    paths: [
      { type: '稳健', income: '15–30k → 25–50k', growth: '中高', risk: '中', learningCost: '高', resourceNeed: '中', entryDifficulty: '中', longTermCeiling: '高级工程师 / 技术专家', steps: ['CS 本科或自学', '入职大厂或创业公司', '深耕技术栈', '向技术专家发展'] },
      { type: '平衡', income: '20–40k + 开源/副业', growth: '中高', risk: '中', learningCost: '高', resourceNeed: '中', entryDifficulty: '中高', longTermCeiling: '架构师 / 技术负责人', steps: ['主业深耕', '开源项目贡献', '系统设计能力', '向架构师发展'] },
      { type: '高风险高回报', income: '股权 + 高薪', growth: '高', risk: '高', learningCost: '极高', resourceNeed: '高', entryDifficulty: '高', longTermCeiling: '技术合伙人 / 创业', steps: ['加入早期创业', '主导核心技术', '获得股权', '向 CTO 或创业发展'] }
    ],
    regretIfChoose: '你可能会因为长期面对纯逻辑问题、缺乏人文与创造性表达而感到精神贫瘠。',
    regretIfNotChoose: '如果不选择，你可能会错过这个时代最硬的技能护城河——用代码构建世界的能力。'
  },

  securities_sales: {
    trend: {
      currentDemand: '随市场周期波动，财富管理需求稳定',
      futureTrend: '向投顾与财富管理转型，纯经纪业务承压',
      industryGrowth: '金融开放与财富管理持续扩张',
      aiImpact: 'AI 辅助客户分析与产品匹配，信任关系仍需人维护',
      automationRisk: '中：基础销售被替代，高净值客户关系不可替代',
      newRolesChance: 'AI 投顾、财富管理顾问',
      salaryChange: '头部顾问收入稳定，纯经纪岗承压',
      talentCompetition: '高：持牌+资源+销售能力缺一不可',
      geoConcentration: '集中于金融中心城市',
      eduChange: '本科金融起步，CFP/CFA 加分',
      skillChange: '从推销到客户经营+资产配置+AI工具',
      outlook: '分化',
      evidenceConfidence: 'medium'
    },
    barriers: { professional: 5, portfolio: 3, experience: 4, cognition: 5, communication: 7, business: 6, resource: 7, relationship: 7, execution: 6 },
    transferable: [{ problemDef: 6, creativity: 4, aesthetic: 3, complexInfo: 7, humanMind: 7, communication: 8, negotiation: 8, sales: 9, resourceIntegration: 8, aiCollaboration: 6, projectDelivery: 6, businessJudgment: 8 }],
    reverseRisk: [
      '收入高度依赖市场行情与个人业绩，波动极大、淘汰率高。',
      '需要强抗压能力和社交能量，与内向或低压力偏好严重冲突。',
      '行业合规要求严格，职业行为限制多，自由度较低。'
    ],
    paths: [
      { type: '稳健', income: '8–15k + 提成', growth: '中', risk: '高', learningCost: '中', resourceNeed: '中', entryDifficulty: '中', longTermCeiling: '资深客户经理', steps: ['本科+证券从业', '入职券商', '积累客户资源', '向资深客户经理发展'] },
      { type: '平衡', income: '15–30k + 管理费', growth: '中高', risk: '中高', learningCost: '高', resourceNeed: '中高', entryDifficulty: '高', longTermCeiling: '投资顾问 / 财富管理师', steps: ['深耕专业领域', '考取CFP/CFA', '积累高净值客户', '向投顾发展'] },
      { type: '高风险高回报', income: '百万级+ 管理费分成', growth: '高', risk: '高', learningCost: '极高', resourceNeed: '极高', entryDifficulty: '极高', longTermCeiling: '私募合伙人 / 资管创始人', steps: ['积累顶级客户', '建立投资业绩', '发行产品', '向合伙人或创业发展'] }
    ],
    regretIfChoose: '你可能会因为长期业绩压力、收入随市场剧烈波动而缺乏安全感。',
    regretIfNotChoose: '如果不选择，你可能会错过金融行业中少数能让普通背景获得高收入的机会窗口。'
  },

  finance_manager: {
    trend: {
      currentDemand: '企业 CFO 与财务分析师需求稳定，投资岗周期波动',
      futureTrend: 'AI 改变分析方式，战略财务与风控价值上升',
      industryGrowth: '资产管理 / 企业财务 / 风控合规持续',
      aiImpact: 'AI 加速数据分析与建模，决策与风控仍需人判断',
      automationRisk: '低：AI 辅助分析，最终决策不可替代',
      newRolesChance: 'AI 财务分析师、数字化风控负责人',
      salaryChange: '投资与风控岗溢价，纯核算岗承压',
      talentCompetition: '中高：证书+经验+商业敏感度要求高',
      geoConcentration: '集中于金融与经济中心城市',
      eduChange: '本科金融起步，CFA/CPA 成为进阶标配',
      skillChange: '从记账到AI+数据分析+业务判断+风控',
      outlook: '稳定',
      evidenceConfidence: 'high'
    },
    barriers: { professional: 6, portfolio: 3, experience: 5, cognition: 6, communication: 5, business: 7, resource: 5, relationship: 5, execution: 6 },
    transferable: [{ problemDef: 7, creativity: 3, aesthetic: 3, complexInfo: 9, humanMind: 4, communication: 6, negotiation: 6, sales: 5, resourceIntegration: 6, aiCollaboration: 7, projectDelivery: 6, businessJudgment: 9 }],
    reverseRisk: [
      '需要持续考证（CFA/CPA）和学习，技术迭代与知识更新压力大。',
      '若排斥与数字和报表打交道，长期会感到极度枯燥。',
      '企业政治与利益博弈复杂，需要较强的人际敏感度。'
    ],
    paths: [
      { type: '稳健', income: '15–25k → 25–45k', growth: '中', risk: '低', learningCost: '高', resourceNeed: '中', entryDifficulty: '中', longTermCeiling: '财务总监 / CFO', steps: ['本科金融+考证', '入职企业或机构', '积累跨行业经验', '向财务总监发展'] },
      { type: '平衡', income: '20–40k + 顾问', growth: '中高', risk: '中', learningCost: '高', resourceNeed: '中高', entryDifficulty: '高', longTermCeiling: '投资经理 / 风控负责人', steps: ['深耕专业方向', '积累项目经验', '建立行业口碑', '向投资或风控负责人发展'] },
      { type: '高风险高回报', income: '股权 + 分红', growth: '高', risk: '高', learningCost: '极高', resourceNeed: '极高', entryDifficulty: '极高', longTermCeiling: '基金合伙人 / 投资总监', steps: ['积累顶级业绩', '发展 LP 资源', '发行基金', '向合伙人发展'] }
    ],
    regretIfChoose: '你可能会因为长期以数字和报表为核心、创造空间有限而感到成就感不足。',
    regretIfNotChoose: '如果不选择，你可能会错过在商业世界中以财务视角理解决策底层逻辑的独特路径。'
  },

  sports_professional: {
    trend: {
      currentDemand: '体育培训与运动康复需求增长，职业赛事平稳',
      futureTrend: '未来 3–5 年全民健身与青训持续投入',
      industryGrowth: '体育服务 / 运动康复 / 健身培训扩张',
      aiImpact: 'AI 辅助训练分析与损伤预防，实际教学仍需人',
      automationRisk: '极低：身体训练与团队互动不可替代',
      newRolesChance: 'AI 体能教练、运动数据分析师',
      salaryChange: '头部运动员与教练收入高，基层从业者偏低',
      talentCompetition: '中高：职业运动员选拔竞争激烈',
      geoConcentration: '集中于体育城市与一线城市',
      eduChange: '体育院校本科为主，专项证书重要',
      skillChange: '从专项技能到教学+管理+AI数据分析',
      outlook: '稳定',
      evidenceConfidence: 'medium'
    },
    barriers: { professional: 5, portfolio: 4, experience: 5, cognition: 4, communication: 5, business: 3, resource: 4, relationship: 4, execution: 8 },
    transferable: [{ problemDef: 6, creativity: 5, aesthetic: 4, complexInfo: 5, humanMind: 6, communication: 7, negotiation: 5, sales: 5, resourceIntegration: 5, aiCollaboration: 5, projectDelivery: 8, businessJudgment: 5 }],
    reverseRisk: [
      '职业生命周期短，退役后转型规划不足可能导致中年危机。',
      '训练强度大、受伤风险高，身体健康是最大的不确定性。',
      '如果缺乏热爱，长期的重复训练和竞争压力难以持续。'
    ],
    paths: [
      { type: '稳健', income: '6–15k → 12–25k', growth: '中', risk: '中', learningCost: '中', resourceNeed: '中', entryDifficulty: '中', longTermCeiling: '资深教练 / 体育教师', steps: ['体育本科或专项训练', '考取教练资格', '积累教学经验', '向资深教练发展'] },
      { type: '平衡', income: '10–20k + 自营', growth: '中高', risk: '中高', learningCost: '中', resourceNeed: '中高', entryDifficulty: '中', longTermCeiling: '培训机构合伙人 / 主教练', steps: ['深耕教学', '积累客户资源', '建立培训体系', '向合伙人发展'] },
      { type: '高风险高回报', income: '波动 + 赛事收入', growth: '高', risk: '高', learningCost: '高', resourceNeed: '高', entryDifficulty: '高', longTermCeiling: '职业运动员 / 赛事IP', steps: ['专项刻苦训练', '参加专业选拔', '积累比赛成绩', '向职业或IP发展'] }
    ],
    regretIfChoose: '你可能会因为职业生命周期短、退役后转型压力大而感到焦虑。',
    regretIfNotChoose: '如果不选择，你可能会错过将身体潜能发挥到极致、在竞技中获得独特成就感的机会。'
  },

  tourism_professional: {
    trend: {
      currentDemand: '后疫情时代旅游需求复苏，定制游与文旅融合增长',
      futureTrend: '未来 3–5 年智慧旅游与文化体验持续升级',
      industryGrowth: '文旅 / 酒店 / 会展 / 目的地营销',
      aiImpact: 'AI 辅助行程规划与客户匹配，体验与服务仍需人',
      automationRisk: '中：标准行程被替代，定制与体验不可替代',
      newRolesChance: 'AI 旅行策划师、文旅体验设计师',
      salaryChange: '基础岗平稳，定制与高端游溢价',
      talentCompetition: '中：门槛不高但差异化竞争激烈',
      geoConcentration: '旅游城市与远程结合',
      eduChange: '本科旅游管理起步，外语与文化背景加分',
      skillChange: '从线路销售到体验策划+跨文化+AI工具',
      outlook: '上升',
      evidenceConfidence: 'medium'
    },
    barriers: { professional: 4, portfolio: 3, experience: 4, cognition: 4, communication: 6, business: 5, resource: 4, relationship: 5, execution: 6 },
    transferable: [{ problemDef: 6, creativity: 6, aesthetic: 6, complexInfo: 6, humanMind: 6, communication: 7, negotiation: 6, sales: 7, resourceIntegration: 7, aiCollaboration: 5, projectDelivery: 7, businessJudgment: 6 }],
    reverseRisk: [
      '节假日无休、工作时间不规律，与追求生活平衡的偏好冲突。',
      '行业受经济周期和政策影响大，稳定性较差。',
      '基础岗位收入偏低，若追求高收入需要向管理或创业发展。'
    ],
    paths: [
      { type: '稳健', income: '5–12k → 10–20k', growth: '中', risk: '低', learningCost: '中', resourceNeed: '低', entryDifficulty: '低', longTermCeiling: '旅行社经理 / 酒店总监', steps: ['旅游本科+实习', '入职旅行社或酒店', '积累运营经验', '向经理或总监发展'] },
      { type: '平衡', income: '8–15k + 定制游', growth: '中高', risk: '中', learningCost: '中', resourceNeed: '中', entryDifficulty: '中', longTermCeiling: '定制游主理人 / 文旅策划', steps: ['主业深耕', '开设定制游业务', '积累目的地资源', '向主理人发展'] },
      { type: '高风险高回报', income: '波动 + 门店/品牌', growth: '高', risk: '高', learningCost: '高', resourceNeed: '高', entryDifficulty: '高', longTermCeiling: '文旅品牌创始人', steps: ['深耕目的地资源', '建立独特体验产品', '开设门店或品牌', '向连锁发展'] }
    ],
    regretIfChoose: '你可能会因为工作时间不规律、节假日无法与家人团聚而感到遗憾。',
    regretIfNotChoose: '如果不选择，你可能会错过在旅途中发现世界、与人分享美好体验的独特乐趣。'
  },

  pet_professional: {
    trend: {
      currentDemand: '宠物消费市场年增长超 10%，宠物医疗与美容需求旺盛',
      futureTrend: '未来 3–5 年持续增长，宠物老龄化带动医疗需求',
      industryGrowth: '宠物医疗 / 美容 / 用品 / 寄养持续扩张',
      aiImpact: 'AI 辅助健康监测与客户管理，照护与诊断仍需人',
      automationRisk: '低：动物护理难以被自动化替代',
      newRolesChance: 'AI 宠物健康管理师、宠物营养师',
      salaryChange: '宠物医生与资深美容师溢价，门店运营岗平稳',
      talentCompetition: '中：宠物医生缺口大，美容师门槛低竞争激烈',
      geoConcentration: '集中于一二线城市',
      eduChange: '动物医学本科成为宠物医生标配',
      skillChange: '从照护到专业技能+客户沟通+AI管理',
      outlook: '上升',
      evidenceConfidence: 'high'
    },
    barriers: { professional: 4, portfolio: 2, experience: 4, cognition: 4, communication: 5, business: 4, resource: 3, relationship: 4, execution: 7 },
    transferable: [{ problemDef: 6, creativity: 5, aesthetic: 5, complexInfo: 5, humanMind: 6, communication: 6, negotiation: 5, sales: 6, resourceIntegration: 5, aiCollaboration: 5, projectDelivery: 6, businessJudgment: 6 }],
    reverseRisk: [
      '宠物行业薪资普遍偏低，若追求高收入需要自营或进入高端细分领域。',
      '需要亲力亲为、脏累活多，若排斥体力劳动会非常痛苦。',
      '自营门店失败率较高，位置、客流、供应链都是挑战。'
    ],
    paths: [
      { type: '稳健', income: '5–10k → 10–18k', growth: '中', risk: '低', learningCost: '中', resourceNeed: '低', entryDifficulty: '低', longTermCeiling: '店长 / 资深美容师', steps: ['入职宠物门店', '考取美容/护理证书', '积累客户口碑', '向店长发展'] },
      { type: '平衡', income: '8–15k + 上门服务', growth: '中高', risk: '中', learningCost: '中高', resourceNeed: '中', entryDifficulty: '中', longTermCeiling: '宠物医生 / 门店合伙人', steps: ['深耕专业技能', '晋升或合伙', '积累行业资源', '向合伙人发展'] },
      { type: '高风险高回报', income: '波动 + 自营品牌', growth: '高', risk: '高', learningCost: '高', resourceNeed: '高', entryDifficulty: '高', longTermCeiling: '连锁品牌创始人', steps: ['积累行业经验', '开设首家门店', '验证盈利模型', '向连锁发展'] }
    ],
    regretIfChoose: '你可能会因为长期与动物打交道、人际互动相对有限而感到孤独。',
    regretIfNotChoose: '如果不选择，你可能会错过一个因热爱而新兴、充满温度与商业潜力的行业。'
  },

  lawyer: {
    trend: {
      currentDemand: '企业合规与诉讼需求稳定，涉外与知识产权方向增长',
      futureTrend: 'AI 改变文书与检索方式，出庭与策略价值上升',
      industryGrowth: '法律服务 / 合规 / 知识产权 / 涉外',
      aiImpact: 'AI 加速法律检索与文书起草，出庭与策略仍需人',
      automationRisk: '低：法律推理与客户信任不可替代',
      newRolesChance: 'AI 法务科技顾问、合规数据分析师',
      salaryChange: '合伙人收入高，初级律师承压明显',
      talentCompetition: '极高：法考通过率低，红圈所竞争激烈',
      geoConcentration: '集中于北上广深蓉等一线城市',
      eduChange: '法学本科起步，名校硕士加分',
      skillChange: '从法条引用到AI检索+策略思维+客户影响力',
      outlook: '稳定',
      evidenceConfidence: 'high'
    },
    barriers: { professional: 6, portfolio: 4, experience: 5, cognition: 7, communication: 7, business: 5, resource: 5, relationship: 6, execution: 7 },
    transferable: [{ problemDef: 9, creativity: 5, aesthetic: 3, complexInfo: 9, humanMind: 7, communication: 8, negotiation: 9, sales: 6, resourceIntegration: 5, aiCollaboration: 7, projectDelivery: 7, businessJudgment: 8 }],
    reverseRisk: [
      '前 3–5 年收入极低、成长慢，案源与晋升高度依赖个人能力和资源。',
      '行业工作强度大、加班频繁，可能牺牲生活质量。',
      '需要极强的抗压和思辨能力，若性格偏温和可能处于劣势。'
    ],
    paths: [
      { type: '稳健', income: '8–15k → 20–40k', growth: '中', risk: '中', learningCost: '极高', resourceNeed: '中高', entryDifficulty: '高', longTermCeiling: '资深律师 / 合伙人', steps: ['法学本科+法考', '入职律所', '深耕业务领域', '向合伙人发展'] },
      { type: '平衡', income: '15–30k + 法务', growth: '中高', risk: '中', learningCost: '高', resourceNeed: '中高', entryDifficulty: '高', longTermCeiling: '企业法务总监 / 独立律师', steps: ['律所积累经验', '转企业法务或独立', '建立行业口碑', '向法务总监发展'] },
      { type: '高风险高回报', income: '合伙人收入 / 股权', growth: '高', risk: '高', learningCost: '极高', resourceNeed: '极高', entryDifficulty: '极高', longTermCeiling: '律所合伙人 / 法律科技创业', steps: ['积累顶级案源', '发展客户关系', '成为合伙人或创业', '向行业领袖发展'] }
    ],
    regretIfChoose: '你可能会因为长期面对人性的阴暗面、工作强度大而感到身心俱疲。',
    regretIfNotChoose: '如果不选择，你可能会错过用逻辑和辩才保护他人利益、实现社会公正的独特路径。'
  },

  medical_doctor: {
    trend: {
      currentDemand: '医疗资源紧张，基层与专科医生需求旺盛',
      futureTrend: 'AI 辅助诊断与影像分析，医患沟通与决策仍需人',
      industryGrowth: '医疗服务 / 生物医药 / 健康管理',
      aiImpact: 'AI 辅助诊断与影像分析，最终决策与沟通不可替代',
      automationRisk: '极低：医疗决策与人际信任无法自动化',
      newRolesChance: 'AI 临床决策支持专家、精准医疗顾问',
      salaryChange: '资深医生与专科溢价，规培生收入极低',
      talentCompetition: '极高：医学院录取难，规培通过率低',
      geoConcentration: '集中于三甲医院所在城市',
      eduChange: '5+3 年制规培成为标配，专培进一步延长周期',
      skillChange: '从诊断到AI辅助+医患沟通+团队管理',
      outlook: '稳定',
      evidenceConfidence: 'high'
    },
    barriers: { professional: 6, portfolio: 2, experience: 6, cognition: 7, communication: 7, business: 3, resource: 4, relationship: 5, execution: 8 },
    transferable: [{ problemDef: 9, creativity: 4, aesthetic: 3, complexInfo: 9, humanMind: 7, communication: 8, negotiation: 6, sales: 3, resourceIntegration: 5, aiCollaboration: 7, projectDelivery: 8, businessJudgment: 6 }],
    reverseRisk: [
      '培养周期长达 8–11 年，规培期间收入极低，机会成本巨大。',
      '工作强度极高、医患关系复杂，精神压力与职业风险并存。',
      '若追求快速回报或工作生活平衡，医疗行业的回报节奏严重不匹配。'
    ],
    paths: [
      { type: '稳健', income: '规培 3–8k → 执业 10–30k', growth: '慢', risk: '低', learningCost: '极高', resourceNeed: '高', entryDifficulty: '极高', longTermCeiling: '专科医生 / 科室主任', steps: ['临床医学本硕博', '规培+专培', '深耕专科领域', '向科室主任发展'] },
      { type: '平衡', income: '15–40k + 多点执业', growth: '中高', risk: '中', learningCost: '极高', resourceNeed: '中高', entryDifficulty: '高', longTermCeiling: '资深专科医生 / 医生集团', steps: ['公立医院积累', '多点执业或加入集团', '建立患者口碑', '向医生集团发展'] },
      { type: '高风险高回报', income: '股权 + 医疗创业', growth: '高', risk: '高', learningCost: '极高', resourceNeed: '极高', entryDifficulty: '极高', longTermCeiling: '医院管理者 / 医疗创业者', steps: ['积累顶级临床资源', '管理岗位或创业', '建立医疗品牌', '向行业领袖发展'] }
    ],
    regretIfChoose: '你可能会因为培养周期过长、工作强度过大而牺牲生活质量与个人时间。',
    regretIfNotChoose: '如果不选择，你可能会错过这个社会中最受尊敬、最具刚需性的职业之一。'
  },

  hr_professional: {
    trend: {
      currentDemand: '组织发展与人才招聘需求稳定，AI 改变招聘方式',
      futureTrend: 'AI 辅助招聘筛选与数据分析，组织判断与文化建设不可替代',
      industryGrowth: '人力资源 / 组织发展 / 人才咨询',
      aiImpact: 'AI 辅助招聘与分析，组织能力与情商仍是核心',
      automationRisk: '中：筛选被替代，组织判断不可替代',
      newRolesChance: 'AI 招聘分析师、组织效能顾问',
      salaryChange: 'HRBP 与 OD 岗溢价，纯行政岗承压',
      talentCompetition: '中高：入门门槛不高但进阶需要复合能力',
      geoConcentration: '集中于一二线城市',
      eduChange: '本科 HR / 心理起步，MBA 加分',
      skillChange: '从行政到业务伙伴+AI工具+组织洞察',
      outlook: '稳定',
      evidenceConfidence: 'medium'
    },
    barriers: { professional: 4, portfolio: 2, experience: 5, cognition: 4, communication: 6, business: 5, resource: 4, relationship: 5, execution: 6 },
    transferable: [{ problemDef: 6, creativity: 4, aesthetic: 3, complexInfo: 6, humanMind: 8, communication: 8, negotiation: 7, sales: 5, resourceIntegration: 7, aiCollaboration: 6, projectDelivery: 7, businessJudgment: 6 }],
    reverseRisk: [
      '容易陷入行政事务和琐碎协调，若追求战略性工作可能感到沮丧。',
      '需要极强的人际敏感度和情绪管理，否则容易被负能量消耗。',
      '纯 HR 岗在很多公司话语权有限，若追求决策权可能需要转业务。'
    ],
    paths: [
      { type: '稳健', income: '8–15k → 15–25k', growth: '中', risk: '低', learningCost: '中', resourceNeed: '低', entryDifficulty: '中', longTermCeiling: 'HRBP / 人力总监', steps: ['本科 HR/心理+实习', '入职企业 HR 岗', '深耕 HRBP 方向', '向人力总监发展'] },
      { type: '平衡', income: '10–20k + 顾问', growth: '中高', risk: '中', learningCost: '中高', resourceNeed: '中', entryDifficulty: '中高', longTermCeiling: '组织发展顾问', steps: ['主业深耕', '业余做 HR 顾问', '建立行业口碑', '过渡到独立顾问'] },
      { type: '高风险高回报', income: '波动 + 股权', growth: '高', risk: '高', learningCost: '高', resourceNeed: '高', entryDifficulty: '高', longTermCeiling: 'HR 科技创业者 / CHRO', steps: ['加入创业公司', '主导组织建设', '获得股权', '向 CHRO 或创业发展'] }
    ],
    regretIfChoose: '你可能会因为长期做"支持性"工作、缺乏业务决策权而感到成就感不足。',
    regretIfNotChoose: '如果不选择，你可能会错过通过组织设计与人才培养来放大商业影响力的幕后路径。'
  },

  social_worker: {
    trend: {
      currentDemand: '乡村振兴与社区治理带动社工需求，NGO 岗位增加',
      futureTrend: '未来 3–5 年公益与社会企业持续发展',
      industryGrowth: '社会工作 / NGO / 社会企业 / 公共服务',
      aiImpact: 'AI 辅助项目管理与数据可视化，一线服务仍需人',
      automationRisk: '极低：人际连接与社会倡导不可替代',
      newRolesChance: 'AI 公益项目经理、社会影响评估师',
      salaryChange: '体制内社工稳定，NGO 薪资偏低',
      talentCompetition: '中：情怀驱动，专业人才稀缺',
      geoConcentration: '广泛分布，集中于公益活跃城市',
      eduChange: '本科社工起步，MSW 加分',
      skillChange: '从服务到项目管理+资源筹款+AI工具',
      outlook: '上升',
      evidenceConfidence: 'medium'
    },
    barriers: { professional: 4, portfolio: 3, experience: 4, cognition: 5, communication: 7, business: 3, resource: 5, relationship: 5, execution: 7 },
    transferable: [{ problemDef: 7, creativity: 7, aesthetic: 5, complexInfo: 6, humanMind: 8, communication: 8, negotiation: 6, sales: 4, resourceIntegration: 8, aiCollaboration: 5, projectDelivery: 7, businessJudgment: 5 }],
    reverseRisk: [
      '收入普遍偏低，需要长期情怀驱动，若追求经济回报会非常痛苦。',
      '一线服务情绪消耗大，若缺乏自我滋养能力容易倦怠。',
      '资源有限、推进缓慢，若追求快速成果可能感到挫败。'
    ],
    paths: [
      { type: '稳健', income: '4–8k → 8–15k', growth: '慢', risk: '低', learningCost: '中', resourceNeed: '低', entryDifficulty: '低', longTermCeiling: '资深社工 / 项目主管', steps: ['社工本科+实习', '入职 NGO 或社区', '深耕服务领域', '向项目主管发展'] },
      { type: '平衡', income: '6–12k + 社会企业', growth: '中', risk: '中', learningCost: '中高', resourceNeed: '中', entryDifficulty: '中', longTermCeiling: '社会企业经理 / 政策倡导', steps: ['一线社工经验', '转型社会企业', '积累政策影响力', '向倡导方向发展'] },
      { type: '高风险高回报', income: '波动 + 社会企业股权', growth: '高', risk: '高', learningCost: '高', resourceNeed: '高', entryDifficulty: '高', longTermCeiling: '社会企业家 / NGO 创始人', steps: ['深耕社会问题', '建立创新解决方案', '组建团队', '向社会企业家发展'] }
    ],
    regretIfChoose: '你可能会因为长期面对社会阴暗面、资源有限而改变世界的无力感所困扰。',
    regretIfNotChoose: '如果不选择，你可能会错过用职业行动践行价值观、让社会变得更好的独特路径。'
  },

  industrial_engineer: {
    trend: {
      currentDemand: '制造业升级与智能制造带动工业工程需求',
      futureTrend: '未来 3–5 年工业 4.0 与智能化持续投入',
      industryGrowth: '智能制造 / 工业工程 / 自动化',
      aiImpact: 'AI 辅助设计与仿真，系统集成与现场问题仍需人',
      automationRisk: '低：系统思维与现场判断不可替代',
      newRolesChance: 'AI 工业工程师、智能制造系统架构师',
      salaryChange: '智能制造与自动化岗溢价，传统制造岗平稳',
      talentCompetition: '中：工科背景学生稳定供给',
      geoConcentration: '集中于制造业集中城市',
      eduChange: '本科工科起步，硕士在研发岗加分',
      skillChange: '从画图到AI+系统设计+现场解决问题',
      outlook: '稳定',
      evidenceConfidence: 'high'
    },
    barriers: { professional: 5, portfolio: 3, experience: 5, cognition: 6, communication: 4, business: 4, resource: 3, relationship: 3, execution: 7 },
    transferable: [{ problemDef: 8, creativity: 5, aesthetic: 4, complexInfo: 8, humanMind: 4, communication: 5, negotiation: 5, sales: 4, resourceIntegration: 6, aiCollaboration: 8, projectDelivery: 8, businessJudgment: 6 }],
    reverseRisk: [
      '部分岗位工作环境较辛苦（车间、工地），需要体力与耐力。',
      '行业周期波动受宏观经济影响大，稳定性不如互联网。',
      '若追求创造性工作或人际互动，工程工作可能显得枯燥。'
    ],
    paths: [
      { type: '稳健', income: '8–18k → 15–28k', growth: '中', risk: '低', learningCost: '高', resourceNeed: '中', entryDifficulty: '中', longTermCeiling: '技术经理 / 工程总监', steps: ['工科本科+实习', '入职制造或工程公司', '深耕技术方向', '向技术经理发展'] },
      { type: '平衡', income: '12–25k + 设计/顾问', growth: '中高', risk: '中', learningCost: '高', resourceNeed: '中', entryDifficulty: '中高', longTermCeiling: '智能制造顾问 / 项目经理', steps: ['主业深耕', '智能化转型经验', '积累行业口碑', '向顾问或项目经理发展'] },
      { type: '高风险高回报', income: '股权 + 创业', growth: '高', risk: '高', learningCost: '极高', resourceNeed: '高', entryDifficulty: '高', longTermCeiling: '智能制造创业者 / 技术合伙人', steps: ['积累核心技术', '加入创业或自主创业', '突破技术瓶颈', '向行业领袖发展'] }
    ],
    regretIfChoose: '你可能会因为长期面对机械与图纸、创造表达空间有限而感到满足感不足。',
    regretIfNotChoose: '如果不选择，你可能会错过在实体经济中通过工程创造实实在在产品的成就感。'
  },

  chef_restaurant: {
    trend: {
      currentDemand: '餐饮消费升级，品质餐饮与预包装食品需求增长',
      futureTrend: '未来 3–5 年餐饮工业化与品牌化持续',
      industryGrowth: '餐饮 / 食品 / 酒店餐饮 / 预制菜',
      aiImpact: 'AI 辅助菜单设计与成本管理，烹饪技艺与门店运营不可替代',
      automationRisk: '低：烹饪技艺与服务难以自动化',
      newRolesChance: 'AI 菜单设计师、餐饮数据分析师',
      salaryChange: '主厨与管理岗溢价，普通厨师偏低',
      talentCompetition: '中：门槛低但差异化竞争激烈',
      geoConcentration: '广泛分布，一线城市薪资溢价',
      eduChange: '无硬性要求，烹饪学校与学徒路径并行',
      skillChange: '从厨艺到管理+AI成本控制+品牌意识',
      outlook: '稳定',
      evidenceConfidence: 'medium'
    },
    barriers: { professional: 4, portfolio: 3, experience: 5, cognition: 4, communication: 5, business: 5, resource: 4, relationship: 4, execution: 8 },
    transferable: [{ problemDef: 6, creativity: 7, aesthetic: 6, complexInfo: 5, humanMind: 5, communication: 6, negotiation: 5, sales: 5, resourceIntegration: 6, aiCollaboration: 5, projectDelivery: 8, businessJudgment: 6 }],
    reverseRisk: [
      '工作强度极大、时间不规律（早午餐、晚餐、夜宵），节假日无休。',
      '餐饮行业利润薄、淘汰率高，自营成功率不足 30%。',
      '长期厨房工作环境（高温、油烟、站立）对身体影响大。'
    ],
    paths: [
      { type: '稳健', income: '5–12k → 10–20k', growth: '中', risk: '低', learningCost: '中', resourceNeed: '低', entryDifficulty: '低', longTermCeiling: '主厨 / 餐厅经理', steps: ['烹饪学校或学徒', '入职餐厅', '积累厨艺经验', '向主厨或经理发展'] },
      { type: '平衡', income: '8–15k + 副业/咨询', growth: '中高', risk: '中', learningCost: '中高', resourceNeed: '中', entryDifficulty: '中', longTermCeiling: '餐饮顾问 / 主理人', steps: ['主业深耕', '业余美食咨询', '建立行业口碑', '向顾问或主理人发展'] },
      { type: '高风险高回报', income: '波动 + 自营品牌', growth: '高', risk: '高', learningCost: '高', resourceNeed: '高', entryDifficulty: '高', longTermCeiling: '餐饮品牌创始人 / 连锁老板', steps: ['积累行业资源', '开设首家门店', '验证盈利模型', '向连锁品牌发展'] }
    ],
    regretIfChoose: '你可能会因为工作时间不规律、身体消耗大而难以长期坚持。',
    regretIfNotChoose: '如果不选择，你可能会错过通过美食创造幸福感、将文化与手艺传递给他人的机会。'
  },

  photographer: {
    trend: {
      currentDemand: '商业摄影与个人影像需求稳定，AI 修图提效',
      futureTrend: '未来 3–5 年内容电商带动摄影需求',
      industryGrowth: '商业摄影 / 人像 / 婚礼 / 内容电商',
      aiImpact: 'AI 辅助修图与创意生成，个人风格与现场把控仍稀缺',
      automationRisk: '中：基础修图被替代，创意与风格不可替代',
      newRolesChance: 'AI 创意摄影师、内容电商视觉总监',
      salaryChange: '头部摄影师收入高，底层自由职业者承压',
      talentCompetition: '高：器材门槛降低导致竞争激烈',
      geoConcentration: '集中于一线与电商产业带',
      eduChange: '科班与自学并行，作品集为王',
      skillChange: '从拍摄到AI修图+创意+商业运营',
      outlook: '分化',
      evidenceConfidence: 'medium'
    },
    barriers: { professional: 3, portfolio: 5, experience: 5, cognition: 4, communication: 5, business: 5, resource: 3, relationship: 4, execution: 7 },
    transferable: [{ problemDef: 6, creativity: 9, aesthetic: 9, complexInfo: 5, humanMind: 6, communication: 6, negotiation: 5, sales: 6, resourceIntegration: 5, aiCollaboration: 7, projectDelivery: 7, businessJudgment: 6 }],
    reverseRisk: [
      '收入不稳定，自由职业者社保与保障需要自行解决。',
      '器材投入大、技术迭代快，持续学习与更新成本高。',
      '如果只追求艺术表达，商业摄影的甲方需求可能与创作自由冲突。'
    ],
    paths: [
      { type: '稳健', income: '6–15k → 12–25k', growth: '中', risk: '低', learningCost: '中', resourceNeed: '中', entryDifficulty: '中', longTermCeiling: '资深摄影师 / 摄影总监', steps: ['科班或自学+作品集', '入职摄影公司或影楼', '积累商业项目', '向总监发展'] },
      { type: '平衡', income: '10–20k + 独立接单', growth: '中高', risk: '中', learningCost: '中', resourceNeed: '中', entryDifficulty: '中高', longTermCeiling: '独立摄影师 / 工作室', steps: ['主业+自由项目', '建立个人品牌', '提高客单价', '过渡到独立'] },
      { type: '高风险高回报', income: '波动 + IP 收入', growth: '高', risk: '高', learningCost: '高', resourceNeed: '中高', entryDifficulty: '高', longTermCeiling: '摄影艺术家 / 创意工作室', steps: ['形成独特风格', '参加展览或比赛', '积累艺术收藏', '向艺术家发展'] }
    ],
    regretIfChoose: '你可能会因为收入不稳定、客户需求与创作自由冲突而感到焦虑。',
    regretIfNotChoose: '如果不选择，你可能会错过用镜头记录世界、将瞬间变成永恒的独特满足感。'
  },

  translator: {
    trend: {
      currentDemand: '跨境电商与出海带动翻译需求，本地化岗位增长',
      futureTrend: 'AI 辅助初译，本地化与文化适配价值上升',
      industryGrowth: '翻译 / 本地化 / 跨境 / 多语言内容',
      aiImpact: 'AI 辅助初译与术语管理，文化把关与高难度翻译仍需人',
      automationRisk: '中：基础翻译被替代，文学与专业翻译不可替代',
      newRolesChance: 'AI 译审、本地化项目经理',
      salaryChange: '资深译审与本地化经理溢价，基础翻译承压',
      talentCompetition: '中高：语言专业供给充足，高端翻译稀缺',
      geoConcentration: '集中于一线城市与远程',
      eduChange: '本科语言起步，翻译硕士加分',
      skillChange: '从翻译到本地化+AI工具+行业专精',
      outlook: '稳定',
      evidenceConfidence: 'medium'
    },
    barriers: { professional: 4, portfolio: 3, experience: 4, cognition: 5, communication: 6, business: 4, resource: 3, relationship: 3, execution: 6 },
    transferable: [{ problemDef: 6, creativity: 6, aesthetic: 5, complexInfo: 7, humanMind: 5, communication: 7, negotiation: 5, sales: 4, resourceIntegration: 5, aiCollaboration: 7, projectDelivery: 7, businessJudgment: 5 }],
    reverseRisk: [
      '基础翻译收入低、竞争激烈，若不深耕专业领域难以提高单价。',
      '长期伏案与文字工作，可能影响身体健康。',
      '如果追求创造性表达，翻译的"戴着镣铐跳舞"可能不够自由。'
    ],
    paths: [
      { type: '稳健', income: '6–12k → 10–20k', growth: '中', risk: '低', learningCost: '中', resourceNeed: '低', entryDifficulty: '低', longTermCeiling: '资深译审 / 本地化经理', steps: ['语言本科+实习', '入职翻译公司或企业', '深耕专业领域', '向译审或经理发展'] },
      { type: '平衡', income: '8–15k + 自由译员', growth: '中高', risk: '中', learningCost: '中', resourceNeed: '中', entryDifficulty: '中高', longTermCeiling: '自由译审 / 本地化顾问', steps: ['主业深耕', '业余接翻译项目', '建立专业口碑', '过渡到独立'] },
      { type: '高风险高回报', income: '波动 + 本地化创业', growth: '高', risk: '高', learningCost: '高', resourceNeed: '高', entryDifficulty: '高', longTermCeiling: '本地化公司创始人', steps: ['积累行业资源', '组建翻译团队', '服务跨境客户', '向创业者发展'] }
    ],
    regretIfChoose: '你可能会因为长期做"传声筒"、缺乏原创表达而感到不满足。',
    regretIfNotChoose: '如果不选择，你可能会错过在不同语言与文化之间架起桥梁的独特乐趣。'
  },

  game_designer: {
    trend: {
      currentDemand: 'AI 游戏与独立游戏带动新需求，传统游戏岗稳定',
      futureTrend: '未来 3–5 年游戏品类持续扩展，AI 改变开发流程',
      industryGrowth: '游戏 / 互动娱乐 / XR / 电竞',
      aiImpact: 'AI 辅助内容生成与数值调试，核心玩法设计不可替代',
      automationRisk: '低：游戏设计与玩家体验判断不可替代',
      newRolesChance: 'AI 游戏设计师、XR 内容策划',
      salaryChange: '主策划与制作人溢价，初级策划承压',
      talentCompetition: '高：热门赛道竞争激烈',
      geoConcentration: '集中于深广沪京成杭',
      eduChange: '本科，游戏 / 计算机 / 设计相关',
      skillChange: '从数值到系统设计+AI工具+玩家心理',
      outlook: '上升',
      evidenceConfidence: 'medium'
    },
    barriers: { professional: 4, portfolio: 5, experience: 4, cognition: 5, communication: 5, business: 5, resource: 4, relationship: 4, execution: 6 },
    transferable: [{ problemDef: 7, creativity: 9, aesthetic: 7, complexInfo: 7, humanMind: 7, communication: 6, negotiation: 6, sales: 5, resourceIntegration: 5, aiCollaboration: 8, projectDelivery: 7, businessJudgment: 7 }],
    reverseRisk: [
      '行业加班文化普遍、项目周期长，可能严重影响生活质量。',
      '游戏项目成败受市场与运气影响大，长期职业规划不确定性高。',
      '如果不热爱游戏本身，很难在重复测试与迭代中保持热情。'
    ],
    paths: [
      { type: '稳健', income: '12–25k → 20–40k', growth: '中高', risk: '中', learningCost: '高', resourceNeed: '中', entryDifficulty: '中高', longTermCeiling: '主策划 / 资深设计师', steps: ['本科+游戏Demo', '入职游戏公司', '积累项目经验', '向主策划发展'] },
      { type: '平衡', income: '15–30k + 独立游戏', growth: '中高', risk: '中高', learningCost: '高', resourceNeed: '中', entryDifficulty: '高', longTermCeiling: '独立游戏开发者', steps: ['主业深耕', '业余开发独立游戏', '发行积累受众', '过渡到独立'] },
      { type: '高风险高回报', income: '波动 + 股权/IP', growth: '高', risk: '高', learningCost: '极高', resourceNeed: '高', entryDifficulty: '极高', longTermCeiling: '游戏制作人 / 工作室创始人', steps: ['积累爆款经验', '组建核心团队', '打造成功产品', '向制作人或工作室发展'] }
    ],
    regretIfChoose: '你可能会因为长期高强度加班、项目成败压力大而感到身心透支。',
    regretIfNotChoose: '如果不选择，你可能会错过将想象力转化为千万人娱乐体验的独特创造力出口。'
  },

  urban_planner: {
    trend: {
      currentDemand: '城市更新与乡村振兴带动规划需求，行业周期波动',
      futureTrend: '未来 3–5 年存量规划与城市运营成为重点',
      industryGrowth: '城乡规划 / 城市设计 / 城市研究',
      aiImpact: 'AI 辅助数据分析与方案模拟，城市洞察与利益协调仍需人',
      automationRisk: '极低：城市规划涉及多方利益协调，不可替代',
      newRolesChance: 'AI 城市分析师、城市运营顾问',
      salaryChange: '注册规划师与资深专家溢价',
      talentCompetition: '中高：规划院校招生稳定，设计院竞争激烈',
      geoConcentration: '集中于规划院与政府所在城市',
      eduChange: '本科规划起步，硕士在设计院加分',
      skillChange: '从画图到AI分析+利益协调+运营思维',
      outlook: '分化',
      evidenceConfidence: 'medium'
    },
    barriers: { professional: 5, portfolio: 4, experience: 5, cognition: 6, communication: 5, business: 4, resource: 4, relationship: 5, execution: 5 },
    transferable: [{ problemDef: 8, creativity: 7, aesthetic: 7, complexInfo: 8, humanMind: 6, communication: 7, negotiation: 7, sales: 5, resourceIntegration: 8, aiCollaboration: 7, projectDelivery: 7, businessJudgment: 7 }],
    reverseRisk: [
      '行业受政策与周期影响大，项目周期长、回报慢。',
      '需要协调多方利益（政府、开发商、居民），沟通成本极高。',
      '如果排斥政治与利益博弈，规划工作的推进方式可能让你不适。'
    ],
    paths: [
      { type: '稳健', income: '8–18k → 15–28k', growth: '中', risk: '中', learningCost: '高', resourceNeed: '中', entryDifficulty: '中', longTermCeiling: '资深规划师 / 规划总监', steps: ['规划本科+作品集', '入职规划院', '积累项目经验', '向总监发展'] },
      { type: '平衡', income: '12–20k + 研究/顾问', growth: '中', risk: '中', learningCost: '高', resourceNeed: '中', entryDifficulty: '中高', longTermCeiling: '城市研究员 / 独立顾问', steps: ['设计院经验', '转向城市研究', '建立学术或政策影响力', '向研究或顾问发展'] },
      { type: '高风险高回报', income: '波动 + 城市运营', growth: '高', risk: '高', learningCost: '极高', resourceNeed: '高', entryDifficulty: '高', longTermCeiling: '城市运营合伙人 / 政策专家', steps: ['积累顶级项目', '发展政府与行业资源', '参与城市运营', '向行业领袖发展'] }
    ],
    regretIfChoose: '你可能会因为项目周期长、推进缓慢、创造自由被多方约束而感到沮丧。',
    regretIfNotChoose: '如果不选择，你可能会错过在宏观尺度上塑造人与空间关系的独特职业视角。'
  },

  product_operator: {
    trend: {
      currentDemand: '互联网产品精细化运营需求稳定，AI 改变运营方式',
      futureTrend: '未来 3–5 年增长运营与用户运营持续升级',
      industryGrowth: '互联网 / 内容平台 / SaaS / 电商',
      aiImpact: 'AI 辅助用户分析与自动化运营，策略与创意仍需人',
      automationRisk: '中：基础运营被替代，策略与增长不可替代',
      newRolesChance: 'AI 增长专家、用户运营策略师',
      salaryChange: '增长与策略岗溢价，纯执行岗承压',
      talentCompetition: '高：互联网寒冬下岗位缩减，竞争加剧',
      geoConcentration: '集中于北上杭深广成',
      eduChange: '本科不限专业，数据与内容背景加分',
      skillChange: '从执行到数据驱动+AI工具+增长策略',
      outlook: '稳定',
      evidenceConfidence: 'medium'
    },
    barriers: { professional: 3, portfolio: 3, experience: 4, cognition: 5, communication: 7, business: 7, resource: 5, relationship: 5, execution: 7 },
    transferable: [{ problemDef: 7, creativity: 6, aesthetic: 5, complexInfo: 7, humanMind: 7, communication: 8, negotiation: 7, sales: 7, resourceIntegration: 7, aiCollaboration: 7, projectDelivery: 7, businessJudgment: 8 }],
    reverseRisk: [
      'KPI 压力大、节奏快，长期高压工作可能透支精力。',
      '运营边界模糊，常常需要与产品、技术、市场多方协调。',
      '如果追求深度专业积累，运营的广度可能让你感到不够深入。'
    ],
    paths: [
      { type: '稳健', income: '10–22k → 18–35k', growth: '中高', risk: '中', learningCost: '中', resourceNeed: '中', entryDifficulty: '中', longTermCeiling: '运营负责人 / 增长总监', steps: ['本科+运营实习', '入职互联网公司', '深耕运营方向', '向负责人发展'] },
      { type: '平衡', income: '15–30k + 副业/顾问', growth: '中高', risk: '中', learningCost: '中高', resourceNeed: '中', entryDifficulty: '中高', longTermCeiling: '增长顾问 / 独立运营', steps: ['主业深耕', '业余做顾问', '建立行业资源', '过渡到顾问'] },
      { type: '高风险高回报', income: '股权 + 高薪', growth: '高', risk: '高', learningCost: '高', resourceNeed: '高', entryDifficulty: '高', longTermCeiling: 'COO / 创业合伙人', steps: ['加入早期创业', '主导用户增长', '获得股权', '向 COO 或创业发展'] }
    ],
    regretIfChoose: '你可能会因为长期被 KPI 驱动、节奏过快而感到身心俱疲，缺乏生活品质。',
    regretIfNotChoose: '如果不选择，你可能会错过互联网时代少数能让通才型人才快速成长的岗位之一。'
  }
}
