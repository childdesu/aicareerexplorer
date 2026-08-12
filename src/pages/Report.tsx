import { useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowLeft, Printer, Sparkles, Download, Radar, AlertTriangle, DollarSign, Scale, Layers } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import {
  computeProfile, normalize, confidence, careerArchetype, matchCareers,
  computeSkillGaps, recommendTools, buildRoadmap,
  RIASEC_SHORT, BIGFIVE_LABELS, VALUE_LABELS, WORKSTYLE_LABELS, ABILITY_LABELS,
  ADAPTABILITY_SHORT, DECISIONDIFF_LABELS, PEFIT_LABELS
} from '../lib/analysis'
import { buildCareerStrategy, BARRIER_LABELS, CAPITAL_LABELS } from '../lib/strategy'
import type { RIASEC, BigFive, Values, WorkStyle, Abilities, Adaptability, DecisionDiff, PEFit } from '../types'
import { jobs, jobsUpdatedAt } from '../data/jobs'
import { Card, Chip, Bar, EmptyState } from '../components/ui'

export default function Report() {
  const nav = useNavigate()
  const answers = useAppStore((s) => s.answers)
  const basicInfo = useAppStore((s) => s.basicInfo)

  if (answers.length < 4) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10">
        <EmptyState
          title="还没有职业报告"
          desc="完成 AI 访谈后，这里会生成一份完整的个人职业探索报告，可导出。"
          action={<button className="btn-accent" onClick={() => nav('/chat')}>去访谈 <ArrowRight size={16} /></button>}
        />
      </div>
    )
  }

  const { scores, count } = computeProfile(answers)
  const norm = normalize(scores)
  const conf = confidence(answers)
  const archetype = careerArchetype(scores)
  const matches = matchCareers(scores, basicInfo)
  const top5 = matches.filter((m) => m.tier > 0).slice(0, 5)
  const notRec = matches.filter((m) => m.tier === 0)
  const topCareer = matches[0]?.career
  const gaps = topCareer ? computeSkillGaps(scores, topCareer) : []
  const tools = topCareer ? recommendTools(topCareer) : []
  const roadmap = topCareer ? buildRoadmap(topCareer, basicInfo) : []
  const topJobs = topCareer ? jobs.filter((j) => j.careerId === topCareer.id).slice(0, 3) : []
  const strategy = topCareer ? buildCareerStrategy(topCareer, scores, basicInfo) : null

  const have = gaps.filter((g) => g.have)
  const need = gaps.filter((g) => !g.have)

  const hasAdaptability = Object.keys(count.adaptability).length > 0
  const hasDecisionDiff = Object.keys(count.decisionDiff).length > 0
  const hasPEFit = Object.keys(count.peFit).length > 0

  const dateStr = new Date().toLocaleDateString('zh-CN')

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="flex items-center justify-between mb-6 no-print">
        <button onClick={() => nav(-1)} className="text-sm text-ink-400 hover:text-ink-700 inline-flex items-center gap-1">
          <ArrowLeft size={15} /> 返回
        </button>
        <button onClick={() => window.print()} className="btn-ghost px-4 py-2 text-sm">
          <Printer size={15} /> 导出 / 打印
        </button>
      </div>

      <div id="report" className="space-y-5">
        {/* 封面 */}
        <Card className="bg-gradient-to-br from-accent/[0.05] to-transparent">
          <div className="text-xs text-ink-400">个人职业探索报告</div>
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-ink-900 mt-2">
            《我的职业探索报告》
          </h1>
          <div className="flex items-center gap-3 mt-3 text-sm text-ink-500">
            <span>{basicInfo?.nickname || '匿名探索者'}</span>
            <span>·</span>
            <span>生成于 {dateStr}</span>
            <span>·</span>
            <span>画像置信度 {conf}%</span>
          </div>
          <p className="text-sm text-ink-600 mt-4 leading-relaxed">
            这份报告基于你 {answers.length} 道情境式回答的综合分析。它不是对你的定义，
            而是一面镜子——帮助你看见自己的倾向，并给出可执行的下一步。
          </p>
        </Card>

        <Section n="01" title="我的职业原型">
          <p className="text-ink-700 leading-relaxed">{archetype}</p>
        </Section>

        <Section n="02" title="我的兴趣结构">
          <div className="space-y-2">
            {(Object.keys(norm.riasec) as (keyof RIASEC)[])
              .sort((a, b) => norm.riasec[b] - norm.riasec[a])
              .map((k) => <Bar key={k} label={`${k} · ${RIASEC_SHORT[k]}`} value={norm.riasec[k]} />)}
          </div>
        </Section>

        <Section n="03" title="我的人格特征">
          <div className="space-y-2">
            {(Object.keys(norm.bigFive) as (keyof BigFive)[]).map((k) => (
              <Bar key={k} label={BIGFIVE_LABELS[k]} value={norm.bigFive[k]} color="bg-emerald-400" />
            ))}
          </div>
        </Section>

        <Section n="04" title="我的工作价值观">
          <div className="space-y-2">
            {(Object.keys(norm.values) as (keyof Values)[])
              .sort((a, b) => norm.values[b] - norm.values[a])
              .map((k) => <Bar key={k} label={VALUE_LABELS[k]} value={norm.values[k]} color="bg-amber-400" />)}
          </div>
        </Section>

        <Section n="05" title="我的工作方式偏好">
          <div className="space-y-2">
            {(Object.keys(norm.workStyle) as (keyof WorkStyle)[])
              .sort((a, b) => norm.workStyle[b] - norm.workStyle[a])
              .slice(0, 5)
              .map((k) => <Bar key={k} label={WORKSTYLE_LABELS[k]} value={norm.workStyle[k]} color="bg-sky-400" />)}
          </div>
        </Section>

        <Section n="06" title="我的能力结构">
          <div className="space-y-2">
            {(Object.keys(norm.abilities) as (keyof Abilities)[])
              .sort((a, b) => norm.abilities[b] - norm.abilities[a])
              .map((k) => <Bar key={k} label={ABILITY_LABELS[k]} value={norm.abilities[k]} color="bg-violet-400" />)}
          </div>
        </Section>

        {hasAdaptability && (
          <Section n="06a" title="我的职业适应力 · 4C">
            <div className="space-y-2">
              {(Object.keys(norm.adaptability) as (keyof Adaptability)[])
                .sort((a, b) => norm.adaptability[b] - norm.adaptability[a])
                .map((k) => (
                  <Bar key={k} label={ADAPTABILITY_SHORT[k]} value={norm.adaptability[k]} color="bg-indigo-400" />
                ))}
            </div>
            <p className="text-xs text-ink-400 mt-3">
              适应力比"适合什么"更重要——它决定你在职业变化中能否调整自己。
            </p>
          </Section>
        )}

        {hasDecisionDiff && (
          <Section n="06b" title="我的职业决策困难诊断">
            <div className="space-y-2">
              {(Object.keys(norm.decisionDiff) as (keyof DecisionDiff)[])
                .sort((a, b) => norm.decisionDiff[b] - norm.decisionDiff[a])
                .slice(0, 5)
                .map((k) => (
                  <Bar key={k} label={DECISIONDIFF_LABELS[k]} value={norm.decisionDiff[k]} color="bg-rose-400" />
                ))}
            </div>
            <p className="text-xs text-ink-400 mt-3">
              迷茫不等于"不知道自己喜欢什么"——找出真正的卡点，才能对症下药。
            </p>
          </Section>
        )}

        {hasPEFit && (
          <Section n="06c" title="我的工作环境适配">
            <div className="space-y-2">
              {(Object.keys(norm.peFit) as (keyof PEFit)[]).map((k) => {
                const v = norm.peFit[k]
                const leftRight = PEFIT_LABELS[k].split(' ↔ ')
                return (
                  <div key={k} className="flex items-center gap-2 text-xs">
                    <div className="w-24 text-ink-500 text-right">{leftRight[0]}</div>
                    <div className="flex-1 relative h-2 rounded-full bg-ink-100">
                      <div className="absolute top-0 left-1/2 w-px h-full bg-ink-300" />
                      <div
                        className={`absolute top-0 h-full rounded-full ${v >= 0 ? 'bg-accent' : 'bg-amber-400'}`}
                        style={{
                          left: v >= 0 ? '50%' : `${50 + v / 2}%`,
                          width: `${Math.abs(v) / 2}%`
                        }}
                      />
                    </div>
                    <div className="w-24 text-ink-500">{leftRight[1]}</div>
                  </div>
                )
              })}
            </div>
          </Section>
        )}

        <Section n="07" title="我的优势与短板">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rounded-xl bg-emerald-50/50 p-4">
              <div className="text-sm font-medium text-emerald-700 mb-2">优势</div>
              <div className="flex flex-wrap gap-1.5">
                {have.map((g) => <span key={g.name} className="chip bg-white text-emerald-700 border border-emerald-100">{g.name}</span>)}
              </div>
            </div>
            <div className="rounded-xl bg-amber-50/50 p-4">
              <div className="text-sm font-medium text-amber-700 mb-2">短板</div>
              <div className="flex flex-wrap gap-1.5">
                {need.map((g) => <span key={g.name} className="chip bg-white text-amber-700 border border-amber-100">{g.name}</span>)}
              </div>
            </div>
          </div>
        </Section>

        <Section n="08" title="最适合的 5 个职业">
          <div className="space-y-3">
            {top5.map((m, i) => (
              <div key={m.career.id} className="rounded-xl border border-ink-100 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-accent/10 text-accent-deep text-xs grid place-items-center font-semibold">{i + 1}</span>
                    <span className="font-semibold text-ink-900">{m.career.name}</span>
                  </div>
                  <span className="text-sm font-semibold gradient-text">{m.overall}%</span>
                </div>
                <p className="text-sm text-ink-500 mt-2">{m.career.matchReason}</p>
                <div className="text-xs text-ink-400 mt-2">潜在风险：{m.career.risk}</div>
              </div>
            ))}
          </div>
        </Section>

        {notRec.length > 0 && (
          <Section n="09" title="最不推荐的职业">
            <div className="flex flex-wrap gap-2">
              {notRec.map((m) => (
                <span key={m.career.id} className="chip bg-rose-50 text-rose-600">{m.career.name}</span>
              ))}
            </div>
            <p className="text-xs text-ink-400 mt-2">这些方向与你的兴趣或现实条件差距较大。</p>
          </Section>
        )}

        {topCareer && (
          <>
            <Section n="10" title={`为什么适合「${topCareer.name}」`}>
              <p className="text-ink-700 leading-relaxed">{topCareer.matchReason}</p>
              <div className="mt-3 grid sm:grid-cols-2 gap-3 text-sm">
                <KV k="学历要求" v={topCareer.reality.minEdu} />
                <KV k="收入区间" v={topCareer.reality.incomeRange} />
                <KV k="工作强度" v={topCareer.reality.intensity} />
                <KV k="核心城市" v={topCareer.reality.cities.join('、')} />
              </div>
              <div className="mt-3">
                <div className="text-xs text-ink-400 mb-1.5">技能要求</div>
                <div className="flex flex-wrap gap-1.5">
                  {topCareer.coreSkills.map((s) => <span key={s} className="chip bg-accent/10 text-accent-deep">{s}</span>)}
                </div>
              </div>
            </Section>

            <Section n="11" title="推荐工具">
              <div className="space-y-2">
                {tools.map((t) => (
                  <div key={t.name} className="rounded-xl bg-ink-50 px-4 py-3">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-ink-900 text-sm">{t.name}</span>
                      <span className="text-xs text-ink-400">建议 Level {t.level}</span>
                    </div>
                    <p className="text-xs text-ink-500 mt-1">{t.desc}</p>
                  </div>
                ))}
              </div>
            </Section>

            <Section n="12" title="我的能力缺口">
              <div className="space-y-2">
                {gaps.map((g) => (
                  <div key={g.name} className="flex items-center gap-3 text-sm">
                    <span className="w-20 text-ink-500 text-right">{g.name}</span>
                    <div className="flex-1 flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((lv) => (
                        <span key={lv} className={`w-2.5 h-2.5 rounded-full ${lv <= g.currentLevel ? (g.have ? 'bg-emerald-400' : 'bg-amber-400') : lv <= g.targetLevel ? 'bg-ink-200' : 'bg-ink-100'}`} />
                      ))}
                    </div>
                    <span className="text-xs text-ink-400 w-20">L{g.currentLevel} → L{g.targetLevel}</span>
                  </div>
                ))}
              </div>
            </Section>
          </>
        )}

        {/* === 职业战略层 === */}
        {strategy && (
          <>
            <Section n="12a" title={`「${topCareer!.name}」职业趋势`}>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <KV k="当前需求" v={strategy.career.trend.currentDemand} />
                <KV k="未来 3–5 年" v={strategy.career.trend.futureTrend} />
                <KV k="AI 影响" v={strategy.career.trend.aiImpact} />
                <KV k="自动化风险" v={strategy.career.trend.automationRisk} />
                <KV k="薪资变化" v={strategy.career.trend.salaryChange} />
                <KV k="人才竞争" v={strategy.career.trend.talentCompetition} />
              </div>
              <div className="mt-3 flex items-center gap-2">
                <Chip tone={strategy.career.trend.outlook === '上升' ? 'green' : strategy.career.trend.outlook === '承压' ? 'red' : 'accent'}>
                  综合前景：{strategy.career.trend.outlook}
                </Chip>
                <span className="text-xs text-ink-400">证据置信度：{strategy.career.trend.evidenceConfidence === 'high' ? '高' : strategy.career.trend.evidenceConfidence === 'medium' ? '中' : '低'}</span>
              </div>
            </Section>

            <Section n="12b" title="我应该建立的壁垒">
              <div className="space-y-2">
                {strategy.priorityBarriers.slice(0, 5).map((b) => (
                  <div key={b.key} className="flex items-center gap-3 text-sm">
                    <span className="w-20 text-ink-500 text-right">{b.label}</span>
                    <div className="flex-1 flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} className={`flex-1 h-2 rounded-sm ${i < b.current ? 'bg-accent' : i < b.target ? 'bg-amber-300' : 'bg-ink-100'}`} />
                      ))}
                    </div>
                    <span className="text-xs text-ink-400 w-20">{b.current}/{b.target}{b.gap > 0 ? ` · 缺口 ${b.gap}` : ' · 已达'}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-ink-400 mt-3">
                最该建立：<b>{strategy.priorityBarriers[0]?.label}</b>——这是该职业最稀缺的护城河。
              </p>
            </Section>

            <Section n="12c" title="可迁移能力 · 抗变化能力">
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                {strategy.transferable.filter((t) => t.relevance !== 'low').slice(0, 6).map((t) => (
                  <Bar key={t.key} label={t.label} value={t.level * 20} color={t.relevance === 'high' ? 'bg-accent' : 'bg-sky-400'} />
                ))}
              </div>
              <p className="text-xs text-ink-400 mt-3">
                如果这个行业衰退，这些能力可以跨行业带走——这是你的"职业保险"。
              </p>
            </Section>

            <Section n="12d" title={`为什么「${topCareer!.name}」可能不适合你`}>
              <ul className="space-y-1.5">
                {strategy.reverseRisks.map((r, i) => (
                  <li key={i} className="text-sm text-ink-700 flex items-start gap-2">
                    <AlertTriangle size={12} className="text-amber-500 shrink-0 mt-1" />
                    <span className="leading-relaxed">{r}</span>
                  </li>
                ))}
              </ul>
            </Section>

            <Section n="12e" title="我当前的职业资本">
              <div className="grid grid-cols-4 gap-2">
                {(Object.keys(CAPITAL_LABELS) as (keyof typeof CAPITAL_LABELS)[]).map((k) => (
                  <div key={k} className="rounded-lg bg-ink-50 px-2 py-1.5 text-center">
                    <div className="text-[10px] text-ink-400">{CAPITAL_LABELS[k]}</div>
                    <div className="text-sm font-semibold text-ink-900">{strategy.userCapital[k]}/5</div>
                  </div>
                ))}
              </div>
              <div className="mt-3 rounded-xl bg-accent/[0.04] border border-accent/10 p-3 text-sm">
                <Layers size={13} className="inline text-accent-deep mr-1" />
                现在最该积累：<b>{strategy.priorityCapital.label}</b>——{strategy.priorityCapital.reason}
              </div>
            </Section>

            <Section n="12f" title="多路径职业规划">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {strategy.paths.map((p, i) => (
                  <div key={i} className={`rounded-xl border p-3 ${p.type === '稳健' ? 'border-emerald-100 bg-emerald-50/30' : p.type === '平衡' ? 'border-accent/20 bg-accent/[0.04]' : 'border-amber-200 bg-amber-50/30'}`}>
                    <Chip tone={p.type === '稳健' ? 'green' : p.type === '平衡' ? 'accent' : 'amber'}>{p.type}</Chip>
                    <div className="text-xs text-ink-400 mt-2">收入</div>
                    <div className="text-sm font-medium text-ink-800">{p.income}</div>
                    <div className="text-[11px] text-ink-500 mt-1.5">
                      成长{p.growth} · 风险{p.risk} · 上限：{p.longTermCeiling}
                    </div>
                  </div>
                ))}
              </div>
            </Section>

            {strategy.incomeSim && (
              <Section n="12g" title="收入目标模拟">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="text-xs text-ink-400">你的目标</div>
                    <div className="text-base font-semibold text-ink-900">{strategy.incomeSim.target}</div>
                  </div>
                  <Chip tone={strategy.incomeSim.reachable ? 'green' : 'amber'}>
                    {strategy.incomeSim.reachable ? '可达' : '有挑战'}
                  </Chip>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <KV k="主业收入" v={strategy.incomeSim.mainIncome} />
                  <KV k="副业收入" v={strategy.incomeSim.sideIncome} />
                  <KV k="项目收入" v={strategy.incomeSim.projectIncome} />
                  <KV k="客单价" v={strategy.incomeSim.avgTicket} />
                </div>
                <div className={`mt-3 rounded-xl p-3 text-sm ${strategy.incomeSim.reachable ? 'bg-emerald-50/60 text-emerald-700' : 'bg-amber-50/60 text-amber-700'}`}>
                  {strategy.incomeSim.gap}
                </div>
                <p className="text-[11px] text-ink-400 mt-2 italic">这是基于行业平均的模拟，不是承诺。</p>
              </Section>
            )}

            <Section n="12h" title="我的目标中存在的矛盾">
              <div className="space-y-2">
                {strategy.realityConflicts.map((c, i) => (
                  <div key={i} className="rounded-lg border border-ink-100 p-2.5">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <Scale size={11} className="text-amber-500" />
                      <span className="text-sm font-medium text-ink-800">{c.dimension}</span>
                    </div>
                    <div className="text-xs text-ink-600">{c.conflict}</div>
                  </div>
                ))}
              </div>
            </Section>

            <Section n="12i" title="你可能会后悔什么">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="rounded-xl border border-rose-100 bg-rose-50/30 p-3">
                  <div className="text-[11px] text-rose-500 font-medium mb-1">如果选择</div>
                  <div className="text-xs text-ink-700 leading-relaxed">{strategy.career.regretIfChoose}</div>
                </div>
                <div className="rounded-xl border border-ink-100 bg-ink-50/40 p-3">
                  <div className="text-[11px] text-ink-400 font-medium mb-1">如果不选择</div>
                  <div className="text-xs text-ink-700 leading-relaxed">{strategy.career.regretIfNotChoose}</div>
                </div>
              </div>
            </Section>
          </>
        )}

        <Section n="13" title="学习路线与作品集建议">
          <p className="text-sm text-ink-600 leading-relaxed mb-3">
            建议按以下顺序推进，每完成一项即形成一个可展示作品：
          </p>
          <ol className="space-y-2 text-sm text-ink-700">
            {roadmap.slice(0, 4).map((s, i) => (
              <li key={i} className="flex gap-2">
                <span className="w-5 h-5 rounded-full bg-accent/10 text-accent-deep text-[11px] grid place-items-center shrink-0 mt-0.5">{i + 1}</span>
                <span><span className="font-medium">{s.stage}：</span>{s.detail}</span>
              </li>
            ))}
          </ol>
        </Section>

        {topJobs.length > 0 && (
          <Section n="14" title="当前真实招聘岗位">
            <div className="space-y-2">
              {topJobs.map((j) => (
                <div key={j.id} className="rounded-xl border border-ink-100 p-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-ink-900">{j.position}</span>
                    <span className="text-ink-500">{j.salary}</span>
                  </div>
                  <div className="text-xs text-ink-400 mt-1">{j.company} · {j.city} · {j.edu} · {j.experience}</div>
                </div>
              ))}
            </div>
            <p className="text-xs text-ink-300 mt-2">招聘数据更新时间：{jobsUpdatedAt}（模拟数据）</p>
          </Section>
        )}

        <Section n="15" title="未来 1 / 3 / 5 年路线">
          <div className="grid sm:grid-cols-3 gap-3">
            <RouteCard stage="1 年" title={roadmap[3]?.title || ''} detail={roadmap[3]?.detail || ''} />
            <RouteCard stage="3 年" title={roadmap[5]?.title || ''} detail={roadmap[5]?.detail || ''} />
            <RouteCard stage="5 年" title={roadmap[6]?.title || ''} detail={roadmap[6]?.detail || ''} />
          </div>
        </Section>

        {strategy && (
          <Section n="16" title="动态职业雷达 · 当前快照">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {([
                ['职业趋势', strategy.radar.careerTrend],
                ['个人能力', strategy.radar.ability],
                ['市场需求', strategy.radar.market],
                ['收入匹配', strategy.radar.income],
                ['兴趣匹配', strategy.radar.interest],
                ['AI 协同度', strategy.radar.aiTech]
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
            <div className="mt-3 rounded-xl bg-accent/[0.04] border border-accent/10 p-3 text-xs text-ink-600 leading-relaxed">
              <Radar size={12} className="inline text-accent-deep mr-1" />
              你的职业方向不是一个答案，而是一张随着环境和你自己变化而不断更新的地图。建议每隔 3–6 个月重新测试一次——你的能力、市场、AI 技术都会变。
            </div>
            <button onClick={() => nav('/strategy')} className="btn-ghost mt-3 text-sm no-print">
              查看完整战略地图 <ArrowRight size={14} className="inline" />
            </button>
          </Section>
        )}

        <Card className="bg-gradient-to-br from-accent/[0.05] to-transparent">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={16} className="text-accent-deep" />
            <span className="font-medium text-ink-900">写在最后</span>
          </div>
          <p className="text-sm text-ink-600 leading-relaxed">
            职业不是一道测试题的答案，而是一场持续的探索。这份报告是此刻的快照，
            随着你学习、实践和成长，它会不断被改写。重要的是开始行动，然后回来重新探索。
          </p>
          <div className="mt-3 text-xs text-ink-400 leading-relaxed">
            <p className="mb-1"><b>关于这份报告的科学性：</b></p>
            <ul className="space-y-0.5 ml-4 list-disc">
              <li>RIASEC / Big Five / 适应力 / 决策困难：标准化测评</li>
              <li>工作方式 / 能力 / P-E Fit：情境行为推断</li>
              <li>职业趋势：基于公开市场观察，已标注证据置信度</li>
              <li>职业匹配：多模型交叉验证（兴趣 + 能力 + 现实 + 价值观）</li>
              <li>收入模拟：行业平均模型推算，<b>不是承诺</b></li>
              <li>所有结论应结合真实试错持续校准</li>
            </ul>
          </div>
          <button onClick={() => window.print()} className="btn-primary mt-4 no-print">
            <Download size={15} /> 导出报告
          </button>
        </Card>
      </div>
    </div>
  )
}

function Section({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <Card>
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xs font-mono text-accent-deep">{n}</span>
        <h2 className="text-base font-semibold text-ink-900">{title}</h2>
      </div>
      {children}
    </Card>
  )
}

function KV({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-lg bg-ink-50 px-3 py-2">
      <div className="text-[11px] text-ink-400">{k}</div>
      <div className="text-sm text-ink-800">{v}</div>
    </div>
  )
}

function RouteCard({ stage, title, detail }: { stage: string; title: string; detail: string }) {
  return (
    <div className="rounded-xl border border-accent/15 bg-accent/[0.03] p-4">
      <div className="text-xs text-accent-deep font-medium">{stage}</div>
      <div className="text-sm font-semibold text-ink-900 mt-1">{title}</div>
      <p className="text-xs text-ink-500 mt-1.5 leading-relaxed">{detail}</p>
    </div>
  )
}
