import type {
  Answer, ProfileScores, ProfileCount, DimDelta, RIASEC, BigFive,
  Values, WorkStyle, Abilities, Career, BasicInfo,
  Adaptability, DecisionDiff, PEFit
} from '../types'
import { scenarioMap } from '../data/scenarios'
import { advancedScenarioMap } from '../data/advancedScenarios'
import { careers } from '../data/careers'
import { toolLibrary } from '../data/tools'

export const RIASEC_LABELS: Record<keyof RIASEC, string> = {
  R: '现实型 Realistic',
  I: '研究型 Investigative',
  A: '艺术型 Artistic',
  S: '社会型 Social',
  E: '企业型 Enterprising',
  C: '常规型 Conventional'
}

export const RIASEC_SHORT: Record<keyof RIASEC, string> = {
  R: '现实型', I: '研究型', A: '艺术型', S: '社会型', E: '企业型', C: '常规型'
}

export const BIGFIVE_LABELS: Record<keyof BigFive, string> = {
  openness: '开放性',
  conscientiousness: '尽责性',
  extraversion: '外向性',
  agreeableness: '宜人性',
  neuroticism: '情绪稳定性'
}

export const VALUE_LABELS: Record<keyof Values, string> = {
  income: '收入', stability: '稳定', interest: '兴趣', freedom: '自由',
  growth: '成长', meaning: '社会意义', prestige: '声望', balance: '工作生活平衡', autonomy: '自主权'
}

export const WORKSTYLE_LABELS: Record<keyof WorkStyle, string> = {
  concept: '概念先行', research: '资料先行', visual: '视觉先行', logic: '逻辑先行',
  teamwork: '团队合作', solo: '独立工作', deadline: 'Deadline 驱动', longterm: '长期规划', feedback: '即时反馈需求'
}

export const ABILITY_LABELS: Record<keyof Abilities, string> = {
  creativity: '创造力', concept: '概念能力', visual: '视觉表达', logic: '逻辑分析',
  research: '研究能力', communication: '沟通能力', execution: '项目执行', tech: '技术学习',
  aesthetic: '审美判断', spatial: '空间能力', story: '故事能力', business: '商业意识'
}

export const ADAPTABILITY_LABELS: Record<keyof Adaptability, string> = {
  concern: '未来关注 Concern',
  control: '控制感 Control',
  curiosity: '探索 Curiosity',
  confidence: '信心 Confidence'
}

export const ADAPTABILITY_SHORT: Record<keyof Adaptability, string> = {
  concern: '未来关注', control: '控制感', curiosity: '探索', confidence: '信心'
}

export const DECISIONDIFF_LABELS: Record<keyof DecisionDiff, string> = {
  infoLack: '信息不足',
  selfUnclear: '自我认识不足',
  goalConflict: '目标冲突',
  choiceOverload: '选择过多',
  fearWrong: '害怕选错',
  economicPressure: '经济压力',
  familyExpect: '家庭期待',
  noAction: '缺乏行动',
  lowConfidence: '职业信心不足',
  marketUnclear: '无法判断市场'
}

export const PEFIT_LABELS: Record<keyof PEFit, string> = {
  soloTeam: '独立 ↔ 团队',
  stableChange: '稳定 ↔ 变化',
  openStructured: '开放 ↔ 结构化',
  autonomousManaged: '自主 ↔ 被管理',
  shortLong: '短周期 ↔ 长周期',
  lowHighPressure: '低压 ↔ 高压',
  clearAmbiguous: '明确标准 ↔ 模糊标准',
  individualTeam: '个人贡献 ↔ 团队贡献',
  officeRemote: '办公室 ↔ 远程'
}

// 科学性等级标签
export const SCIENCE_LABELS: Record<string, string> = {
  standardized: '标准化测评',
  behavioral: '情境行为推断',
  aiInferred: 'AI 访谈推断',
  market: '市场数据',
  aiAdvice: 'AI 综合建议'
}

function emptyScores(): ProfileScores {
  return {
    riasec: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 },
    bigFive: { openness: 0, conscientiousness: 0, extraversion: 0, agreeableness: 0, neuroticism: 0 },
    values: { income: 0, stability: 0, interest: 0, freedom: 0, growth: 0, meaning: 0, prestige: 0, balance: 0, autonomy: 0 },
    workStyle: { concept: 0, research: 0, visual: 0, logic: 0, teamwork: 0, solo: 0, deadline: 0, longterm: 0, feedback: 0 },
    abilities: { creativity: 0, concept: 0, visual: 0, logic: 0, research: 0, communication: 0, execution: 0, tech: 0, aesthetic: 0, spatial: 0, story: 0, business: 0 },
    adaptability: { concern: 0, control: 0, curiosity: 0, confidence: 0 },
    decisionDiff: { infoLack: 0, selfUnclear: 0, goalConflict: 0, choiceOverload: 0, fearWrong: 0, economicPressure: 0, familyExpect: 0, noAction: 0, lowConfidence: 0, marketUnclear: 0 },
    peFit: { soloTeam: 0, stableChange: 0, openStructured: 0, autonomousManaged: 0, shortLong: 0, lowHighPressure: 0, clearAmbiguous: 0, individualTeam: 0, officeRemote: 0 }
  }
}

function emptyCount(): ProfileCount {
  return {
    riasec: {}, bigFive: {}, values: {}, workStyle: {}, abilities: {},
    adaptability: {}, decisionDiff: {}, peFit: {},
    total: 0
  }
}

type CountBucket = 'riasec' | 'bigFive' | 'values' | 'workStyle' | 'abilities' | 'adaptability' | 'decisionDiff' | 'peFit'

function applyDelta(scores: ProfileScores, count: ProfileCount, delta: DimDelta, weight = 1) {
  const bump = (obj: Record<string, number>, key: string, val: number, bucket: CountBucket) => {
    if (!val) return
    obj[key] = (obj[key] || 0) + val * weight
    const bucketObj = count[bucket]
    bucketObj[key] = (bucketObj[key] || 0) + 1
  }
  if (delta.riasec) for (const k in delta.riasec) bump(scores.riasec, k, delta.riasec[k as keyof RIASEC]!, 'riasec')
  if (delta.bigFive) for (const k in delta.bigFive) bump(scores.bigFive, k, delta.bigFive[k as keyof BigFive]!, 'bigFive')
  if (delta.values) for (const k in delta.values) bump(scores.values, k, delta.values[k as keyof Values]!, 'values')
  if (delta.workStyle) for (const k in delta.workStyle) bump(scores.workStyle, k, delta.workStyle[k as keyof WorkStyle]!, 'workStyle')
  if (delta.abilities) for (const k in delta.abilities) bump(scores.abilities, k, delta.abilities[k as keyof Abilities]!, 'abilities')
  if (delta.adaptability) for (const k in delta.adaptability) bump(scores.adaptability, k, delta.adaptability[k as keyof Adaptability]!, 'adaptability')
  if (delta.decisionDiff) for (const k in delta.decisionDiff) bump(scores.decisionDiff, k, delta.decisionDiff[k as keyof DecisionDiff]!, 'decisionDiff')
  if (delta.peFit) for (const k in delta.peFit) bump(scores.peFit, k, delta.peFit[k as keyof PEFit]!, 'peFit')
}

// 统一题库查找（基础 + 进阶）
function findQuestion(id: string) {
  return scenarioMap[id] || advancedScenarioMap[id]
}

// 把单个 answer 拆成所有选中的选项 delta（含追问）
export function answerDeltas(answer: Answer): DimDelta[] {
  const q = findQuestion(answer.questionId)
  if (!q) return []
  const out: DimDelta[] = []
  for (const optId of answer.optionIds) {
    const opt = q.options.find((o) => o.id === optId)
    if (opt) out.push(opt.delta)
  }
  // 多选时降权，避免堆叠过高
  const w = answer.optionIds.length > 1 ? 1 / Math.sqrt(answer.optionIds.length) : 1
  out.forEach((d) => (d as { _w?: number })._w = w)
  // 追问
  if (answer.followUp) {
    const fq = findQuestion(answer.followUp.questionId)
    if (fq) {
      for (const optId of answer.followUp.optionIds) {
        const opt = fq.options.find((o) => o.id === optId)
        if (opt) out.push(opt.delta)
      }
    }
  }
  return out
}

// 自由输入额外信号：关键词加分
function freeTextDelta(text: string): DimDelta {
  const t = text.toLowerCase()
  const d: DimDelta = {}
  if (!text) return d
  const kw: Record<string, DimDelta> = {
    '画面': { abilities: { visual: 1 }, workStyle: { visual: 1 } },
    '故事': { abilities: { story: 1 } },
    '研究': { abilities: { research: 1 }, riasec: { I: 1 } },
    '概念': { abilities: { concept: 1 } },
    '钱': { values: { income: 1 } },
    '稳定': { values: { stability: 1 } },
    '自由': { values: { freedom: 1, autonomy: 1 } },
    '人': { abilities: { communication: 1 }, riasec: { S: 1 } },
    'ai': { abilities: { tech: 1 } },
    '意义': { values: { meaning: 1 } }
  }
  for (const k in kw) {
    if (t.includes(k)) {
      const kd = kw[k]
      d.riasec = { ...d.riasec, ...kd.riasec }
      d.abilities = { ...d.abilities, ...kd.abilities }
      d.values = { ...d.values, ...kd.values }
      d.workStyle = { ...d.workStyle, ...kd.workStyle }
    }
  }
  return d
}

export function computeProfile(answers: Answer[]): { scores: ProfileScores; count: ProfileCount } {
  const scores = emptyScores()
  const count = emptyCount()
  for (const ans of answers) {
    count.total += 1
    const deltas = answerDeltas(ans)
    for (const d of deltas) {
      const w = (d as { _w?: number })._w ?? 1
      applyDelta(scores, count, d, w)
    }
    if (ans.freeText) applyDelta(scores, count, freeTextDelta(ans.freeText), 0.5)
    if (ans.followUp?.freeText) applyDelta(scores, count, freeTextDelta(ans.followUp.freeText), 0.5)
  }
  return { scores, count }
}

// 把累计分数归一化为 0-100
export function normalize(scores: ProfileScores): ProfileScores {
  const norm = <T extends Record<string, number>>(obj: T): T => {
    const vals = Object.values(obj)
    const max = Math.max(...vals, 1)
    const min = Math.min(...vals, 0)
    const range = max - min || 1
    const out: Record<string, number> = {}
    for (const k in obj) {
      // 映射到 35-100 区间，避免极端值
      out[k] = Math.round(35 + ((obj[k] - min) / range) * 65)
    }
    return out as T
  }
  return {
    riasec: norm(scores.riasec),
    bigFive: norm(scores.bigFive),
    values: norm(scores.values),
    workStyle: norm(scores.workStyle),
    abilities: norm(scores.abilities),
    adaptability: norm(scores.adaptability),
    decisionDiff: norm(scores.decisionDiff),
    peFit: norm(scores.peFit)
  }
}

// 置信度：基于已答有效题数与维度覆盖
export function confidence(answers: Answer[]): number {
  const { count } = computeProfile(answers)
  const n = count.total
  if (n === 0) return 0
  // 题数贡献
  const byCount = Math.min(60, (n / 18) * 60)
  // 维度覆盖贡献
  const dimCovered =
    Object.keys(count.riasec).length +
    Object.keys(count.bigFive).length +
    Object.keys(count.values).length +
    Object.keys(count.workStyle).length +
    Object.keys(count.abilities).length +
    Object.keys(count.adaptability).length +
    Object.keys(count.peFit).length
  const byCover = Math.min(40, (dimCovered / 45) * 40)
  return Math.round(Math.min(99, byCount + byCover))
}

// 余弦相似度
function cosine(a: Record<string, number>, b: Record<string, number>): number {
  const keys = new Set([...Object.keys(a), ...Object.keys(b)])
  let dot = 0, na = 0, nb = 0
  for (const k of keys) {
    const av = a[k] || 0
    const bv = b[k] || 0
    dot += av * bv
    na += av * av
    nb += bv * bv
  }
  if (na === 0 || nb === 0) return 0
  return dot / (Math.sqrt(na) * Math.sqrt(nb))
}

export interface CareerMatch {
  career: Career
  interestMatch: number
  abilityMatch: number
  realityMatch: number
  valueMatch: number
  overall: number
  tier: 1 | 2 | 3 | 0 // 0 = 不推荐
  reason: string
  // 多模型交叉验证标签
  validationLabel: '优先发展方向' | '兴趣型选择' | '潜力型选择' | '不推荐'
  // 信息置信度
  evidenceConfidence: 'high' | 'medium' | 'low'
}

function realityMatchScore(career: Career, info: BasicInfo | null): { score: number; notes: string[] } {
  if (!info) return { score: 70, notes: [] }
  let score = 70
  const notes: string[] = []
  // 城市
  if (info.workCity && career.reality.cities.length && !career.reality.cities.includes('任意 / 远程') && !career.reality.cities.includes('远程')) {
    if (career.reality.cities.includes(info.workCity)) score += 8
    else { score -= 12; notes.push(`目标城市 ${info.workCity} 非该职业核心城市，可能需要异地或远程`) }
  }
  // 收入底线
  if (info.minIncome) {
    const min = parseInt(info.minIncome, 10)
    if (!isNaN(min)) {
      const range = career.reality.incomeRange.match(/(\d+)k/)
      const low = range ? parseInt(range[1], 10) : 0
      if (low && low * 1000 >= min) score += 6
      else if (low) { score -= 14; notes.push('该职业起薪可能低于你的最低可接受收入') }
    }
  }
  // 加班
  if (info.acceptOvertime === false && career.reality.intensity === '高') {
    score -= 10; notes.push('该职业工作强度较高，与你"不接受加班"冲突')
  }
  // 学历
  if (info.eduStage === '高中' && career.reality.minEdu.includes('本科')) {
    score -= 8; notes.push('需要提升学历以匹配该岗位')
  }
  // 转行意愿
  if (info.willingTransfer === false && career.category.includes('创意')) {
    score -= 4
  }
  return { score: Math.max(20, Math.min(100, score)), notes }
}

export function matchCareers(scores: ProfileScores, info: BasicInfo | null): CareerMatch[] {
  const norm = normalize(scores)
  const results: CareerMatch[] = careers.map((career) => {
    const interest = cosine(norm.riasec, career.ideal.riasec) * 100
    const ability = cosine(norm.abilities, career.ideal.abilities) * 100
    const valueAlign = career.ideal.values ? cosine(norm.values, career.ideal.values) * 100 : 60
    const peFitAlign = career.ideal.peFit ? cosine(norm.peFit, career.ideal.peFit) * 100 : 60
    const { score: reality, notes } = realityMatchScore(career, info)

    const overall = Math.round(
      interest * 0.30 + ability * 0.24 + reality * 0.18 + valueAlign * 0.14 + peFitAlign * 0.14
    )

    let tier: 1 | 2 | 3 | 0 = 0
    if (overall >= 72 && reality >= 55) tier = 1
    else if (overall >= 60) tier = 2
    else if (overall >= 50) tier = 3
    else tier = 0

    // 交叉验证标签
    let validationLabel: CareerMatch['validationLabel'] = '不推荐'
    if (interest >= 65 && ability >= 65 && reality >= 55) validationLabel = '优先发展方向'
    else if (interest >= 65 && (ability < 55 || reality < 50)) validationLabel = '兴趣型选择'
    else if (interest >= 50 && ability >= 65 && reality >= 55) validationLabel = '潜力型选择'
    else if (tier === 0) validationLabel = '不推荐'

    // 信息置信度：scores 非空维度越多越可信
    const dimCoverage =
      Object.values(norm.riasec).filter((v) => v > 0).length +
      Object.values(norm.abilities).filter((v) => v > 0).length +
      Object.values(norm.values).filter((v) => v > 0).length +
      Object.values(norm.peFit).filter((v) => v > 0).length
    const evidenceConfidence: CareerMatch['evidenceConfidence'] =
      dimCoverage >= 20 ? 'high' : dimCoverage >= 10 ? 'medium' : 'low'

    const reason = notes.length ? notes.join('；') : career.matchReason
    return {
      career,
      interestMatch: Math.round(interest),
      abilityMatch: Math.round(ability),
      realityMatch: Math.round(reality),
      valueMatch: Math.round(valueAlign),
      overall,
      tier,
      reason,
      validationLabel,
      evidenceConfidence
    }
  })
  return results.sort((a, b) => b.overall - a.overall)
}

// 能力缺口
export function computeSkillGaps(scores: ProfileScores, topCareer: Career) {
  const norm = normalize(scores)
  const gaps: { name: string; have: boolean; currentLevel: number; targetLevel: number }[] = []
  const idealAbilities = topCareer.ideal.abilities
  for (const k in ABILITY_LABELS) {
    const key = k as keyof Abilities
    const have = (norm.abilities[key] || 0)
    const target = (idealAbilities[key] || 0)
    // 把 0-100 映射到 1-5 等级
    const cur = Math.max(1, Math.round((have / 100) * 5))
    const tgt = Math.max(2, Math.round((target / 10) * 1)) // ideal 是 0-10 量纲
    gaps.push({
      name: ABILITY_LABELS[key],
      have: cur >= 3,
      currentLevel: cur,
      targetLevel: Math.min(5, Math.max(tgt, 3))
    })
  }
  return gaps
}

// 工具推荐（取 top 职业所需工具）
export function recommendTools(topCareer: Career) {
  return topCareer.tools.map((name) => toolLibrary[name]).filter(Boolean)
}

// 阶段反馈生成
export function stageFeedback(answers: Answer[]): { summary: string[]; confidence: number; nextHint: string } | null {
  if (answers.length < 4) return null
  const { scores, count } = computeProfile(answers)
  const norm = normalize(scores)
  const summary: string[] = []

  // RIASEC top 3
  const riasecSorted = (Object.keys(norm.riasec) as (keyof RIASEC)[])
    .sort((a, b) => norm.riasec[b] - norm.riasec[a])
  const top1 = riasecSorted[0]
  const top2 = riasecSorted[1]
  summary.push(`你的兴趣结构中「${RIASEC_SHORT[top1]}」「${RIASEC_SHORT[top2]}」目前较为突出。`)

  // 工作方式最显著
  const wsSorted = (Object.keys(norm.workStyle) as (keyof WorkStyle)[])
    .sort((a, b) => norm.workStyle[b] - norm.workStyle[a])
  summary.push(`工作方式上你更偏向「${WORKSTYLE_LABELS[wsSorted[0]]}」。`)

  // 价值观 top
  const vSorted = (Object.keys(norm.values) as (keyof Values)[])
    .sort((a, b) => norm.values[b] - norm.values[a])
  summary.push(`你最看重的职业价值是「${VALUE_LABELS[vSorted[0]]}」。`)

  // 适应力（如果有数据）
  const adaKeys = Object.keys(norm.adaptability)
  if (adaKeys.length > 0) {
    const adaSorted = (Object.keys(norm.adaptability) as (keyof Adaptability)[])
      .sort((a, b) => norm.adaptability[b] - norm.adaptability[a])
    summary.push(`职业适应力上，「${ADAPTABILITY_SHORT[adaSorted[0]]}」较高，「${ADAPTABILITY_SHORT[adaSorted[adaSorted.length - 1]]}」相对偏低——这是接下来可以刻意训练的部分。`)
  }

  const conf = confidence(answers)
  const remaining = Math.max(0, 16 - answers.length)
  const nextHint = remaining > 0
    ? `再探索约 ${Math.min(remaining, 12)} 个问题，可以进一步判断你的职业方向。`
    : '已经收集到较充分的信息，可以生成职业画像了。'

  return { summary, confidence: conf, nextHint }
}

// 生成职业路线
export function buildRoadmap(topCareer: Career, info: BasicInfo | null): { stage: string; title: string; detail: string }[] {
  const grad = info?.graduation || '毕业'
  return [
    { stage: '现在', title: '建立基础 + 作品集意识', detail: `学习 ${topCareer.tools.slice(0, 2).join('、')} 等核心工具，开始记录灵感与项目草稿。` },
    { stage: '3 个月', title: '完成首批作品', detail: `围绕 ${topCareer.coreSkills.slice(0, 3).join('、')} 完成 3 个练习项目，建立可展示的作品雏形。` },
    { stage: '6 个月', title: '系统化作品集', detail: `整合 5–8 个作品形成完整作品集，覆盖不同风格与完整流程。` },
    { stage: '1 年', title: '寻找实习 / 商业项目', detail: `投递 ${topCareer.category} 方向实习或接自由项目，获得真实反馈。` },
    { stage: grad, title: `投递 ${topCareer.name} 岗位`, detail: `凭借作品集与项目经历，进入目标岗位的正式求职。` },
    { stage: '工作 1–3 年', title: '积累商业经验', detail: '获得稳定商业项目经验、行业资源与人脉，建立专业口碑。' },
    { stage: '3–5 年', title: '向进阶方向发展', detail: `${topCareer.reality.future}，可考虑个人工作室或带团队。` }
  ]
}

// 基于画像生成一句话职业原型
export function careerArchetype(scores: ProfileScores): string {
  const norm = normalize(scores)
  const riasecSorted = (Object.keys(norm.riasec) as (keyof RIASEC)[])
    .sort((a, b) => norm.riasec[b] - norm.riasec[a])
  const wsSorted = (Object.keys(norm.workStyle) as (keyof WorkStyle)[])
    .sort((a, b) => norm.workStyle[b] - norm.workStyle[a])
  const vSorted = (Object.keys(norm.values) as (keyof Values)[])
    .sort((a, b) => norm.values[b] - norm.values[a])
  return `一个偏「${RIASEC_SHORT[riasecSorted[0]]}」、习惯「${WORKSTYLE_LABELS[wsSorted[0]]}」、看重「${VALUE_LABELS[vSorted[0]]}」的探索者。`
}
