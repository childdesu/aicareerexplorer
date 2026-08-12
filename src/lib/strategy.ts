import type {
  ProfileScores, Career, Barriers, Capital, CareerPath,
  IncomeSimulation, RealityConflict, RadarSnapshot, BasicInfo,
  TransferableKey, ProfileCount, Answer
} from '../types'
import { computeProfile, normalize } from './analysis'

// 标签：维度标签
export const BARRIER_LABELS: Record<keyof Barriers, string> = {
  professional: '专业壁垒',
  portfolio: '作品壁垒',
  experience: '经验壁垒',
  cognition: '认知壁垒',
  communication: '沟通壁垒',
  business: '商业壁垒',
  resource: '资源壁垒',
  relationship: '关系壁垒',
  execution: '执行壁垒'
}

export const CAPITAL_LABELS: Record<keyof Capital, string> = {
  professional: '专业资本',
  skill: '技能资本',
  portfolio: '作品资本',
  network: '人际资本',
  industry: '行业资本',
  business: '商业资本',
  brand: '个人品牌资本',
  financial: '财务资本'
}

export const TRANSFERABLE_LABELS: Record<TransferableKey, string> = {
  problemDef: '问题定义',
  creativity: '创造力',
  aesthetic: '审美判断',
  complexInfo: '复杂信息理解',
  humanMind: '人类心理理解',
  communication: '沟通',
  negotiation: '谈判',
  sales: '销售',
  resourceIntegration: '资源整合',
  aiCollaboration: 'AI 协同',
  projectDelivery: '项目交付',
  businessJudgment: '商业判断'
}

// 1. 用户已有壁垒（从画像推断）
export function userBarriers(scores: ProfileScores): Barriers {
  const n = normalize(scores)
  const toLv = (v: number) => Math.round((v / 100) * 5)
  return {
    professional: toLv(Math.max(n.abilities.tech, n.abilities.logic)),
    portfolio: toLv(Math.max(n.abilities.visual, n.abilities.aesthetic, n.abilities.story)),
    experience: toLv(n.abilities.execution),
    cognition: toLv(Math.max(n.abilities.concept, n.abilities.research)),
    communication: toLv(n.abilities.communication),
    business: toLv(Math.max(n.abilities.business, n.abilities.logic)),
    resource: toLv(Math.max(n.abilities.communication, n.abilities.business)),
    relationship: toLv(n.abilities.communication),
    execution: toLv(n.abilities.execution)
  }
}

// 2. 应该优先建立哪些壁垒（基于目标职业）
export function priorityBarriers(career: Career, user: Barriers): { key: keyof Barriers; label: string; current: number; target: number; gap: number }[] {
  // 目标职业的壁垒要求（从 career.barriers 取，0-5）
  const out: { key: keyof Barriers; label: string; current: number; target: number; gap: number }[] = []
  ;(Object.keys(career.barriers) as (keyof Barriers)[]).forEach((k) => {
    const target = career.barriers[k]
    const current = user[k]
    out.push({ key: k, label: BARRIER_LABELS[k], current, target, gap: Math.max(0, target - current) })
  })
  // 按 gap 排序，优先展示缺口大的
  return out.sort((a, b) => b.gap - a.gap)
}

// 3. 可迁移能力分析
export function transferableSkills(scores: ProfileScores, career: Career): { key: TransferableKey; label: string; level: number; relevance: 'high' | 'medium' | 'low' }[] {
  const n = normalize(scores)
  const toLv = (v: number) => Math.max(1, Math.round((v / 100) * 5))
  // 把能力映射到可迁移能力
  const map: Record<TransferableKey, number> = {
    problemDef: n.abilities.concept,
    creativity: n.abilities.creativity,
    aesthetic: n.abilities.aesthetic,
    complexInfo: n.abilities.research,
    humanMind: n.abilities.communication,
    communication: n.abilities.communication,
    negotiation: Math.max(n.abilities.business, n.abilities.communication),
    sales: n.abilities.business,
    resourceIntegration: Math.max(n.abilities.business, n.abilities.communication),
    aiCollaboration: n.abilities.tech,
    projectDelivery: n.abilities.execution,
    businessJudgment: n.abilities.business
  }
  // 该职业需要的可迁移能力（从 career.transferable[0] 取权重，>5 视为 high）
  const careerNeed = career.transferable[0] || {}
  const rel = (k: TransferableKey): 'high' | 'medium' | 'low' => {
    const v = careerNeed[k] || 0
    return v >= 6 ? 'high' : v >= 3 ? 'medium' : 'low'
  }
  const r: Record<'high' | 'medium' | 'low', number> = { high: 3, medium: 2, low: 1 }
  return (Object.keys(TRANSFERABLE_LABELS) as TransferableKey[])
    .map((k) => ({
      key: k,
      label: TRANSFERABLE_LABELS[k],
      level: toLv(map[k]),
      relevance: rel(k)
    }))
    .sort((a, b) => {
      if (r[b.relevance] !== r[a.relevance]) return r[b.relevance] - r[a.relevance]
      return b.level - a.level
    })
}

// 4. 反向职业分析（为什么你可能不适合）
export function reverseAnalysis(career: Career, scores: ProfileScores, info: BasicInfo | null): string[] {
  const n = normalize(scores)
  const out: string[] = []
  // 直接复用职业自带的反向风险
  out.push(...career.reverseRisk)
  // 基于画像的动态风险
  if (n.bigFive.conscientiousness < 50 && career.reality.intensity.includes('高')) {
    out.push('你的尽责性偏低，而该职业强度较高，长期持续执行可能存在风险。')
  }
  if (n.values.income > 70 && career.reality.incomeRange.includes('5k') && !career.reality.incomeRange.includes('20k')) {
    out.push('你看重收入，但该职业起薪可能低于你的预期。')
  }
  if (n.workStyle.solo > 70 && career.ideal.workStyle?.teamwork && career.ideal.workStyle.teamwork >= 6) {
    out.push('你倾向独立工作，但该职业高度依赖团队协作。')
  }
  if (info?.acceptOvertime === false && career.reality.intensity.includes('高')) {
    out.push('你不接受加班，而该职业工作强度较高。')
  }
  if (n.bigFive.neuroticism > 70 && career.reality.intensity.includes('高')) {
    out.push('你在压力下情绪波动较大，高强度环境可能影响状态。')
  }
  return out
}

// 5. 职业资本分析
export function userCapital(scores: ProfileScores, info: BasicInfo | null): Capital {
  const n = normalize(scores)
  const toLv = (v: number) => Math.round((v / 100) * 5)
  return {
    professional: info?.major ? 2 : 1,
    skill: toLv(Math.max(n.abilities.tech, n.abilities.visual, n.abilities.logic)),
    portfolio: toLv(Math.max(n.abilities.visual, n.abilities.aesthetic, n.abilities.story)),
    network: 1, // 默认较低，学生通常人际资本有限
    industry: 1,
    business: toLv(n.abilities.business),
    brand: 1,
    financial: 1
  }
}

// 优先积累的资本
export function priorityCapital(career: Career, user: Capital): { key: keyof Capital; label: string; reason: string; current: number } {
  // 基于职业类型决定优先资本
  if (career.category.includes('创意') || career.category.includes('AIGC')) {
    return {
      key: 'portfolio',
      label: CAPITAL_LABELS.portfolio,
      reason: '对创意类职业，作品集是最直接的硬通货——它比学历和证书更能证明你能做什么。',
      current: user.portfolio
    }
  }
  if (career.category.includes('研究') || career.category.includes('学术')) {
    return {
      key: 'professional',
      label: CAPITAL_LABELS.professional,
      reason: '研究型职业高度依赖专业深度，论文、研究经历和专业声誉是核心资本。',
      current: user.professional
    }
  }
  if (career.category.includes('商业') || career.category.includes('增长')) {
    return {
      key: 'business',
      label: CAPITAL_LABELS.business,
      reason: '商业类职业看重可量化的业绩和资源整合能力，这是你最该积累的资本。',
      current: user.business
    }
  }
  return {
    key: 'skill',
    label: CAPITAL_LABELS.skill,
    reason: '该职业以技能为核心，先把关键技能练到「可以完成作品」是最有性价比的积累。',
    current: user.skill
  }
}

// 6. 多路径职业规划
export function multiPaths(career: Career): CareerPath[] {
  return career.paths
}

// 7. 收入目标模拟
export function simulateIncome(target: string, career: Career, info: BasicInfo | null): IncomeSimulation {
  // 解析目标数字（支持"100万"/"1000000"/"50w"）
  const t = target.trim()
  let targetNum = 0
  const wan = t.match(/(\d+(?:\.\d+)?)\s*[w万]/)
  const num = t.match(/(\d{4,})/)
  if (wan) targetNum = parseFloat(wan[1]) * 10000
  else if (num) targetNum = parseInt(num[1], 10)

  if (targetNum === 0) {
    return {
      target: target || '未设定',
      reachable: false,
      mainIncome: '—',
      sideIncome: '—',
      projectIncome: '—',
      customers: '—',
      avgTicket: '—',
      deliveryCost: '—',
      profitMargin: '—',
      timeCost: '—',
      gap: '未设定可量化的收入目标，无法模拟。',
      note: '建议设定一个具体数字，例如"3 年年收入 30 万"。'
    }
  }

  // 从职业收入区间估算主业天花板
  const rangeMatch = career.reality.incomeRange.match(/(\d+)k.*?(\d+)k/)
  const low = rangeMatch ? parseInt(rangeMatch[1], 10) * 1000 : 8000
  const high = rangeMatch ? parseInt(rangeMatch[2], 10) * 1000 : 20000
  // 3 年后主业月薪（取区间中高值，乘 1.5 作为 3 年成长系数）
  const mainMonthly = Math.round(high * 1.2)
  const mainYearly = mainMonthly * 12

  // 副业 + 项目收入假设
  const sideYearly = Math.round(mainYearly * 0.2)
  const projectYearly = Math.max(0, targetNum - mainYearly - sideYearly)
  const reachable = projectYearly <= mainYearly * 0.8

  // 项目拆解
  const avgTicket = Math.max(2000, Math.round(projectYearly / 12))
  const customers = avgTicket > 0 ? Math.max(1, Math.round(projectYearly / avgTicket)) : 0
  const deliveryCost = Math.round(avgTicket * 0.4)
  const profitMargin = Math.round((1 - 0.4) * 100)

  const gap = reachable
    ? '目标与你的成长路径基本匹配，但需要稳定的客户来源和作品积累。'
    : `目标与当前路径差距较大：主业 + 副业预计约 ${(mainYearly + sideYearly) / 10000} 万/年，缺口约 ${(targetNum - mainYearly - sideYearly) / 10000} 万需要靠项目或副业补足。`

  return {
    target: `${(targetNum / 10000).toFixed(1)} 万/年（3 年目标）`,
    reachable,
    mainIncome: `${(mainMonthly / 1000).toFixed(0)}k/月 · 约 ${(mainYearly / 10000).toFixed(1)} 万/年`,
    sideIncome: `约 ${(sideYearly / 10000).toFixed(1)} 万/年`,
    projectIncome: `约 ${(projectYearly / 10000).toFixed(1)} 万/年`,
    customers: `${customers} 个/年`,
    avgTicket: `${(avgTicket / 1000).toFixed(1)}k/单`,
    deliveryCost: `${(deliveryCost / 1000).toFixed(1)}k/单（约 40%）`,
    profitMargin: `${profitMargin}%`,
    timeCost: '业余时间 + 周末，预计每周额外 15–20 小时',
    gap,
    note: '这是基于行业平均的模拟，不是承诺。实际结果取决于你的作品质量、客户获取能力和坚持时间。'
  }
}

// 8. 现实审计：目标中的矛盾
export function realityAudit(scores: ProfileScores, info: BasicInfo | null): RealityConflict[] {
  const n = normalize(scores)
  const out: RealityConflict[] = []

  if (n.values.income > 65 && n.values.balance > 65) {
    out.push({
      dimension: '收入 vs 工作生活平衡',
      conflict: '你同时看重高收入和平衡，但二者在职业初期通常难以兼得。',
      resolution: '明确优先级：前 3 年以收入为主、后再转向平衡；或接受中等收入换取平衡。'
    })
  }
  if (n.values.freedom > 65 && n.values.stability > 65) {
    out.push({
      dimension: '自由 vs 稳定',
      conflict: '你想要自由度，又想要稳定性——这两者本质冲突。',
      resolution: '分阶段：先用稳定工作建立经济底盘与能力，再逐步过渡到自由职业。'
    })
  }
  if (n.abilities.creativity > 70 && n.abilities.execution < 45) {
    out.push({
      dimension: '创造性 vs 执行力',
      conflict: '你的创造欲强，但长期项目执行偏弱——很多创意最终败在执行。',
      resolution: '引入结构化工具（截止日期、拆解、协作），或与执行力强的伙伴互补。'
    })
  }
  if (n.values.interest > 70 && info?.minIncome && parseInt(info.minIncome, 10) > 12000) {
    out.push({
      dimension: '兴趣优先 vs 收入底线',
      conflict: '你希望做喜欢的事，但收入底线较高——纯兴趣方向起薪往往达不到。',
      resolution: '选择"商业创意"类岗位（如品牌设计、内容策划），而非纯艺术；用商业项目养创意。'
    })
  }
  if (n.bigFive.openness > 70 && n.bigFive.conscientiousness < 45) {
    out.push({
      dimension: '开放性 vs 尽责性',
      conflict: '你容易被新事物激发，但长期持续力不足——容易"开了很多头，没几个完成"。',
      resolution: '限制同时进行的项目数（建议 ≤2 个），并强制每个项目有交付节点。'
    })
  }
  if (out.length === 0) {
    out.push({
      dimension: '暂无明显冲突',
      conflict: '目前你的价值观与能力之间没有显著矛盾。',
      resolution: '继续保持探索，随着信息增加，矛盾可能会浮现——那正是决策的关键点。'
    })
  }
  return out
}

// 9. 动态职业雷达（基于当前画像生成一个快照）
export function radarSnapshot(scores: ProfileScores, career: Career, info: BasicInfo | null): RadarSnapshot {
  const n = normalize(scores)
  const outlookMap = { '上升': 85, '稳定': 65, '分化': 55, '承压': 35 }
  return {
    date: new Date().toLocaleDateString('zh-CN'),
    careerTrend: outlookMap[career.trend.outlook] || 60,
    ability: Math.round(Object.values(n.abilities).reduce((a, b) => a + b, 0) / 12),
    market: career.trend.outlook === '上升' ? 80 : career.trend.outlook === '稳定' ? 65 : 45,
    income: Math.round((n.values.income + (info?.minIncome ? Math.min(80, parseInt(info.minIncome, 10) / 200) : 50)) / 2),
    interest: Math.round(Object.values(n.riasec).slice(0, 3).reduce((a, b) => a + b, 0) / 3),
    aiTech: career.trend.aiImpact.includes('受益') ? 80 : career.trend.aiImpact.includes('辅助') ? 65 : 45
  }
}

// 综合：生成完整战略报告数据
export interface CareerStrategy {
  career: Career
  userBarriers: Barriers
  priorityBarriers: { key: keyof Barriers; label: string; current: number; target: number; gap: number }[]
  transferable: { key: TransferableKey; label: string; level: number; relevance: 'high' | 'medium' | 'low' }[]
  reverseRisks: string[]
  userCapital: Capital
  priorityCapital: { key: keyof Capital; label: string; reason: string; current: number }
  paths: CareerPath[]
  incomeSim: IncomeSimulation | null
  realityConflicts: RealityConflict[]
  radar: RadarSnapshot
}

export function buildCareerStrategy(
  career: Career,
  scores: ProfileScores,
  info: BasicInfo | null
): CareerStrategy {
  const ub = userBarriers(scores)
  return {
    career,
    userBarriers: ub,
    priorityBarriers: priorityBarriers(career, ub),
    transferable: transferableSkills(scores, career),
    reverseRisks: reverseAnalysis(career, scores, info),
    userCapital: userCapital(scores, info),
    priorityCapital: priorityCapital(career, userCapital(scores, info)),
    paths: multiPaths(career),
    incomeSim: info?.incomeTarget3y ? simulateIncome(info.incomeTarget3y, career, info) : null,
    realityConflicts: realityAudit(scores, info),
    radar: radarSnapshot(scores, career, info)
  }
}

// 历史雷达快照（模拟"以前测过"的对比效果）
export function mockHistoryRadar(career: Career, info: BasicInfo | null): RadarSnapshot[] {
  const cur = radarSnapshot(computeProfile([]).scores, career, info) // 占位
  // 返回两个"过去"快照，让雷达有对比感
  return [
    { ...cur, date: '3 个月前', careerTrend: Math.max(20, cur.careerTrend - 10), ability: Math.max(20, cur.ability - 15), market: cur.market, income: Math.max(20, cur.income - 10), interest: cur.interest, aiTech: cur.aiTech },
    { ...cur, date: '现在', careerTrend: cur.careerTrend, ability: cur.ability, market: cur.market, income: cur.income, interest: cur.interest, aiTech: cur.aiTech }
  ]
}

// 占位避免未使用告警
void (null as unknown as ProfileCount | Answer)
