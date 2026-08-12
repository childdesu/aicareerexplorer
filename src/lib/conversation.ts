import type { Answer, ScenarioQuestion } from '../types'
import { scenarios, scenarioMap } from '../data/scenarios'
import { advancedScenarios, advancedScenarioMap } from '../data/advancedScenarios'

// 对话引擎：根据已回答情况动态选题 + 触发追问
// 目标是模拟"职业访谈专家"而非固定问卷
// 题库合并：基础情境题 + 进阶多交互模式题（Adaptability / DecisionDiff / PEFit / 微型任务）

// 合并题库：基础题在前，进阶题穿插
export const allScenarios: ScenarioQuestion[] = [...scenarios, ...advancedScenarios]
export const allScenarioMap: Record<string, ScenarioQuestion> = { ...scenarioMap, ...advancedScenarioMap }

export interface ChatTurn {
  role: 'ai' | 'user'
  // AI 的话术（开场白 / 阶段反馈 / 问题引导）
  text?: string
  question?: ScenarioQuestion
  // 用户的回答（结构化）
  answer?: Answer
  // 阶段反馈标记
  feedback?: boolean
}

// 判断某个回答是否应触发追问
export function pickFollowUp(question: ScenarioQuestion, answer: Answer): ScenarioQuestion | null {
  if (!question.followUps || question.followUps.length === 0) return null
  for (const fu of question.followUps) {
    if (fu.triggerOptions && fu.triggerOptions.some((o) => answer.optionIds.includes(o))) {
      return fu.question
    }
    if (fu.triggerKeywords && answer.freeText) {
      const t = answer.freeText.toLowerCase()
      if (fu.triggerKeywords.some((k) => t.includes(k))) return fu.question
    }
  }
  return null
}

// 选择下一个主问题
// 策略：排除已答主问题，优先选择尚未充分覆盖维度、且与用户近期回答相关性高的题
// 题库：基础情境题 + 进阶多交互模式题（每 3–4 题切换一种交互形式，避免"考试感"）
export function pickNextQuestion(answers: Answer[]): ScenarioQuestion | null {
  const answeredIds = new Set(answers.map((a) => a.questionId))
  // 也排除已被作为追问回答的题
  for (const a of answers) {
    if (a.followUp) answeredIds.add(a.followUp.questionId)
  }
  const pool = allScenarios.filter((s) => !answeredIds.has(s.id))
  if (pool.length === 0) return null

  // 计算每个维度当前数据量，优先选覆盖少的维度对应的题
  const dimCount: Record<string, number> = {}
  for (const a of answers) {
    const q = allScenarioMap[a.questionId]
    if (q?.targets) {
      for (const t of q.targets) dimCount[t] = (dimCount[t] || 0) + 1
    }
  }

  // 上一个主问题的交互模式（用于"切换交互形式"的策略）
  const lastMainAnswer = [...answers].reverse().find((a) => a.questionId)
  const lastMode = lastMainAnswer ? allScenarioMap[lastMainAnswer.questionId]?.mode || 'choice' : null

  // 给每道候选题打分：targets 中覆盖越少越好
  const scored = pool.map((q) => {
    let score = 0
    if (q.targets) {
      for (const t of q.targets) {
        score += 1 / (1 + (dimCount[t] || 0))
      }
    }
    // 交互模式切换奖励：如果与上一题不同模式，加分（避免连续相同模式）
    const qMode = q.mode || 'choice'
    if (lastMode && qMode !== lastMode) score += 0.8
    // 进阶题（ Adaptability / DecisionDiff / PEFit / 微型任务）在前期权重略低，避免一上来就问复杂题
    const isAdvanced = q.id.startsWith('q2_')
    if (isAdvanced && answers.length < 3) score -= 0.5
    // 加一点随机性，避免每次顺序完全一致
    score += Math.random() * 0.3
    return { q, score }
  })
  scored.sort((a, b) => b.score - a.score)
  return scored[0].q
}

// 开场白
export const OPENING = '我们开始吧。接下来的问题没有标准答案，也不需要你"表现得好"。请凭直觉选择最接近你真实行为的选项——也可以多选或用自己的话补充。你越真实，结果越准。'

// 阶段反馈出现的节奏：每 5 道有效主问题一次
export function shouldShowFeedback(answers: Answer[]): boolean {
  return answers.length > 0 && answers.length % 5 === 0
}

// 是否可以生成画像（最低题数门槛）
export const MIN_QUESTIONS_FOR_PROFILE = 12

export function canGenerateProfile(answers: Answer[]): boolean {
  return answers.length >= MIN_QUESTIONS_FOR_PROFILE
}
