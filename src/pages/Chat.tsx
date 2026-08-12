import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Sparkles, Send, RotateCcw, Check, ArrowRight, ChevronDown, ChevronUp,
  ArrowUp, ArrowDown, AlertCircle, Lightbulb, Target
} from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import type { Answer, ScenarioQuestion, InteractionMode } from '../types'
import {
  pickFollowUp, pickNextQuestion, shouldShowFeedback, canGenerateProfile, OPENING,
  allScenarioMap
} from '../lib/conversation'
import { stageFeedback, confidence, SCIENCE_LABELS } from '../lib/analysis'
import { Chip } from '../components/ui'

type Phase = 'question' | 'feedback' | 'done'

// 交互模式徽标文案
const MODE_LABEL: Record<InteractionMode, string> = {
  choice: '情境选择',
  multi: '多选',
  either: '二选一',
  rank: '排序',
  microTask: '微型创作',
  freeText: '自由回答',
  valueConflict: '价值冲突'
}

export default function Chat() {
  const nav = useNavigate()
  const answers = useAppStore((s) => s.answers)
  const addAnswer = useAppStore((s) => s.addAnswer)
  const updateLastAnswer = useAppStore((s) => s.updateLastAnswer)
  const removeAnswerAt = useAppStore((s) => s.removeAnswerAt)
  const basicInfo = useAppStore((s) => s.basicInfo)
  const setProfileGenerated = useAppStore((s) => s.setProfileGenerated)

  const [current, setCurrent] = useState<{ question: ScenarioQuestion; isFollowUp: boolean } | null>(null)
  const [phase, setPhase] = useState<Phase>('question')
  const [selected, setSelected] = useState<string[]>([])
  const [freeText, setFreeText] = useState('')
  const [rankOrder, setRankOrder] = useState<string[]>([])
  const [shownFeedbackMilestones, setShownFeedbackMilestones] = useState<number>(0)
  const scrollRef = useRef<HTMLDivElement>(null)

  const conf = useMemo(() => confidence(answers), [answers])
  const feedback = useMemo(() => (phase === 'feedback' ? stageFeedback(answers) : null), [phase, answers])

  // 初始化 / 每当 answers 变化时决定下一步
  useEffect(() => {
    // 如果当前正在回答某题或正在显示反馈，不自动推进
    if (current || phase === 'feedback') return
    // 检查是否到了反馈节点且尚未展示
    if (shouldShowFeedback(answers) && answers.length !== shownFeedbackMilestones) {
      setPhase('feedback')
      setShownFeedbackMilestones(answers.length)
      return
    }
    // 选择下一题
    const next = pickNextQuestion(answers)
    if (next) {
      setCurrent({ question: next, isFollowUp: false })
      setSelected([])
      setFreeText('')
      // 排序题初始顺序 = 原选项顺序
      setRankOrder(next.options.map((o) => o.id))
      setPhase('question')
    } else {
      setPhase('done')
    }
  }, [answers, current, phase, shownFeedbackMilestones])

  // 提交后滚动到底部
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [answers.length, current, phase])

  const toggleOption = (id: string) => {
    if (!current) return
    const mode = current.question.mode || 'choice'
    // 二选一 / 单选 / 微型任务 / 价值冲突：单选
    if (mode === 'either' || mode === 'valueConflict' || mode === 'microTask' || mode === 'freeText') {
      setSelected([id])
      return
    }
    if (current.question.allowMulti) {
      setSelected((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))
    } else {
      setSelected([id])
    }
  }

  // 排序题：上移
  const moveUp = (id: string) => {
    setRankOrder((p) => {
      const i = p.indexOf(id)
      if (i <= 0) return p
      const arr = [...p]
      ;[arr[i - 1], arr[i]] = [arr[i], arr[i - 1]]
      return arr
    })
  }
  // 排序题：下移
  const moveDown = (id: string) => {
    setRankOrder((p) => {
      const i = p.indexOf(id)
      if (i < 0 || i >= p.length - 1) return p
      const arr = [...p]
      ;[arr[i + 1], arr[i]] = [arr[i], arr[i + 1]]
      return arr
    })
  }

  const submit = () => {
    if (!current) return
    const mode = current.question.mode || 'choice'
    // 排序题：用 rankOrder 作为选择
    let optionIds = selected
    if (mode === 'rank') {
      optionIds = rankOrder
    }
    if (optionIds.length === 0 && !freeText.trim()) return
    const base: Answer = {
      questionId: current.question.id,
      optionIds,
      freeText: freeText.trim() || undefined,
      rankOrder: mode === 'rank' ? rankOrder : undefined,
      timestamp: Date.now()
    }

    if (current.isFollowUp) {
      // 把追问结果附加到上一条主回答
      updateLastAnswer({
        ...answers[answers.length - 1],
        followUp: { questionId: current.question.id, optionIds, freeText: freeText.trim() || undefined }
      })
      setCurrent(null)
      return
    }

    // 主问题：先存入
    addAnswer(base)
    // 检查是否触发追问；若有则立即设为当前题（避免与自动推进 effect 竞争）
    const fu = pickFollowUp(current.question, base)
    if (fu) {
      setCurrent({ question: fu, isFollowUp: true })
      setSelected([])
      setFreeText('')
      setRankOrder(fu.options.map((o) => o.id))
    } else {
      setCurrent(null)
    }
  }

  const continueAfterFeedback = () => {
    setPhase('question')
    const next = pickNextQuestion(answers)
    if (next) setCurrent({ question: next, isFollowUp: false })
    else setPhase('done')
  }

  const restartFrom = (index: number) => {
    const target = answers[index]
    removeAnswerAt(index)
    const toRemove = answers.length - 1 - index
    for (let i = 0; i < toRemove; i++) {
      removeAnswerAt(index)
    }
    const q = allScenarioMap[target.questionId]
    setCurrent({ question: q, isFollowUp: false })
    setSelected([])
    setFreeText('')
    setRankOrder(q.options.map((o) => o.id))
    setPhase('question')
  }

  const generate = () => {
    setProfileGenerated(true)
    nav('/profile')
  }

  const remaining = Math.max(0, 12 - answers.length)
  const canFinish = canGenerateProfile(answers)

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)] md:h-[calc(100vh-3.5rem)]">
      {/* 顶部状态条 */}
      <div className="border-b border-black/[0.06] bg-white/60 glass">
        <div className="mx-auto max-w-2xl px-4 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent-soft to-accent-deep grid place-items-center">
              <Sparkles size={14} className="text-white" />
            </div>
            <div>
              <div className="text-sm font-medium text-ink-900">AI 职业访谈</div>
              <div className="text-[11px] text-ink-400">已答 {answers.length} 题 · 置信度 {conf}%</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {canFinish ? (
              <button className="btn-accent px-4 py-2 text-xs" onClick={generate}>
                生成职业画像 <ArrowRight size={14} />
              </button>
            ) : (
              <span className="text-[11px] text-ink-400">还需约 {remaining} 题</span>
            )}
          </div>
        </div>
        {/* 置信度进度条 */}
        <div className="h-0.5 bg-ink-100">
          <div className="h-full bg-gradient-to-r from-accent-soft to-accent-deep transition-all" style={{ width: `${conf}%` }} />
        </div>
      </div>

      {/* 基础信息缺失提醒 */}
      {!basicInfo && (
        <div className="mx-auto max-w-2xl w-full px-4 pt-3">
          <button onClick={() => nav('/basic-info')} className="w-full card p-3 flex items-center gap-2 text-left">
            <AlertCircle size={16} className="text-amber-500 shrink-0" />
            <span className="text-sm text-ink-600 flex-1">建议先填写基础信息，以便更准确地进行现实匹配</span>
            <ArrowRight size={14} className="text-ink-400" />
          </button>
        </div>
      )}

      {/* 对话区 */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-2xl px-4 py-6 space-y-5">
          {/* 开场白 */}
          <AiBubble>
            <p className="text-ink-700 leading-relaxed">{OPENING}</p>
          </AiBubble>

          {/* 历史回答 */}
          {answers.map((a, i) => (
            <HistoryBlock key={i} index={i} answer={a} onRestart={restartFrom} />
          ))}

          {/* 当前问题 */}
          {current && phase === 'question' && (
            <div className="animate-fadeup">
              <AiBubble>
                <QuestionCard
                  question={current.question}
                  isFollowUp={current.isFollowUp}
                  selected={selected}
                  onToggle={toggleOption}
                  freeText={freeText}
                  onFreeText={setFreeText}
                  rankOrder={rankOrder}
                  onMoveUp={moveUp}
                  onMoveDown={moveDown}
                />
              </AiBubble>
              <div className="mt-3 flex items-center justify-end gap-2">
                <span className="text-xs text-ink-400">
                  {modeHint(current.question)}
                </span>
                <button
                  className="btn-primary px-4 py-2"
                  disabled={!canSubmit(current.question, selected, rankOrder, freeText)}
                  onClick={submit}
                >
                  {current.isFollowUp ? '提交追问' : '提交回答'} <Send size={14} />
                </button>
              </div>
            </div>
          )}

          {/* 阶段反馈 */}
          {phase === 'feedback' && feedback && (
            <div className="animate-pop">
              <div className="card p-5 border-accent/20 bg-gradient-to-br from-accent/[0.04] to-transparent">
                <div className="flex items-center gap-2 mb-3">
                  <Chip tone="accent"><Sparkles size={12} /> 阶段反馈</Chip>
                  <span className="text-xs text-ink-400">已完成 {answers.length} 题</span>
                </div>
                <p className="text-sm text-ink-700 mb-3">目前我们已经发现一些比较稳定的行为模式：</p>
                <ul className="space-y-2 mb-4">
                  {feedback.summary.map((s, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-ink-700">
                      <span className="w-5 h-5 rounded-full bg-accent/10 text-accent-deep text-[11px] grid place-items-center shrink-0 mt-0.5">{i + 1}</span>
                      {s}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between rounded-xl bg-white/60 px-4 py-3">
                  <div>
                    <div className="text-xs text-ink-400">当前职业画像置信度</div>
                    <div className="text-lg font-semibold text-ink-900">{feedback.confidence}%</div>
                  </div>
                  <div className="text-right text-xs text-ink-500 max-w-[55%]">{feedback.nextHint}</div>
                </div>
                <button className="btn-accent w-full mt-4" onClick={continueAfterFeedback}>
                  继续探索 <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* 完成 */}
          {phase === 'done' && !current && (
            <div className="card p-6 text-center">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 grid place-items-center mx-auto mb-3">
                <Check size={22} />
              </div>
              <div className="font-semibold text-ink-900">题库已探索完毕</div>
              <p className="text-sm text-ink-400 mt-1">已经收集到足够信息，可以生成你的职业画像了。</p>
              <button className="btn-accent mt-4" onClick={generate}>生成职业画像 <ArrowRight size={16} /></button>
            </div>
          )}

          {/* 底部留白 */}
          <div className="h-4" />
        </div>
      </div>
    </div>
  )
}

// 模式提示
function modeHint(q: ScenarioQuestion): string {
  const mode = q.mode || 'choice'
  switch (mode) {
    case 'multi': return '可多选' + (q.allowFree ? ' · 可补充文字' : '')
    case 'either': return '二选一' + (q.allowFree ? ' · 可补充理由' : '')
    case 'rank': return `按你最在意 → 最不在意排序（共 ${q.options.length} 项）`
    case 'microTask': return '微型任务 · 不评分，看你思路'
    case 'valueConflict': return '价值冲突 · 选你真实倾向'
    case 'freeText': return '自由回答'
    default: return q.allowMulti ? '可多选' : '单选' + (q.allowFree ? ' · 可补充文字' : '')
  }
}

// 是否可提交
function canSubmit(q: ScenarioQuestion, selected: string[], rankOrder: string[], freeText: string): boolean {
  const mode = q.mode || 'choice'
  if (mode === 'rank') return rankOrder.length >= (q.rankMin || q.options.length)
  if (mode === 'freeText') return freeText.trim().length > 0
  if (mode === 'microTask') return selected.length > 0 || freeText.trim().length > 0
  return selected.length > 0 || freeText.trim().length > 0
}

function AiBubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-2.5">
      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent-soft to-accent-deep grid place-items-center shrink-0 shadow-[0_6px_16px_-6px_rgba(79,70,229,.5)]">
        <Sparkles size={14} className="text-white" />
      </div>
      <div className="flex-1 min-w-0 card p-4">{children}</div>
    </div>
  )
}

function QuestionCard({
  question, isFollowUp, selected, onToggle, freeText, onFreeText, rankOrder, onMoveUp, onMoveDown
}: {
  question: ScenarioQuestion
  isFollowUp: boolean
  selected: string[]
  onToggle: (id: string) => void
  freeText: string
  onFreeText: (v: string) => void
  rankOrder: string[]
  onMoveUp: (id: string) => void
  onMoveDown: (id: string) => void
}) {
  const [showFree, setShowFree] = useState(false)
  const mode = question.mode || 'choice'
  const modeLabel = MODE_LABEL[mode]
  const scienceLabel = question.science ? SCIENCE_LABELS[question.science] : ''

  return (
    <div>
      <div className="flex items-center gap-2 mb-3 flex-wrap">
        <Chip tone={isFollowUp ? 'accent' : 'default'}>{isFollowUp ? '追问' : question.category}</Chip>
        <Chip tone="ghost">{modeLabel}</Chip>
        {scienceLabel && (
          <span className="text-[10px] text-ink-400 inline-flex items-center gap-1">
            <Lightbulb size={10} /> {scienceLabel}
          </span>
        )}
      </div>
      <p className="text-sm text-ink-500 leading-relaxed mb-1">{question.scene}</p>
      <p className="text-base font-medium text-ink-900 mt-2 mb-4">{question.prompt}</p>

      {/* 不同交互模式的渲染 */}
      {mode === 'rank' ? (
        <RankList
          question={question}
          rankOrder={rankOrder}
          onMoveUp={onMoveUp}
          onMoveDown={onMoveDown}
        />
      ) : mode === 'microTask' ? (
        <MicroTaskInput
          question={question}
          freeText={freeText}
          onFreeText={onFreeText}
          selected={selected}
          onToggle={onToggle}
        />
      ) : mode === 'either' || mode === 'valueConflict' ? (
        <EitherOptions
          question={question}
          selected={selected}
          onToggle={onToggle}
          variant={mode}
        />
      ) : (
        <ChoiceOptions
          question={question}
          selected={selected}
          onToggle={onToggle}
        />
      )}

      {/* 自由补充输入（适用于非 microTask / 非 rank 模式）*/}
      {question.allowFree && mode !== 'microTask' && mode !== 'rank' && (
        <div className="mt-3">
          {!showFree && !freeText ? (
            <button onClick={() => setShowFree(true)} className="text-xs text-accent-deep inline-flex items-center gap-1 hover:underline">
              <ChevronDown size={13} /> 用自己的话补充
            </button>
          ) : (
            <div>
              <textarea
                className="input min-h-[72px] resize-none"
                placeholder={question.freeHint || '补充你的真实想法（可选）'}
                value={freeText}
                onChange={(e) => onFreeText(e.target.value)}
              />
              <button onClick={() => { setShowFree(false); onFreeText('') }} className="text-xs text-ink-400 mt-1 inline-flex items-center gap-1">
                <ChevronUp size={13} /> 收起
              </button>
            </div>
          )}
        </div>
      )}

      {/* 微型任务评分维度提示 */}
      {mode === 'microTask' && question.microTaskRubric && (
        <div className="mt-3 flex items-center gap-1.5 flex-wrap">
          <Target size={11} className="text-ink-300" />
          {question.microTaskRubric.map((r) => (
            <span key={r} className="text-[10px] px-2 py-0.5 rounded-full bg-ink-50 text-ink-400">{r}</span>
          ))}
        </div>
      )}
    </div>
  )
}

// 单选 / 多选
function ChoiceOptions({
  question, selected, onToggle
}: {
  question: ScenarioQuestion
  selected: string[]
  onToggle: (id: string) => void
}) {
  return (
    <div className="space-y-2">
      {question.options.map((opt) => {
        const active = selected.includes(opt.id)
        return (
          <button
            key={opt.id}
            onClick={() => onToggle(opt.id)}
            className={`w-full text-left rounded-xl border p-3.5 transition group ${active ? 'border-accent bg-accent/[0.06] shadow-ring' : 'border-ink-100 hover:border-ink-200 hover:bg-ink-50/60'}`}
          >
            <div className="flex items-start gap-3">
              <span className={`w-5 h-5 rounded-md border grid place-items-center shrink-0 mt-0.5 text-[11px] font-medium ${active ? 'border-accent bg-accent text-white' : 'border-ink-200 text-ink-400'}`}>
                {active ? <Check size={12} /> : opt.id}
              </span>
              <div className="flex-1">
                <div className="text-sm font-medium text-ink-900">{opt.label}</div>
                {opt.example && <div className="text-xs text-ink-400 mt-1 leading-relaxed">{opt.example}</div>}
              </div>
            </div>
          </button>
        )
      })}
    </div>
  )
}

// 二选一 / 价值冲突：左右两栏
function EitherOptions({
  question, selected, onToggle, variant
}: {
  question: ScenarioQuestion
  selected: string[]
  onToggle: (id: string) => void
  variant: 'either' | 'valueConflict'
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      {question.options.map((opt) => {
        const active = selected.includes(opt.id)
        const isConflict = variant === 'valueConflict'
        return (
          <button
            key={opt.id}
            onClick={() => onToggle(opt.id)}
            className={`text-left rounded-xl border p-4 transition ${active ? 'border-accent bg-accent/[0.06] shadow-ring' : 'border-ink-100 hover:border-ink-200 hover:bg-ink-50/60'} ${isConflict ? 'relative' : ''}`}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className={`w-6 h-6 rounded-full grid place-items-center text-[11px] font-bold ${active ? 'bg-accent text-white' : 'bg-ink-100 text-ink-500'}`}>
                {opt.id}
              </span>
              {isConflict && <span className="text-[10px] text-amber-500 font-medium">冲突项</span>}
            </div>
            <div className="text-sm font-medium text-ink-900">{opt.label}</div>
            {opt.example && <div className="text-xs text-ink-400 mt-1.5 leading-relaxed">{opt.example}</div>}
          </button>
        )
      })}
    </div>
  )
}

// 排序题：上下移动调整顺序
function RankList({
  question, rankOrder, onMoveUp, onMoveDown
}: {
  question: ScenarioQuestion
  rankOrder: string[]
  onMoveUp: (id: string) => void
  onMoveDown: (id: string) => void
}) {
  const optMap = Object.fromEntries(question.options.map((o) => [o.id, o]))
  return (
    <div className="space-y-2">
      <div className="text-xs text-ink-400 mb-1">↑ 最在意 · ↓ 最不在意（点击上下箭头调整顺序）</div>
      {rankOrder.map((id, i) => {
        const opt = optMap[id]
        if (!opt) return null
        return (
          <div
            key={id}
            className="flex items-center gap-3 rounded-xl border border-ink-100 p-3 bg-white"
          >
            <span className={`w-7 h-7 rounded-full grid place-items-center text-xs font-bold shrink-0 ${i === 0 ? 'bg-accent text-white' : i < 2 ? 'bg-accent/15 text-accent-deep' : 'bg-ink-100 text-ink-500'}`}>
              {i + 1}
            </span>
            <div className="flex-1">
              <div className="text-sm font-medium text-ink-900">{opt.label}</div>
              {opt.example && <div className="text-xs text-ink-400 mt-0.5">{opt.example}</div>}
            </div>
            <div className="flex flex-col gap-0.5">
              <button
                onClick={() => onMoveUp(id)}
                disabled={i === 0}
                className="w-6 h-6 grid place-items-center rounded-md border border-ink-100 text-ink-500 disabled:opacity-30 hover:bg-ink-50"
              >
                <ArrowUp size={13} />
              </button>
              <button
                onClick={() => onMoveDown(id)}
                disabled={i === rankOrder.length - 1}
                className="w-6 h-6 grid place-items-center rounded-md border border-ink-100 text-ink-500 disabled:opacity-30 hover:bg-ink-50"
              >
                <ArrowDown size={13} />
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}

// 微型任务：以自由输入为主 + "我写好了"按钮
function MicroTaskInput({
  question, freeText, onFreeText, selected, onToggle
}: {
  question: ScenarioQuestion
  freeText: string
  onFreeText: (v: string) => void
  selected: string[]
  onToggle: (id: string) => void
}) {
  return (
    <div>
      <textarea
        className="input min-h-[120px] resize-none leading-relaxed"
        placeholder={question.freeHint || '写下你的想法，不需要很长。'}
        value={freeText}
        onChange={(e) => onFreeText(e.target.value)}
        autoFocus
      />
      <div className="mt-2 flex items-center gap-2">
        {question.options.map((opt) => {
          const active = selected.includes(opt.id)
          return (
            <button
              key={opt.id}
              onClick={() => onToggle(opt.id)}
              className={`px-4 py-2 rounded-lg text-sm border transition ${active ? 'border-accent bg-accent text-white' : 'border-ink-200 text-ink-600 hover:bg-ink-50'}`}
            >
              {active ? <Check size={13} className="inline mr-1" /> : null}{opt.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function HistoryBlock({ index, answer, onRestart }: { index: number; answer: Answer; onRestart: (i: number) => void }) {
  const q = allScenarioMap[answer.questionId]
  const [open, setOpen] = useState(false)
  if (!q) return null

  const mode = q.mode || 'choice'
  const optMap = Object.fromEntries(q.options.map((o) => [o.id, o]))

  // 排序题：按 rankOrder 显示
  const orderedIds = mode === 'rank' && answer.rankOrder ? answer.rankOrder : answer.optionIds

  return (
    <div className="animate-fadeup">
      <AiBubble>
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <Chip>{q.category}</Chip>
          <Chip tone="ghost">{MODE_LABEL[mode]}</Chip>
          <span className="text-[11px] text-ink-300">第 {index + 1} 题</span>
        </div>
        <p className="text-sm text-ink-500 mb-1">{q.scene}</p>
        <p className="text-sm font-medium text-ink-900 mb-3">{q.prompt}</p>

        {mode === 'rank' ? (
          <div className="flex flex-col gap-1.5">
            {orderedIds.map((id, i) => {
              const opt = optMap[id]
              if (!opt) return null
              return (
                <div key={id} className="flex items-center gap-2 text-sm">
                  <span className={`w-5 h-5 rounded-full grid place-items-center text-[10px] font-bold ${i === 0 ? 'bg-accent text-white' : 'bg-ink-100 text-ink-500'}`}>
                    {i + 1}
                  </span>
                  <span className="text-ink-700">{opt.label}</span>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="flex flex-wrap gap-1.5">
            {answer.optionIds.map((id) => {
              const opt = optMap[id]
              return opt ? <span key={id} className="chip bg-accent/10 text-accent-deep">{opt.label}</span> : null
            })}
          </div>
        )}
        {answer.freeText && <p className="text-sm text-ink-600 mt-2 italic leading-relaxed">"{answer.freeText}"</p>}

        {answer.followUp && <FollowUpHistory answer={answer} />}

        <button onClick={() => setOpen((o) => !o)} className="text-xs text-ink-400 mt-3 inline-flex items-center gap-1 hover:text-ink-700">
          <RotateCcw size={12} /> {open ? '收起' : '重新回答'}
        </button>
        {open && (
          <div className="mt-2 rounded-xl bg-amber-50/60 p-3 text-xs text-ink-500">
            重新回答将从第 {index + 1} 题开始，之后的所有回答会被清除。
            <button onClick={() => onRestart(index)} className="btn-ghost px-3 py-1.5 ml-2 text-xs">确认重答</button>
          </div>
        )}
      </AiBubble>
    </div>
  )
}

function FollowUpHistory({ answer }: { answer: Answer }) {
  const fq = answer.followUp ? allScenarioMap[answer.followUp.questionId] : null
  if (!fq || !answer.followUp) return null
  const labels = answer.followUp.optionIds.map((id) => fq.options.find((o) => o.id === id)?.label).filter(Boolean)
  return (
    <div className="mt-3 pl-3 border-l-2 border-accent/30">
      <div className="text-[11px] text-accent-deep mb-1">追问</div>
      <p className="text-sm text-ink-500 mb-1">{fq.prompt}</p>
      <div className="flex flex-wrap gap-1.5">
        {labels.map((l) => <span key={l} className="chip bg-ink-100 text-ink-600">{l}</span>)}
      </div>
      {answer.followUp.freeText && <p className="text-sm text-ink-600 mt-1.5 italic">"{answer.followUp.freeText}"</p>}
    </div>
  )
}
