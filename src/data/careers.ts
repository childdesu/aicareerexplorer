import type { Career } from '../types'
import { careerStrategy } from './careerStrategy'

// 职业数据库：每个职业带有理想画像，用于与用户画像匹配
// tier: 1=高度匹配候选 / 2=适合培养 / 3=兴趣高但门槛高 / 这里只是分类标签，实际梯队由匹配引擎动态计算
// 注：战略层字段（trend/barriers/transferable/reverseRisk/paths/regret）从 careerStrategy 合并

const baseCareers: Omit<Career, 'trend' | 'barriers' | 'transferable' | 'reverseRisk' | 'paths' | 'regretIfChoose' | 'regretIfNotChoose'>[] = [
  {
    id: 'ai_visual_designer',
    name: 'AI 视觉设计师',
    category: '创意 / AIGC',
    tier: 1,
    ideal: {
      riasec: { A: 8, I: 5, R: 5, E: 3, S: 2, C: 2 },
      abilities: { visual: 8, aesthetic: 8, creativity: 7, tech: 6, concept: 6, execution: 6 },
      values: { interest: 7, growth: 7, freedom: 5, income: 5 },
      workStyle: { visual: 7, concept: 5, solo: 5 }
    },
    reality: {
      minEdu: '本科通常可作为基础学历，部分岗位更重视作品集',
      cities: ['北京', '上海', '深圳', '杭州', '广州', '成都'],
      incomeRange: '8k–25k / 月（初级到中级）',
      intensity: '中',
      aiImpact: '高度受益于 AI，但需把 AI 当工具而非替代创意判断',
      future: 'AIGC 内容需求持续增长，向 Art Direction 与创意策划发展'
    },
    coreSkills: ['视觉设计', 'AI 生成', '视频', '镜头语言', '审美', '创意表达'],
    entry: '本科或同等学历 + 强作品集；可从实习 / 自由项目切入',
    tools: ['Midjourney', 'Photoshop', 'Figma', 'ComfyUI', 'AI视频工具', 'After Effects'],
    matchReason: '你表现出较强的视觉概念能力、跨领域联想能力和创造欲，同时愿意使用 AI 降低技术执行成本。',
    risk: '故事结构与长期项目执行能力相对较弱，需要训练完整项目能力。'
  },
  {
    id: 'ux_designer',
    name: '用户体验（UX）设计师',
    category: '设计 / 产品',
    tier: 1,
    ideal: {
      riasec: { A: 6, I: 6, S: 6, R: 4, E: 4, C: 4 },
      abilities: { logic: 7, visual: 6, communication: 7, research: 6, concept: 6, execution: 6 },
      values: { growth: 6, interest: 6, balance: 5, income: 5 },
      workStyle: { logic: 6, teamwork: 6, research: 5 }
    },
    reality: {
      minEdu: '本科，设计 / 心理 / 计算机背景均可',
      cities: ['北京', '上海', '深圳', '杭州', '广州'],
      incomeRange: '10k–30k / 月',
      intensity: '中',
      aiImpact: 'AI 辅助提效，但用户洞察与判断仍为核心',
      future: '产品体验需求稳定，向产品 / 体验策略发展'
    },
    coreSkills: ['用户研究', '信息架构', '交互设计', '原型', '沟通', '逻辑'],
    entry: '作品集 + 实习；可从 UI / 交互切入',
    tools: ['Figma', 'Photoshop', 'AI Agent', 'Premiere Pro'],
    matchReason: '你在逻辑、研究与沟通上较均衡，且重视成长与协作，适合把创意落到可用产品上。',
    risk: '需要补充系统化用户研究与商业思维，避免停留在视觉层面。'
  },
  {
    id: 'content_strategist',
    name: '内容策划 / 创意策划',
    category: '内容 / 传播',
    tier: 1,
    ideal: {
      riasec: { A: 7, E: 6, S: 5, I: 5, R: 2, C: 3 },
      abilities: { story: 8, creativity: 7, communication: 7, concept: 6, business: 5 },
      values: { interest: 7, growth: 6, meaning: 4, income: 5 },
      workStyle: { concept: 6, teamwork: 5 }
    },
    reality: {
      minEdu: '本科，专业不限',
      cities: ['北京', '上海', '深圳', '杭州', '成都', '远程'],
      incomeRange: '7k–22k / 月',
      intensity: '中高',
      aiImpact: 'AI 大幅提效，策划与判断价值上升',
      future: '向品牌策略 / 创意总监发展'
    },
    coreSkills: ['故事', '创意', '洞察', '表达', '项目管理', '审美'],
    entry: '作品集 + 自媒体 / 项目经验',
    tools: ['AI Agent', 'Midjourney', 'Figma', 'AI视频工具'],
    matchReason: '你被新概念激发，倾向把研究转化成作品，适合把洞察包装成可传播的内容。',
    risk: '需要稳定的商业判断与执行节奏，避免只停在想法阶段。'
  },
  {
    id: 'researcher',
    name: '研究型岗位（产品 / 用户 / 行业研究）',
    category: '研究 / 分析',
    tier: 1,
    ideal: {
      riasec: { I: 8, A: 4, S: 4, R: 3, E: 2, C: 5 },
      abilities: { research: 8, logic: 7, concept: 6, communication: 5, execution: 5 },
      values: { growth: 7, interest: 6, meaning: 5 },
      workStyle: { research: 7, longterm: 6, solo: 5 }
    },
    reality: {
      minEdu: '本科，研究生更有竞争力',
      cities: ['北京', '上海', '深圳', '杭州'],
      incomeRange: '10k–28k / 月',
      intensity: '中',
      aiImpact: 'AI 加速资料处理，深度洞察更稀缺',
      future: '向研究负责人 / 策略岗位发展'
    },
    coreSkills: ['研究', '逻辑', '写作', '批判性思维', '沟通'],
    entry: '研究经历 + 报告 / 论文',
    tools: ['AI Agent', 'ComfyUI', 'Figma'],
    matchReason: '你喜欢研究问题背后的意义，且能在不确定中持续探索，适合研究型工作。',
    risk: '需要把研究结论转化为可落地建议，否则容易停留于学术。'
  },
  {
    id: 'product_manager',
    name: '产品经理',
    category: '产品 / 商业',
    tier: 1,
    ideal: {
      riasec: { E: 7, I: 6, S: 5, A: 4, C: 5, R: 3 },
      abilities: { logic: 7, communication: 7, business: 7, execution: 7, concept: 5 },
      values: { growth: 7, income: 6, meaning: 4 },
      workStyle: { teamwork: 7, logic: 6, deadline: 5 }
    },
    reality: {
      minEdu: '本科',
      cities: ['北京', '上海', '深圳', '杭州', '广州'],
      incomeRange: '12k–35k / 月',
      intensity: '高',
      aiImpact: 'AI 改变部分执行，但协调与判断更关键',
      future: '向产品负责人 / 业务线发展'
    },
    coreSkills: ['逻辑', '沟通', '商业', '执行', '协调', '判断'],
    entry: '实习 + 项目经历；作品 / 案例',
    tools: ['Figma', 'AI Agent'],
    matchReason: '你在协调、逻辑与成长动机上表现稳定，适合把多方需求整合成产品决策。',
    risk: '高压与多方协调，需评估是否接受高工作强度。'
  },
  {
    id: 'ai_video_artist',
    name: 'AI 视频 / 数字内容创作者',
    category: '创意 / AIGC',
    tier: 2,
    ideal: {
      riasec: { A: 8, I: 5, R: 5, E: 4, S: 3, C: 2 },
      abilities: { visual: 7, story: 6, tech: 7, creativity: 7, aesthetic: 7 },
      values: { interest: 7, freedom: 6, growth: 6 },
      workStyle: { visual: 6, solo: 5, concept: 5 }
    },
    reality: {
      minEdu: '本科或自学作品集',
      cities: ['北京', '上海', '深圳', '杭州', '远程'],
      incomeRange: '波动较大，自由创作 5k–30k+',
      intensity: '中高',
      aiImpact: '核心受益于 AI 视频',
      future: '向 AI 创意工作室 / 个人 IP 发展'
    },
    coreSkills: ['AI 视频', '镜头语言', '故事', '审美', '剪辑', '创意'],
    entry: '作品集为主，可从短视频 / 自由项目起步',
    tools: ['AI视频工具', 'Premiere Pro', 'After Effects', 'Midjourney', 'ComfyUI', 'Blender'],
    matchReason: '你有较强的画面感与创造欲，AI 视频能放大你的概念表达。',
    risk: '收入波动大，需要稳定的项目能力与商业转化。'
  },
  {
    id: 'architect_spatial',
    name: '建筑 / 空间设计师',
    category: '设计 / 空间',
    tier: 2,
    ideal: {
      riasec: { A: 7, R: 6, I: 5, E: 3, S: 2, C: 4 },
      abilities: { spatial: 8, aesthetic: 7, concept: 6, execution: 6, tech: 5 },
      values: { interest: 6, growth: 5, meaning: 4 },
      workStyle: { visual: 6, longterm: 5, solo: 4 }
    },
    reality: {
      minEdu: '本科建筑 / 环境艺术相关',
      cities: ['北京', '上海', '深圳', '成都', '广州'],
      incomeRange: '7k–20k / 月',
      intensity: '高',
      aiImpact: 'AI 辅助出图与方案，但落地与规范仍需人',
      future: '向主创 / 空间策略发展'
    },
    coreSkills: ['空间能力', '审美', '概念', '技术', '执行'],
    entry: '建筑 / 环艺本科 + 作品集',
    tools: ['Blender', 'Photoshop', 'Midjourney', 'ComfyUI'],
    matchReason: '你具备空间想象与概念构建能力，适合空间类设计工作。',
    risk: '行业强度高、回报周期长，需评估现实接受度。'
  },
  {
    id: 'data_analyst',
    name: '数据分析师',
    category: '数据 / 商业',
    tier: 2,
    ideal: {
      riasec: { I: 7, C: 6, R: 4, A: 3, E: 4, S: 3 },
      abilities: { logic: 8, research: 6, execution: 6, business: 5, tech: 6 },
      values: { stability: 6, income: 6, growth: 5 },
      workStyle: { logic: 7, research: 5, solo: 5 }
    },
    reality: {
      minEdu: '本科，统计 / 数学 / 计算机加分',
      cities: ['北京', '上海', '深圳', '杭州'],
      incomeRange: '10k–28k / 月',
      intensity: '中',
      aiImpact: 'AI 工具提效，业务理解更重要',
      future: '向数据科学 / 商业分析负责人发展'
    },
    coreSkills: ['逻辑', '数据', '统计', '商业', '工具', '表达'],
    entry: '项目 + SQL/Python 基础',
    tools: ['AI Agent'],
    matchReason: '你逻辑与稳定性动机较高，适合在数据中找规律并支持决策。',
    risk: '若创造欲强、排斥重复分析，长期可能感到枯燥。'
  },
  {
    id: 'marketer',
    name: '市场 / 品牌运营',
    category: '商业 / 增长',
    tier: 2,
    ideal: {
      riasec: { E: 8, S: 6, A: 5, I: 4, C: 4, R: 2 },
      abilities: { communication: 7, business: 7, execution: 6, creativity: 5, story: 5 },
      values: { income: 6, growth: 6, prestige: 4 },
      workStyle: { teamwork: 6, feedback: 5 }
    },
    reality: {
      minEdu: '本科',
      cities: ['北京', '上海', '深圳', '杭州', '广州'],
      incomeRange: '8k–25k / 月',
      intensity: '中高',
      aiImpact: 'AI 辅助内容与投放',
      future: '向品牌 / 增长负责人发展'
    },
    coreSkills: ['沟通', '商业', '执行', '创意', '数据', '故事'],
    entry: '实习 + 运营案例',
    tools: ['AI Agent', 'Midjourney', 'Figma'],
    matchReason: '你具备影响他人与整合资源的倾向，适合把创意转化为增长。',
    risk: '节奏快、KPI 压力大，需评估抗压与重复执行接受度。'
  },
  {
    id: 'indie_creator',
    name: '独立创作者 / 个人工作室',
    category: '创意 / 自由',
    tier: 3,
    ideal: {
      riasec: { A: 9, I: 6, E: 5, R: 5, S: 3, C: 2 },
      abilities: { creativity: 8, concept: 7, visual: 7, story: 6, execution: 6, business: 5 },
      values: { freedom: 8, autonomy: 8, interest: 8, meaning: 5 },
      workStyle: { solo: 7, longterm: 6, concept: 6 }
    },
    reality: {
      minEdu: '无硬性要求，作品与个人品牌为王',
      cities: ['任意 / 远程'],
      incomeRange: '极度波动，0–50k+',
      intensity: '高（自我驱动）',
      aiImpact: 'AI 极大降低个人创作门槛',
      future: '向个人 IP / 小型工作室发展'
    },
    coreSkills: ['创意', '概念', '视觉', '故事', '执行', '商业'],
    entry: '持续输出作品 + 积累受众',
    tools: ['Midjourney', 'AI视频工具', 'ComfyUI', 'Blender', 'After Effects', 'AI Agent'],
    matchReason: '你高度向往自由与自主，创造欲强，是独立创作的潜在画像。',
    risk: '收入与稳定性极不确定，建议先有商业项目经验再过渡。'
  },
  {
    id: 'academic_researcher',
    name: '学术研究 / 读博深造',
    category: '研究 / 学术',
    tier: 3,
    ideal: {
      riasec: { I: 9, A: 4, R: 3, S: 3, E: 2, C: 5 },
      abilities: { research: 9, logic: 8, concept: 6, communication: 5 },
      values: { growth: 7, meaning: 6, prestige: 5, interest: 7 },
      workStyle: { longterm: 8, solo: 6, research: 8 }
    },
    reality: {
      minEdu: '研究生起步，通常需博士',
      cities: ['高校所在城市'],
      incomeRange: '在读补贴 3k–8k，教职 10k–30k',
      intensity: '高（脑力）',
      aiImpact: 'AI 辅助文献与写作',
      future: '向教职 / 研究科学家发展'
    },
    coreSkills: ['研究', '逻辑', '写作', '批判性思维', '坚持'],
    entry: '研究生 + 论文产出',
    tools: ['AI Agent'],
    matchReason: '你深度倾向研究问题本身，适合长期学术探索。',
    risk: '周期长、回报慢，需评估现实经济与稳定性需求。'
  },
  {
    id: 'accountant',
    name: '财务 / 审计（常规型）',
    category: '财务 / 稳定',
    tier: 3,
    ideal: {
      riasec: { C: 9, R: 3, E: 4, I: 3, S: 2, A: 1 },
      abilities: { logic: 7, execution: 7, tech: 4, business: 5 },
      values: { stability: 8, income: 5, balance: 5 },
      workStyle: { logic: 6, deadline: 5 }
    },
    reality: {
      minEdu: '本科财务 / 会计相关',
      cities: ['各主要城市'],
      incomeRange: '6k–18k / 月',
      intensity: '中（季节性高）',
      aiImpact: '基础核算被 AI 替代，分析岗价值上升',
      future: '向财务负责人 / 分析发展'
    },
    coreSkills: ['逻辑', '执行', '规范', '细致', '工具'],
    entry: '财务本科 + 证书',
    tools: ['AI Agent'],
    matchReason: '若你稳定与逻辑动机突出、接受重复流程，可作为稳妥备选。',
    risk: '与高创造欲画像冲突，长期可能感到枯燥。'
  }
]

// 合并战略层数据
export const careers: Career[] = baseCareers.map((c) => ({
  ...c,
  ...(careerStrategy[c.id] || {})
})) as Career[]

export const careerMap: Record<string, Career> = Object.fromEntries(
  careers.map((c) => [c.id, c])
)
