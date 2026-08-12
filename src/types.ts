// 全局类型定义

// 霍兰德职业兴趣六维
export type RIASECKey = 'R' | 'I' | 'A' | 'S' | 'E' | 'C'
export type RIASEC = Record<RIASECKey, number>

// Big Five 人格
export type BigFiveKey = 'openness' | 'conscientiousness' | 'extraversion' | 'agreeableness' | 'neuroticism'
export type BigFive = Record<BigFiveKey, number>

// 职业价值观
export type ValueKey =
  | 'income' | 'stability' | 'interest' | 'freedom' | 'growth'
  | 'meaning' | 'prestige' | 'balance' | 'autonomy'
export type Values = Record<ValueKey, number>

// 工作方式
export type WorkStyleKey =
  | 'concept' | 'research' | 'visual' | 'logic'
  | 'teamwork' | 'solo' | 'deadline' | 'longterm' | 'feedback'
export type WorkStyle = Record<WorkStyleKey, number>

// 能力结构
export type AbilityKey =
  | 'creativity' | 'concept' | 'visual' | 'logic' | 'research'
  | 'communication' | 'execution' | 'tech' | 'aesthetic'
  | 'spatial' | 'story' | 'business'
export type Abilities = Record<AbilityKey, number>

// 维度打分增量
export interface DimDelta {
  riasec?: Partial<RIASEC>
  bigFive?: Partial<BigFive>
  values?: Partial<Values>
  workStyle?: Partial<WorkStyle>
  abilities?: Partial<Abilities>
  adaptability?: Partial<Adaptability>
  decisionDiff?: Partial<DecisionDiff>
  peFit?: Partial<PEFit>
}

// Career Adaptability 4C
export type AdaptabilityKey = 'concern' | 'control' | 'curiosity' | 'confidence'
export type Adaptability = Record<AdaptabilityKey, number>

// 职业决策困难
export type DecisionDiffKey =
  | 'infoLack' | 'selfUnclear' | 'goalConflict' | 'choiceOverload'
  | 'fearWrong' | 'economicPressure' | 'familyExpect' | 'noAction' | 'lowConfidence' | 'marketUnclear'
export type DecisionDiff = Record<DecisionDiffKey, number>

// Person-Environment Fit
export type PEFitKey =
  | 'soloTeam' | 'stableChange' | 'openStructured' | 'autonomousManaged'
  | 'shortLong' | 'lowHighPressure' | 'clearAmbiguous' | 'individualTeam'
  | 'officeRemote'
export type PEFit = Record<PEFitKey, number>

export interface ScenarioOption {
  id: string
  label: string
  example?: string
  delta: DimDelta
}

export interface FollowUp {
  triggerOptions?: string[]
  triggerKeywords?: string[]
  question: ScenarioQuestion
}

// 交互模式：让访谈有"游戏化探索感"
export type InteractionMode =
  | 'choice'        // 情境选择（单选）
  | 'multi'         // 多选
  | 'either'        // 二选一
  | 'rank'          // 排序
  | 'microTask'     // 微型创作任务
  | 'freeText'      // 短文字回答
  | 'valueConflict' // 价值冲突

export interface ScenarioQuestion {
  id: string
  category: string
  scene: string
  prompt: string
  options: ScenarioOption[]
  allowMulti: boolean
  allowFree: boolean
  freeHint?: string
  followUps?: FollowUp[]
  targets?: string[]
  // 新增：交互模式（默认 choice）
  mode?: InteractionMode
  // 排序题：最少需要排几个
  rankMin?: number
  // 微型任务：评分维度
  microTaskRubric?: string[]
  // 科学性等级
  science?: 'standardized' | 'behavioral' | 'aiInferred'
}

export interface Answer {
  questionId: string
  optionIds: string[]
  freeText?: string
  // 排序题：按用户排序后的选项 id 顺序
  rankOrder?: string[]
  followUp?: {
    questionId: string
    optionIds: string[]
    freeText?: string
  }
  timestamp: number
}

export type EduStage = '高中' | '大学' | '研究生' | '其他'

export interface BasicInfo {
  nickname?: string
  age?: string
  eduStage?: EduStage
  major?: string
  city?: string
  graduation?: string
  planPostgrad?: boolean | null
  workCity?: string
  minIncome?: string
  acceptOvertime?: boolean | null
  willingTransfer?: boolean | null
  acceptTrial?: boolean | null
  hasGoal?: boolean | null
  goalText?: string
  // 收入目标（用于收入模拟）
  incomeTarget3y?: string
}

export interface ProfileScores {
  riasec: RIASEC
  bigFive: BigFive
  values: Values
  workStyle: WorkStyle
  abilities: Abilities
  adaptability: Adaptability
  decisionDiff: DecisionDiff
  peFit: PEFit
}

export interface ProfileCount {
  riasec: Record<string, number>
  bigFive: Record<string, number>
  values: Record<string, number>
  workStyle: Record<string, number>
  abilities: Record<string, number>
  adaptability: Record<string, number>
  decisionDiff: Record<string, number>
  peFit: Record<string, number>
  total: number
}

export interface Tool {
  name: string
  desc: string
  level: number
}

export interface SkillGap {
  name: string
  have: boolean
  currentLevel: number
  targetLevel: number
}

// 职业战略：趋势
export interface CareerTrend {
  currentDemand: string
  futureTrend: string
  industryGrowth: string
  aiImpact: string
  automationRisk: string
  newRolesChance: string
  salaryChange: string
  talentCompetition: string
  geoConcentration: string
  eduChange: string
  skillChange: string
  // 综合判断
  outlook: '上升' | '稳定' | '分化' | '承压'
  evidenceConfidence: 'high' | 'medium' | 'low'
}

// 职业壁垒
export type BarrierKey =
  | 'professional' | 'portfolio' | 'experience' | 'cognition'
  | 'communication' | 'business' | 'resource' | 'relationship' | 'execution'
export type Barriers = Record<BarrierKey, number>

// 职业资本
export type CapitalKey =
  | 'professional' | 'skill' | 'portfolio' | 'network'
  | 'industry' | 'business' | 'brand' | 'financial'
export type Capital = Record<CapitalKey, number>

// 可迁移能力
export type TransferableKey =
  | 'problemDef' | 'creativity' | 'aesthetic' | 'complexInfo'
  | 'humanMind' | 'communication' | 'negotiation' | 'sales'
  | 'resourceIntegration' | 'aiCollaboration' | 'projectDelivery' | 'businessJudgment'
export type Transferable = Record<TransferableKey, number>

export interface Career {
  id: string
  name: string
  category: string
  tier: 1 | 2 | 3
  ideal: {
    riasec: Partial<RIASEC>
    abilities: Partial<Abilities>
    values: Partial<Values>
    workStyle?: Partial<WorkStyle>
    peFit?: Partial<PEFit>
  }
  reality: {
    minEdu: string
    cities: string[]
    incomeRange: string
    intensity: string
    aiImpact: string
    future: string
  }
  coreSkills: string[]
  entry: string
  tools: string[]
  matchReason: string
  risk: string
  // 战略层数据
  trend: CareerTrend
  barriers: Barriers
  transferable: Transferable[]
  // 反向职业分析
  reverseRisk: string[]
  // 多路径
  paths: CareerPath[]
  // 可能后悔
  regretIfChoose: string
  regretIfNotChoose: string
}

export interface CareerPath {
  type: '稳健' | '平衡' | '高风险高回报'
  income: string
  growth: string
  risk: string
  learningCost: string
  resourceNeed: string
  entryDifficulty: string
  longTermCeiling: string
  steps: string[]
}

export interface Job {
  id: string
  company: string
  position: string
  city: string
  edu: string
  experience: string
  salary: string
  skills: string[]
  postedAt: string
  link: string
  careerId: string
}

export interface RoadmapStep {
  stage: string
  title: string
  detail: string
}

// 收入目标模拟
export interface IncomeSimulation {
  target: string
  reachable: boolean
  mainIncome: string
  sideIncome: string
  projectIncome: string
  customers: string
  avgTicket: string
  deliveryCost: string
  profitMargin: string
  timeCost: string
  gap: string
  note: string
}

// 现实审计：目标中的矛盾
export interface RealityConflict {
  dimension: string
  conflict: string
  resolution: string
}

// 动态职业雷达
export interface RadarSnapshot {
  date: string
  careerTrend: number
  ability: number
  market: number
  income: number
  interest: number
  aiTech: number
}
