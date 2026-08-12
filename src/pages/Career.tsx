import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight, ArrowLeft, ChevronDown, ChevronUp, AlertTriangle, Sparkles,
  ShieldAlert, ShieldCheck, HelpCircle, Radar, XCircle, CheckCircle2
} from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import { computeProfile, matchCareers, recommendTools } from '../lib/analysis'
import type { CareerMatch } from '../lib/analysis'
import { buildCareerStrategy } from '../lib/strategy'
import type { BasicInfo, ProfileScores } from '../types'
import { Card, Chip, EmptyState } from '../components/ui'

const tierMeta: Record<number, { label: string; tone: 'green' | 'accent' | 'amber'; desc: string }> = {
  1: { label: '第一梯队 · 高度匹配', tone: 'green', desc: '兴趣、能力与现实条件都比较契合' },
  2: { label: '第二梯队 · 适合培养', tone: 'accent', desc: '有潜力，需要补齐部分能力或现实条件' },
  3: { label: '第三梯队 · 兴趣高但门槛较高', tone: 'amber', desc: '兴趣匹配，但现实门槛或风险较大' }
}

// 交叉验证标签样式
const VALIDATION_META: Record<CareerMatch['validationLabel'], { tone: 'green' | 'accent' | 'amber' | 'red'; icon: typeof Sparkles; desc: string }> = {
  '优先发展方向': { tone: 'green', icon: ShieldCheck, desc: '兴趣 + 能力 + 现实条件多维度都契合' },
  '兴趣型选择': { tone: 'amber', icon: Sparkles, desc: '兴趣匹配，但能力或现实条件需要补齐' },
  '潜力型选择': { tone: 'accent', icon: HelpCircle, desc: '能力与市场好，但兴趣可能需要培养' },
  '不推荐': { tone: 'red', icon: XCircle, desc: '多维度匹配度较低' }
}

const CONFIDENCE_LABEL: Record<'high' | 'medium' | 'low', string> = {
  high: '高',
  medium: '中',
  low: '低'
}

export default function Career() {
  const nav = useNavigate()
  const answers = useAppStore((s) => s.answers)
  const basicInfo = useAppStore((s) => s.basicInfo)

  if (answers.length < 4) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10">
        <EmptyState
          title="还没有职业推荐"
          desc="完成 AI 情境式访谈后，这里会显示分梯队的职业匹配。"
          action={<button className="btn-accent" onClick={() => nav('/chat')}>去访谈 <ArrowRight size={16} /></button>}
        />
      </div>
    )
  }

  const { scores } = computeProfile(answers)
  const matches = matchCareers(scores, basicInfo)

  const tiers: (1 | 2 | 3)[] = [1, 2, 3]
  const notRecommended = matches.filter((m) => m.tier === 0)

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <button onClick={() => nav(-1)} className="text-sm text-ink-400 hover:text-ink-700 mb-4 inline-flex items-center gap-1">
        <ArrowLeft size={15} /> 返回
      </button>
      <div className="mb-8">
        <Chip tone="accent"><Sparkles size={12} /> 职业推荐</Chip>
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-ink-900 mt-3">职业推荐结果</h1>
        <p className="text-ink-400 mt-2 text-sm max-w-xl">
          我们不只推荐一个职业。下面按匹配梯队展示，每个职业都标注了交叉验证类型与潜在风险——不是命运，而是参考。
        </p>
      </div>

      {/* 交叉验证说明 */}
      <Card className="mb-6 bg-ink-50/40">
        <div className="text-xs text-ink-400 mb-2">关于推荐的科学性</div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
          {(Object.keys(VALIDATION_META) as CareerMatch['validationLabel'][]).map((k) => {
            const m = VALIDATION_META[k]
            return (
              <div key={k} className="rounded-lg bg-white px-2 py-1.5">
                <div className="text-ink-700 font-medium">{k}</div>
                <div className="text-ink-400 text-[10px] leading-tight mt-0.5">{m.desc}</div>
              </div>
            )
          })}
        </div>
        <p className="text-[11px] text-ink-400 mt-2 leading-relaxed">
          每个职业必须通过兴趣 + 能力 + 现实条件 + 价值观的多维度交叉验证才能进入"优先发展方向"。
        </p>
      </Card>

      {tiers.map((t) => {
        const list = matches.filter((m) => m.tier === t)
        if (list.length === 0) return null
        const meta = tierMeta[t]
        return (
          <div key={t} className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              <Chip tone={meta.tone}>{meta.label}</Chip>
              <span className="text-xs text-ink-400">{meta.desc}</span>
            </div>
            <div className="space-y-3">
              {list.map((m) => <CareerCard key={m.career.id} m={m} scores={scores} basicInfo={basicInfo} />)}
            </div>
          </div>
        )
      })}

      {notRecommended.length > 0 && (
        <Card className="bg-rose-50/40">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle size={16} className="text-rose-500" />
            <span className="font-medium text-ink-800">不推荐长期发展</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {notRecommended.map((m) => (
              <span key={m.career.id} className="chip bg-white text-ink-500 border border-rose-100">
                {m.career.name} · {m.overall}%
              </span>
            ))}
          </div>
          <p className="text-xs text-ink-400 mt-3">这些方向与你的兴趣或现实条件差距较大，作为排除项列出，帮助你聚焦。</p>
        </Card>
      )}
    </div>
  )
}

function CareerCard({ m, scores, basicInfo }: { m: CareerMatch; scores: ProfileScores; basicInfo: BasicInfo | null }) {
  const nav = useNavigate()
  const [open, setOpen] = useState(false)
  const tools = recommendTools(m.career)

  // 战略分析（仅展开时计算）
  const strategy = open ? buildCareerStrategy(m.career, scores, basicInfo) : null

  const valMeta = VALIDATION_META[m.validationLabel]
  const ValIcon = valMeta.icon

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-lg font-semibold text-ink-900">{m.career.name}</h3>
            <span className="chip bg-ink-100 text-ink-500">{m.career.category}</span>
          </div>
          <div className="flex items-center gap-1.5 mt-2 flex-wrap">
            <Chip tone={valMeta.tone}>
              <ValIcon size={11} className="inline mr-0.5" />
              {m.validationLabel}
            </Chip>
            <Chip tone="ghost">证据置信度：{CONFIDENCE_LABEL[m.evidenceConfidence]}</Chip>
            {m.evidenceConfidence === 'low' && (
              <span className="text-[10px] text-amber-500">数据较少，建议继续访谈</span>
            )}
          </div>
          <p className="text-sm text-ink-500 mt-2 leading-relaxed">{m.career.matchReason}</p>
        </div>
        <div className="text-right shrink-0">
          <div className="text-2xl font-semibold gradient-text">{m.overall}%</div>
          <div className="text-[11px] text-ink-400">匹配度</div>
        </div>
      </div>

      {/* 三维匹配 */}
      <div className="grid grid-cols-3 gap-2 mt-4">
        <MiniStat label="兴趣匹配" value={m.interestMatch} color="bg-violet-400" />
        <MiniStat label="能力匹配" value={m.abilityMatch} color="bg-sky-400" />
        <MiniStat label="现实匹配" value={m.realityMatch} color="bg-emerald-400" />
      </div>

      <div className="flex items-center gap-2 mt-4 flex-wrap">
        <button onClick={() => setOpen((o) => !o)} className="text-sm text-accent-deep inline-flex items-center gap-1 hover:underline">
          {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />} {open ? '收起详情' : '展开详情'}
        </button>
        <button
          onClick={() => nav('/strategy')}
          className="text-sm text-accent-deep inline-flex items-center gap-1 hover:underline ml-auto"
        >
          <Radar size={13} /> 查看完整战略分析 <ArrowRight size={13} />
        </button>
      </div>

      {open && strategy && (
        <div className="mt-4 pt-4 border-t border-ink-100 space-y-4 animate-fadeup">
          <Detail label="适合你的原因" value={m.career.matchReason} />
          {m.reason !== m.career.matchReason && <Detail label="现实条件提示" value={m.reason} />}
          <Detail label="入门要求" value={m.career.entry} />
          <Detail label="学历要求" value={m.career.reality.minEdu} />
          <Detail label="收入区间" value={m.career.reality.incomeRange} />
          <Detail label="工作强度" value={m.career.reality.intensity} />
          <Detail label="AI 影响" value={m.career.reality.aiImpact} />
          <Detail label="未来发展" value={m.career.reality.future} />
          <Detail label="核心城市" value={m.career.reality.cities.join('、')} />

          <div>
            <div className="text-xs text-ink-400 mb-2">核心能力</div>
            <div className="flex flex-wrap gap-1.5">
              {m.career.coreSkills.map((s) => <span key={s} className="chip bg-accent/10 text-accent-deep">{s}</span>)}
            </div>
          </div>

          {tools.length > 0 && (
            <div>
              <div className="text-xs text-ink-400 mb-2">推荐学习工具</div>
              <div className="flex flex-wrap gap-1.5">
                {tools.map((t) => <span key={t.name} className="chip bg-ink-100 text-ink-600">{t.name}</span>)}
              </div>
            </div>
          )}

          {/* 反向职业分析 */}
          <div className="rounded-xl border border-amber-100 bg-amber-50/40 p-3">
            <div className="flex items-center gap-2 mb-2">
              <ShieldAlert size={14} className="text-amber-500" />
              <span className="text-sm font-medium text-ink-800">为什么你可能不适合</span>
            </div>
            <ul className="space-y-1.5">
              {strategy.reverseRisks.map((r, i) => (
                <li key={i} className="text-xs text-ink-600 flex items-start gap-1.5">
                  <XCircle size={11} className="text-amber-500 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{r}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 你可能会后悔什么 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <div className="rounded-xl border border-rose-100 bg-rose-50/30 p-3">
              <div className="text-[11px] text-rose-500 font-medium mb-1">如果选择，你可能后悔</div>
              <div className="text-xs text-ink-700 leading-relaxed">{m.career.regretIfChoose}</div>
            </div>
            <div className="rounded-xl border border-ink-100 bg-ink-50/40 p-3">
              <div className="text-[11px] text-ink-400 font-medium mb-1">如果不选择，你可能失去</div>
              <div className="text-xs text-ink-700 leading-relaxed">{m.career.regretIfNotChoose}</div>
            </div>
          </div>

          {/* 现实审计 */}
          {strategy.realityConflicts.length > 0 && (
            <div className="rounded-xl border border-ink-100 p-3">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle size={13} className="text-amber-500" />
                <span className="text-sm font-medium text-ink-800">你的目标中存在的矛盾</span>
              </div>
              <ul className="space-y-1.5">
                {strategy.realityConflicts.slice(0, 3).map((c, i) => (
                  <li key={i} className="text-xs text-ink-600">
                    <span className="font-medium text-ink-800">{c.dimension}：</span>{c.conflict}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 提示 */}
          <div className="rounded-xl bg-accent/[0.04] border border-accent/10 p-3 text-xs text-ink-500">
            <CheckCircle2 size={12} className="inline text-accent-deep mr-1" />
            这不是命运式结论。建议把推荐视为"值得尝试的方向"，进入 <button onClick={() => nav('/strategy')} className="text-accent-deep underline">战略分析</button> 查看完整的多路径规划与壁垒分析。
          </div>
        </div>
      )}
    </div>
  )
}

function MiniStat({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="rounded-xl bg-ink-50 px-3 py-2.5">
      <div className="text-[11px] text-ink-400">{label}</div>
      <div className="text-base font-semibold text-ink-900">{value}%</div>
      <div className="h-1 rounded-full bg-ink-100 mt-1 overflow-hidden">
        <div className={`h-full ${color}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs text-ink-400 mb-1">{label}</div>
      <div className="text-sm text-ink-700 leading-relaxed">{value}</div>
    </div>
  )
}
