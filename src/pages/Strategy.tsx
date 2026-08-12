import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft, ArrowRight, Sparkles, TrendingUp, Shield, RefreshCw,
  AlertTriangle, Layers, DollarSign, Scale, Radar, Lightbulb, CheckCircle2, XCircle
} from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import { computeProfile, matchCareers } from '../lib/analysis'
import { careerMap } from '../data/careers'
import {
  buildCareerStrategy, BARRIER_LABELS, CAPITAL_LABELS, TRANSFERABLE_LABELS,
  mockHistoryRadar, type CareerStrategy
} from '../lib/strategy'
import { Card, Chip, EmptyState, Bar } from '../components/ui'
import type { Career } from '../types'

const OUTLOOK_TONE: Record<string, { tone: 'green' | 'accent' | 'amber' | 'red'; label: string }> = {
  '上升': { tone: 'green', label: '上升' },
  '稳定': { tone: 'accent', label: '稳定' },
  '分化': { tone: 'amber', label: '分化' },
  '承压': { tone: 'red', label: '承压' }
}

export default function Strategy() {
  const nav = useNavigate()
  const answers = useAppStore((s) => s.answers)
  const basicInfo = useAppStore((s) => s.basicInfo)

  const matches = useMemo(() => (answers.length >= 4 ? matchCareers(computeProfile(answers).scores, basicInfo) : []), [answers, basicInfo])
  // 默认选第一个 tier=1 或第一个非 0
  const defaultId = matches.find((m) => m.tier === 1)?.career.id || matches.find((m) => m.tier > 0)?.career.id || matches[0]?.career.id
  const [selectedId, setSelectedId] = useState<string | null>(defaultId || null)

  if (answers.length < 4) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10">
        <EmptyState
          title="还没有可分析的职业"
          desc="完成访谈后，这里会显示你的职业战略地图：趋势、壁垒、可迁移能力、反向风险、多路径规划与收入模拟。"
          action={<button className="btn-accent" onClick={() => nav('/chat')}>去访谈 <ArrowRight size={16} /></button>}
        />
      </div>
    )
  }

  const career: Career | undefined = selectedId ? careerMap[selectedId] : undefined

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <button onClick={() => nav(-1)} className="text-sm text-ink-400 hover:text-ink-700 mb-4 inline-flex items-center gap-1">
        <ArrowLeft size={15} /> 返回
      </button>

      <div className="mb-6">
        <Chip tone="accent"><Radar size={12} /> 职业战略引擎</Chip>
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-ink-900 mt-3">职业战略地图</h1>
        <p className="text-ink-400 mt-2 text-sm max-w-xl">
          职业规划不能只回答"你适合什么"。这里会回答：这个职业值得进入吗？未来会怎样变化？你需要建立什么壁垒？如果行业衰退你还能去哪里？
        </p>
      </div>

      {/* 职业选择器 */}
      <Card className="mb-6">
        <div className="text-xs text-ink-400 mb-2">选择要分析的职业</div>
        <div className="flex flex-wrap gap-1.5">
          {matches.filter((m) => m.tier > 0).map((m) => (
            <button
              key={m.career.id}
              onClick={() => setSelectedId(m.career.id)}
              className={`px-3 py-1.5 rounded-lg text-sm border transition ${selectedId === m.career.id ? 'border-accent bg-accent text-white' : 'border-ink-200 text-ink-600 hover:bg-ink-50'}`}
            >
              {m.career.name} · {m.overall}%
            </button>
          ))}
        </div>
      </Card>

      {career ? <StrategyContent career={career} /> : (
        <EmptyState title="请选择一个职业" desc="从上方选择一个职业，开始战略分析。" />
      )}
    </div>
  )
}

function StrategyContent({ career }: { career: Career }) {
  const answers = useAppStore((s) => s.answers)
  const basicInfo = useAppStore((s) => s.basicInfo)
  const { scores } = computeProfile(answers)
  const s: CareerStrategy = useMemo(() => buildCareerStrategy(career, scores, basicInfo), [career, scores, basicInfo])
  const historyRadar = useMemo(() => mockHistoryRadar(career, basicInfo), [career, basicInfo])

  const outlook = OUTLOOK_TONE[s.career.trend.outlook] || OUTLOOK_TONE['稳定']

  return (
    <div className="space-y-6">
      {/* 0. 顶部：综合判断 */}
      <Card>
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl font-semibold text-ink-900">{s.career.name}</h2>
              <Chip tone={outlook.tone}>{outlook.label}</Chip>
              <Chip tone="ghost">证据置信度：{s.career.trend.evidenceConfidence === 'high' ? '高' : s.career.trend.evidenceConfidence === 'medium' ? '中' : '低'}</Chip>
            </div>
            <p className="text-sm text-ink-500 mt-2 leading-relaxed">{s.career.trend.futureTrend}</p>
          </div>
          <div className="text-right shrink-0">
            <div className="text-xs text-ink-400">综合前景</div>
            <div className={`text-3xl font-semibold ${outlook.tone === 'green' ? 'text-emerald-600' : outlook.tone === 'red' ? 'text-rose-500' : 'text-accent-deep'}`}>
              {s.career.trend.outlook}
            </div>
          </div>
        </div>
        <p className="text-xs text-ink-400 mt-3 italic">这不是承诺，而是基于当前可见信号的综合判断。市场和你的能力都会变化，建议定期重测。</p>
      </Card>

      {/* 1. 职业战略雷达 */}
      <Section icon={<Radar size={16} />} title="动态职业雷达" sub="你的方向不是答案，而是一张随你和环境变化而更新的地图">
        <RadarChart snapshot={s.radar} history={historyRadar} />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-4">
          {([
            ['职业趋势', s.radar.careerTrend],
            ['个人能力', s.radar.ability],
            ['市场需求', s.radar.market],
            ['收入匹配', s.radar.income],
            ['兴趣匹配', s.radar.interest],
            ['AI 协同度', s.radar.aiTech]
          ] as const).map(([k, v]) => (
            <div key={k} className="rounded-xl bg-ink-50 px-3 py-2.5">
              <div className="text-[11px] text-ink-400">{k}</div>
              <div className="text-base font-semibold text-ink-900">{v}<span className="text-xs text-ink-400 ml-1">/100</span></div>
              <div className="h-1 rounded-full bg-ink-100 mt-1 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-accent-soft to-accent-deep" style={{ width: `${v}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="text-xs text-ink-400 mt-3">快照日期：{s.radar.date} · 未来随你的能力变化、市场变化、AI 技术变化动态更新</div>
      </Section>

      {/* 2. 职业趋势分析 */}
      <Section icon={<TrendingUp size={16} />} title="职业趋势分析" sub={`不只是"前景很好"——告诉你为什么，以及哪些地方证据不足`}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-3">
          <TrendItem label="当前需求" value={s.career.trend.currentDemand} />
          <TrendItem label="未来 3–5 年趋势" value={s.career.trend.futureTrend} />
          <TrendItem label="行业增长 / 衰退" value={s.career.trend.industryGrowth} />
          <TrendItem label="AI 影响" value={s.career.trend.aiImpact} />
          <TrendItem label="自动化风险" value={s.career.trend.automationRisk} />
          <TrendItem label="新岗位出现可能" value={s.career.trend.newRolesChance} />
          <TrendItem label="薪资变化" value={s.career.trend.salaryChange} />
          <TrendItem label="人才竞争" value={s.career.trend.talentCompetition} />
          <TrendItem label="地域集中度" value={s.career.trend.geoConcentration} />
          <TrendItem label="学历变化" value={s.career.trend.eduChange} />
          <TrendItem label="技能变化" value={s.career.trend.skillChange} />
        </div>
      </Section>

      {/* 3. 职业壁垒分析 */}
      <Section icon={<Shield size={16} />} title="职业壁垒分析" sub="壁垒是别人难以短期复制你的东西。看看你已有 vs. 最该建立哪些">
        <div className="space-y-2">
          {s.priorityBarriers.map((b) => (
            <div key={b.key} className="flex items-center gap-3">
              <div className="w-24 shrink-0 text-sm text-ink-600 text-right">{b.label}</div>
              <div className="flex-1">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div
                      key={i}
                      className={`flex-1 h-2 rounded-sm ${i < b.current ? 'bg-accent' : 'bg-ink-100'}`}
                    />
                  ))}
                  <span className="text-[10px] text-ink-400 ml-2 shrink-0">{b.current}/{b.target}</span>
                </div>
                {b.gap > 0 && (
                  <div className="text-[11px] text-amber-500 mt-0.5">缺口 +{b.gap} · 最应建立</div>
                )}
                {b.gap === 0 && (
                  <div className="text-[11px] text-emerald-500 mt-0.5">已达标</div>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-xl bg-accent/[0.04] border border-accent/10 p-3 text-sm text-ink-600">
          <Lightbulb size={14} className="inline text-accent-deep mr-1" />
          优先建立：<b>{s.priorityBarriers[0]?.label}</b>——这是该职业最稀缺的护城河。
        </div>
      </Section>

      {/* 4. 可迁移能力（抗变化能力） */}
      <Section icon={<RefreshCw size={16} />} title="抗变化能力 · 可迁移能力" sub="如果这个行业衰退，你还能去哪里？这些能力可以跨行业带走">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2">
          {s.transferable.map((t) => (
            <div key={t.key} className="flex items-center gap-2">
              <div className="flex-1">
                <Bar label={t.label} value={t.level * 20} color={t.relevance === 'high' ? 'bg-accent' : t.relevance === 'medium' ? 'bg-sky-400' : 'bg-ink-300'} />
              </div>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full shrink-0 ${t.relevance === 'high' ? 'bg-accent/10 text-accent-deep' : t.relevance === 'medium' ? 'bg-sky-50 text-sky-600' : 'bg-ink-100 text-ink-400'}`}>
                {t.relevance === 'high' ? '高相关' : t.relevance === 'medium' ? '中相关' : '低相关'}
              </span>
            </div>
          ))}
        </div>
      </Section>

      {/* 5. 反向职业分析 */}
      <Section icon={<AlertTriangle size={16} />} title="反向职业分析 · 为什么你可能不适合" sub="最诚实的建议，是告诉你哪里会卡住">
        <ul className="space-y-2">
          {s.reverseRisks.map((r, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-ink-700 bg-amber-50/40 rounded-xl p-3">
              <XCircle size={14} className="text-amber-500 shrink-0 mt-0.5" />
              <span className="leading-relaxed">{r}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* 6. 职业资本分析 */}
      <Section icon={<Layers size={16} />} title="职业资本分析" sub="你最该积累哪一种资本？不要同时培养所有能力">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
          {(Object.keys(CAPITAL_LABELS) as (keyof typeof CAPITAL_LABELS)[]).map((k) => {
            const v = s.userCapital[k]
            return (
              <div key={k} className="rounded-xl bg-ink-50 px-3 py-2.5">
                <div className="text-[11px] text-ink-400">{CAPITAL_LABELS[k]}</div>
                <div className="text-base font-semibold text-ink-900">{v}<span className="text-xs text-ink-400">/5</span></div>
                <div className="h-1 rounded-full bg-ink-100 mt-1 overflow-hidden">
                  <div className="h-full bg-accent" style={{ width: `${(v / 5) * 100}%` }} />
                </div>
              </div>
            )
          })}
        </div>
        <div className="rounded-xl bg-accent/[0.04] border border-accent/10 p-3 text-sm">
          <div className="flex items-center gap-2 mb-1">
            <CheckCircle2 size={14} className="text-accent-deep" />
            <span className="font-medium text-ink-800">现在最该积累：{s.priorityCapital.label}</span>
          </div>
          <p className="text-ink-600 leading-relaxed">{s.priorityCapital.reason}</p>
          <p className="text-xs text-ink-400 mt-2">当前水平：{s.priorityCapital.current}/5</p>
        </div>
      </Section>

      {/* 7. 多路径职业规划 */}
      <Section icon={<Scale size={16} />} title="多路径职业规划" sub="不只一条路。看看稳健 / 平衡 / 高风险高回报三条路线分别意味着什么">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {s.paths.map((p, i) => (
            <div key={i} className={`rounded-2xl border p-4 ${p.type === '稳健' ? 'border-emerald-100 bg-emerald-50/30' : p.type === '平衡' ? 'border-accent/20 bg-accent/[0.04]' : 'border-amber-200 bg-amber-50/30'}`}>
              <div className="flex items-center justify-between mb-2">
                <Chip tone={p.type === '稳健' ? 'green' : p.type === '平衡' ? 'accent' : 'amber'}>{p.type}</Chip>
              </div>
              <div className="text-xs text-ink-400">收入</div>
              <div className="text-sm font-medium text-ink-800 mb-2">{p.income}</div>
              <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                <PathStat label="成长" value={p.growth} />
                <PathStat label="风险" value={p.risk} />
                <PathStat label="学习成本" value={p.learningCost} />
                <PathStat label="资源要求" value={p.resourceNeed} />
                <PathStat label="进入难度" value={p.entryDifficulty} />
              </div>
              <div className="text-[11px] text-ink-400 mt-2">长期上限</div>
              <div className="text-sm text-ink-700">{p.longTermCeiling}</div>
              <div className="mt-3 pt-2 border-t border-ink-100/60">
                <div className="text-[11px] text-ink-400 mb-1">关键步骤</div>
                <ol className="space-y-1">
                  {p.steps.map((step, j) => (
                    <li key={j} className="text-[11px] text-ink-600 flex gap-1.5">
                      <span className="text-ink-300 shrink-0">{j + 1}.</span>{step}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 8. 收入目标模拟 */}
      {s.incomeSim && (
        <Section icon={<DollarSign size={16} />} title="收入目标模拟" sub={`把"3 年 100 万"这种目标拆解成可操作的数字`}>
          <div className="rounded-2xl bg-gradient-to-br from-accent/[0.04] to-transparent border border-accent/10 p-4">
            <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
              <div>
                <div className="text-xs text-ink-400">你的目标</div>
                <div className="text-lg font-semibold text-ink-900">{s.incomeSim.target}</div>
              </div>
              <Chip tone={s.incomeSim.reachable ? 'green' : 'amber'}>
                {s.incomeSim.reachable ? '可达' : '有挑战'}
              </Chip>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-3">
              <IncomeRow label="主业收入" value={s.incomeSim.mainIncome} />
              <IncomeRow label="副业收入" value={s.incomeSim.sideIncome} />
              <IncomeRow label="项目收入" value={s.incomeSim.projectIncome} />
              <IncomeRow label="客户数 / 年" value={s.incomeSim.customers} />
              <IncomeRow label="客单价" value={s.incomeSim.avgTicket} />
              <IncomeRow label="交付成本" value={s.incomeSim.deliveryCost} />
              <IncomeRow label="利润率" value={s.incomeSim.profitMargin} />
              <IncomeRow label="时间成本" value={s.incomeSim.timeCost} />
            </div>
            <div className={`rounded-xl p-3 text-sm ${s.incomeSim.reachable ? 'bg-emerald-50/60 text-emerald-700' : 'bg-amber-50/60 text-amber-700'}`}>
              {s.incomeSim.gap}
            </div>
            <div className="text-[11px] text-ink-400 mt-2 italic">{s.incomeSim.note}</div>
          </div>
        </Section>
      )}

      {/* 9. 现实审计 */}
      <Section icon={<Scale size={16} />} title="职业现实审计 · 你的目标中存在的矛盾" sub="帮助你选择真正愿意承担的代价">
        <div className="space-y-3">
          {s.realityConflicts.map((c, i) => (
            <div key={i} className="rounded-xl border border-ink-100 p-3">
              <div className="flex items-center gap-2 mb-1">
                <AlertTriangle size={13} className="text-amber-500" />
                <span className="text-sm font-medium text-ink-800">{c.dimension}</span>
              </div>
              <div className="text-sm text-ink-600 mb-1.5">{c.conflict}</div>
              <div className="text-xs text-accent-deep bg-accent/[0.04] rounded-lg p-2">
                <Lightbulb size={11} className="inline mr-1" />
                {c.resolution}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 10. 你可能会后悔什么 */}
      <Section icon={<Sparkles size={16} />} title="你可能会后悔什么" sub="真正的决策不是选最好的，而是选你愿意承担代价的">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-2xl border border-rose-100 bg-rose-50/30 p-4">
            <div className="text-xs text-rose-500 font-medium mb-1.5">如果选择这个职业</div>
            <div className="text-sm text-ink-700 leading-relaxed">{s.career.regretIfChoose}</div>
          </div>
          <div className="rounded-2xl border border-ink-100 bg-ink-50/40 p-4">
            <div className="text-xs text-ink-400 font-medium mb-1.5">如果不选择这个职业</div>
            <div className="text-sm text-ink-700 leading-relaxed">{s.career.regretIfNotChoose}</div>
          </div>
        </div>
      </Section>

      {/* 科学性等级说明 */}
      <Card className="bg-ink-50/40">
        <div className="text-xs text-ink-400 mb-2">科学性等级说明</div>
        <ul className="text-xs text-ink-500 space-y-1">
          <li>· 职业趋势：基于公开市场观察，证据置信度已标注</li>
          <li>· 壁垒 / 资本：基于你的画像推断，部分来自行为数据</li>
          <li>· 可迁移能力：AI 综合建议，用于跨行业决策参考</li>
          <li>· 收入模拟：行业平均模型推算，<b>不是承诺</b></li>
          <li>· 最终建议：综合多模型推断，应结合真实试错持续校准</li>
        </ul>
      </Card>
    </div>
  )
}

// 雷达图（SVG）
function RadarChart({ snapshot, history }: { snapshot: { careerTrend: number; ability: number; market: number; income: number; interest: number; aiTech: number }; history: { date: string; careerTrend: number; ability: number; market: number; income: number; interest: number; aiTech: number }[] }) {
  const labels = ['职业趋势', '个人能力', '市场需求', '收入匹配', '兴趣匹配', 'AI 协同']
  const keys: (keyof typeof snapshot)[] = ['careerTrend', 'ability', 'market', 'income', 'interest', 'aiTech']
  const size = 240
  const cx = size / 2
  const cy = size / 2
  const r = size / 2 - 30

  // 计算多边形顶点
  const pointAt = (i: number, val: number) => {
    const angle = (Math.PI * 2 * i) / keys.length - Math.PI / 2
    const radius = (val / 100) * r
    return [cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius]
  }

  const toPath = (vals: number[]) => vals.map((v, i) => pointAt(i, v).join(',')).join(' ')

  const cur = keys.map((k) => snapshot[k])
  const prev = history[0] ? keys.map((k) => (history[0][k] as number)) : null

  return (
    <div className="flex items-center gap-4 flex-wrap">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="shrink-0">
        {/* 背景网格 */}
        {[0.25, 0.5, 0.75, 1].map((scale, i) => (
          <polygon
            key={i}
            points={keys.map((_, j) => pointAt(j, scale * 100).join(',')).join(' ')}
            fill="none"
            stroke="rgba(0,0,0,0.06)"
            strokeWidth={1}
          />
        ))}
        {/* 轴 */}
        {keys.map((_, i) => {
          const [x, y] = pointAt(i, 100)
          return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="rgba(0,0,0,0.06)" strokeWidth={1} />
        })}
        {/* 上一次快照（虚线） */}
        {prev && (
          <polygon points={toPath(prev)} fill="rgba(79,70,229,0.05)" stroke="rgba(79,70,229,0.25)" strokeWidth={1.5} strokeDasharray="4 3" />
        )}
        {/* 当前快照 */}
        <polygon points={toPath(cur)} fill="rgba(79,70,229,0.18)" stroke="rgba(79,70,229,0.7)" strokeWidth={2} />
        {/* 顶点 */}
        {cur.map((v, i) => {
          const [x, y] = pointAt(i, v)
          return <circle key={i} cx={x} cy={y} r={3} fill="#4f46e5" />
        })}
        {/* 标签 */}
        {labels.map((l, i) => {
          const [x, y] = pointAt(i, 120)
          return (
            <text key={i} x={x} y={y} fontSize={11} fill="rgba(0,0,0,0.5)" textAnchor="middle" dominantBaseline="middle">
              {l}
            </text>
          )
        })}
      </svg>
      <div className="text-xs space-y-1.5">
        <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-accent/30 border border-accent" /> 当前快照</div>
        {prev && <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded border border-accent/40 border-dashed" /> 3 个月前（模拟）</div>}
        <div className="text-ink-400 mt-2 max-w-[200px] leading-relaxed">
          随时间多次重测，可以看到你的雷达如何变化——这才是"动态地图"的意义。
        </div>
      </div>
    </div>
  )
}

function Section({ icon, title, sub, children }: { icon: React.ReactNode; title: string; sub?: string; children: React.ReactNode }) {
  return (
    <Card>
      <div className="flex items-start gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-accent/10 text-accent-deep grid place-items-center shrink-0">{icon}</div>
        <div className="flex-1">
          <h2 className="text-lg font-semibold text-ink-900">{title}</h2>
          {sub && <p className="text-xs text-ink-400 mt-0.5">{sub}</p>}
        </div>
      </div>
      {children}
    </Card>
  )
}

function TrendItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs text-ink-400 mb-0.5">{label}</div>
      <div className="text-sm text-ink-700 leading-relaxed">{value}</div>
    </div>
  )
}

function PathStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white/60 rounded-md px-1.5 py-1">
      <div className="text-ink-300">{label}</div>
      <div className="text-ink-700">{value}</div>
    </div>
  )
}

function IncomeRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-white/60 px-3 py-2">
      <div className="text-[11px] text-ink-400">{label}</div>
      <div className="text-sm text-ink-700">{value}</div>
    </div>
  )
}
