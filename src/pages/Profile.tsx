import { useNavigate } from 'react-router-dom'
import { ArrowRight, Sparkles, Lightbulb, Target, Compass, Layers } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import {
  computeProfile, normalize, confidence, careerArchetype, matchCareers,
  RIASEC_SHORT, BIGFIVE_LABELS, VALUE_LABELS, WORKSTYLE_LABELS, ABILITY_LABELS,
  ADAPTABILITY_SHORT, DECISIONDIFF_LABELS, PEFIT_LABELS, SCIENCE_LABELS
} from '../lib/analysis'
import type {
  RIASEC, BigFive, Values, WorkStyle, Abilities,
  Adaptability, DecisionDiff, PEFit
} from '../types'
import { Card, SectionTitle, Bar, EmptyState, Chip } from '../components/ui'

export default function Profile() {
  const nav = useNavigate()
  const answers = useAppStore((s) => s.answers)
  const basicInfo = useAppStore((s) => s.basicInfo)

  if (answers.length < 4) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10">
        <EmptyState
          title="还没有足够的数据生成画像"
          desc="继续完成几道 AI 情境式访谈题，系统会逐渐描绘出你的职业画像。"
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
  const topCareer = matches[0]?.career

  // 兴趣解释（基于 top 2-3 RIASEC）
  const riasecSorted = (Object.keys(norm.riasec) as (keyof RIASEC)[])
    .sort((a, b) => norm.riasec[b] - norm.riasec[a])
  const interestInterp = interpretRIASEC(riasecSorted, norm.riasec)

  // 数据来源标记
  const hasAdaptability = Object.keys(count.adaptability).length > 0
  const hasDecisionDiff = Object.keys(count.decisionDiff).length > 0
  const hasPEFit = Object.keys(count.peFit).length > 0

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="mb-8">
        <Chip tone="accent"><Sparkles size={12} /> 职业画像</Chip>
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-ink-900 mt-3">我的职业画像</h1>
        <p className="text-ink-400 mt-2 text-sm">基于你 {answers.length} 道情境式回答的综合分析。这不是一个标签，而是一组正在收敛的倾向。</p>
      </div>

      {/* 置信度 + 原型 */}
      <Card className="mb-5 bg-gradient-to-br from-accent/[0.05] to-transparent">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <div className="text-xs text-ink-400">你的职业原型</div>
            <div className="text-lg font-semibold text-ink-900 mt-1">{archetype}</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-ink-400">画像置信度</div>
            <div className="text-2xl font-semibold gradient-text">{conf}%</div>
          </div>
        </div>
        <div className="mt-3 h-1.5 rounded-full bg-ink-100 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-accent-soft to-accent-deep" style={{ width: `${conf}%` }} />
        </div>
        <div className="mt-3 text-xs text-ink-400 leading-relaxed">
          置信度反映数据覆盖度，不代表准确性。每个维度都可能随时间变化——这也是为什么这不是命运，而是当前快照。
        </div>
      </Card>

      {/* 科学性分层说明 */}
      <Card className="mb-5 bg-ink-50/40">
        <div className="flex items-center gap-2 mb-2">
          <Lightbulb size={14} className="text-accent-deep" />
          <span className="text-sm font-medium text-ink-800">关于这份画像的科学性</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-xs">
          <ScienceTag label={SCIENCE_LABELS.standardized} desc="RIASEC / Big Five / 适应力" />
          <ScienceTag label={SCIENCE_LABELS.behavioral} desc="情境选择 / 微型任务" />
          <ScienceTag label={SCIENCE_LABELS.aiInferred} desc="动态追问 / 行为模式" />
        </div>
        <p className="text-[11px] text-ink-400 mt-2 leading-relaxed">
          每个维度的数据来源不同，可信度也不同。下方每个模块都标注了来源——不要把所有数字都同等对待。
        </p>
      </Card>

      {/* 霍兰德 */}
      <Card className="mb-5">
        <SectionTitleWithScience
          title="职业兴趣"
          sub="RIASEC · 你的兴趣结构"
          science="standardized"
        />
        <div className="space-y-2.5">
          {riasecSorted.map((k) => (
            <Bar key={k} label={`${k} · ${RIASEC_SHORT[k]}`} value={norm.riasec[k]} />
          ))}
        </div>

        {/* 兴趣解释 */}
        <div className="mt-4 rounded-xl bg-accent/[0.04] border border-accent/10 p-3 text-sm text-ink-700 leading-relaxed">
          <Compass size={13} className="inline text-accent-deep mr-1" />
          {interestInterp}
        </div>
        <p className="text-xs text-ink-400 mt-3 leading-relaxed">
          兴趣结构显示你更容易在哪些类型的工作中获得动力，而不是决定你"只能"做什么。
        </p>
      </Card>

      <div className="grid md:grid-cols-2 gap-5 mb-5">
        {/* Big Five */}
        <Card>
          <SectionTitleWithScience
            title="人格"
            sub="Big Five · 工作方式与压力反应"
            science="standardized"
          />
          <div className="space-y-2.5">
            {(Object.keys(norm.bigFive) as (keyof BigFive)[]).map((k) => (
              <Bar key={k} label={BIGFIVE_LABELS[k]} value={norm.bigFive[k]} color="bg-emerald-400" />
            ))}
          </div>
          <p className="text-[11px] text-ink-400 mt-3 leading-relaxed">
            人格只用于解释工作方式、压力反应与学习偏好，<b>不</b>用于决定你能做什么职业。
          </p>
        </Card>

        {/* 价值观 */}
        <Card>
          <SectionTitleWithScience
            title="工作价值观"
            sub="你最看重的职业价值（以及愿意用什么换什么）"
            science="standardized"
          />
          <div className="space-y-2">
            {(Object.keys(norm.values) as (keyof Values)[])
              .sort((a, b) => norm.values[b] - norm.values[a])
              .map((k) => (
                <Bar key={k} label={VALUE_LABELS[k]} value={norm.values[k]} color="bg-amber-400" />
              ))}
          </div>
          <p className="text-[11px] text-ink-400 mt-3 leading-relaxed">
            这里同时区分"你喜欢什么"和"你愿意用什么交换什么"——这是职业决策的关键。
          </p>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-5 mb-5">
        {/* 工作方式 */}
        <Card>
          <SectionTitleWithScience
            title="工作方式"
            sub="你习惯的工作节奏与切入方式"
            science="behavioral"
          />
          <div className="space-y-2">
            {(Object.keys(norm.workStyle) as (keyof WorkStyle)[])
              .sort((a, b) => norm.workStyle[b] - norm.workStyle[a])
              .slice(0, 6)
              .map((k) => (
                <Bar key={k} label={WORKSTYLE_LABELS[k]} value={norm.workStyle[k]} color="bg-sky-400" />
              ))}
          </div>
        </Card>

        {/* 能力 */}
        <Card>
          <SectionTitleWithScience
            title="能力结构"
            sub="你目前表现出的能力倾向（来自行为 + 自评）"
            science="behavioral"
          />
          <div className="space-y-2">
            {(Object.keys(norm.abilities) as (keyof Abilities)[])
              .sort((a, b) => norm.abilities[b] - norm.abilities[a])
              .slice(0, 8)
              .map((k) => (
                <Bar key={k} label={ABILITY_LABELS[k]} value={norm.abilities[k]} color="bg-violet-400" />
              ))}
          </div>
          <p className="text-[11px] text-ink-400 mt-3 leading-relaxed">
            能力不只来自自评——部分维度已通过微型任务与情境选择的行为数据校准。
          </p>
        </Card>
      </div>

      {/* 职业适应力 4C */}
      {hasAdaptability && (
        <Card className="mb-5">
          <SectionTitleWithScience
            title="职业适应力 · 4C"
            sub={`你应对职业变化的能力——比"适合什么"更重要`}
            science="standardized"
          />
          <div className="space-y-2">
            {(Object.keys(norm.adaptability) as (keyof Adaptability)[])
              .sort((a, b) => norm.adaptability[b] - norm.adaptability[a])
              .map((k) => (
                <Bar key={k} label={ADAPTABILITY_SHORT[k]} value={norm.adaptability[k]} color="bg-indigo-400" />
              ))}
          </div>
          <AdaptabilityInterp norm={norm.adaptability} />
        </Card>
      )}

      {/* 职业决策困难 */}
      {hasDecisionDiff && (
        <Card className="mb-5">
          <SectionTitleWithScience
            title="职业决策困难诊断"
            sub={`迷茫不等于"不知道自己喜欢什么"——找出真正的卡点`}
            science="standardized"
          />
          <div className="space-y-2">
            {(Object.keys(norm.decisionDiff) as (keyof DecisionDiff)[])
              .sort((a, b) => norm.decisionDiff[b] - norm.decisionDiff[a])
              .slice(0, 6)
              .map((k) => (
                <Bar key={k} label={DECISIONDIFF_LABELS[k]} value={norm.decisionDiff[k]} color="bg-rose-400" />
              ))}
          </div>
          <DecisionDiffInterp norm={norm.decisionDiff} />
        </Card>
      )}

      {/* P-E Fit 工作环境适配 */}
      {hasPEFit && (
        <Card className="mb-5">
          <SectionTitleWithScience
            title="工作环境适配 · P-E Fit"
            sub="什么样的工作环境最适合你（通过场景判断，而非直接问）"
            science="behavioral"
          />
          <div className="space-y-2">
            {(Object.keys(norm.peFit) as (keyof PEFit)[]).map((k) => {
              const v = norm.peFit[k]
              // PEFit 是 -100 ~ 100 的偏移值，转成 0-100 显示
              const display = Math.round(50 + v / 2)
              const leftRight = PEFIT_LABELS[k].split(' ↔ ')
              return (
                <div key={k} className="flex items-center gap-2">
                  <div className="w-28 shrink-0 text-xs text-ink-500 text-right">{leftRight[0]}</div>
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
                  <div className="w-28 shrink-0 text-xs text-ink-500">{leftRight[1]}</div>
                </div>
              )
            })}
          </div>
          <p className="text-[11px] text-ink-400 mt-3 leading-relaxed">
            滑块偏左 = 偏好左侧环境；偏右 = 偏好右侧环境。这些偏好不影响你能做什么，但影响你在哪种环境里发挥得最好。
          </p>
        </Card>
      )}

      {/* 数据空白提示 */}
      {(!hasAdaptability || !hasDecisionDiff || !hasPEFit) && (
        <Card className="mb-5 bg-amber-50/40 border-amber-100">
          <div className="flex items-start gap-2">
            <Target size={14} className="text-amber-500 shrink-0 mt-0.5" />
            <div className="text-sm text-ink-600">
              <div className="font-medium text-ink-800 mb-1">画像还有空白维度</div>
              <p className="text-xs leading-relaxed">
                {[
                  !hasAdaptability && '职业适应力',
                  !hasDecisionDiff && '决策困难诊断',
                  !hasPEFit && '工作环境适配'
                ].filter(Boolean).join('、')}尚未采集——继续访谈会让画像更完整。
              </p>
              <button className="btn-ghost mt-2 text-xs" onClick={() => nav('/chat')}>继续访谈</button>
            </div>
          </div>
        </Card>
      )}

      {topCareer && (
        <Card className="bg-gradient-to-br from-accent/[0.04] to-transparent">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div>
              <div className="text-xs text-ink-400">目前最匹配方向</div>
              <div className="text-lg font-semibold text-ink-900 mt-1">{topCareer.name}</div>
              <div className="text-sm text-ink-500 mt-1">匹配度 {matches[0].overall}% · {matches[0].validationLabel}</div>
            </div>
            <div className="flex flex-col gap-2">
              <button className="btn-primary" onClick={() => nav('/career')}>查看完整推荐 <ArrowRight size={16} /></button>
              <button className="btn-ghost text-xs" onClick={() => nav('/strategy')}>
                <Layers size={13} className="inline mr-1" /> 查看职业战略 <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}

// 带科学性标签的 SectionTitle
function SectionTitleWithScience({ title, sub, science }: { title: string; sub?: string; science?: 'standardized' | 'behavioral' | 'aiInferred' | 'market' | 'aiAdvice' }) {
  return (
    <div className="mb-4">
      <div className="flex items-center gap-2 flex-wrap">
        <h2 className="section-title">{title}</h2>
        {science && (
          <Chip tone="ghost">{SCIENCE_LABELS[science]}</Chip>
        )}
      </div>
      {sub && <p className="text-sm text-ink-400 mt-1">{sub}</p>}
    </div>
  )
}

function ScienceTag({ label, desc }: { label: string; desc: string }) {
  return (
    <div className="rounded-lg bg-white px-2.5 py-1.5">
      <div className="text-ink-700 font-medium">{label}</div>
      <div className="text-ink-400 text-[10px]">{desc}</div>
    </div>
  )
}

// RIASEC 兴趣组合解释
function interpretRIASEC(sorted: (keyof RIASEC)[], scores: RIASEC): string {
  const [t1, t2, t3] = sorted
  const combinations: Record<string, string> = {
    'A_I': '你可能不是单纯喜欢"艺术"，而是喜欢探索概念，再把概念转化成具有视觉或创造性的成果。',
    'I_A': '你倾向先思考"为什么"，再决定"怎么做"——研究型 + 艺术型的组合常见于概念创作者、设计研究者、理论艺术家。',
    'A_S': '你喜欢通过创造性的方式影响他人——可能是教育、内容、文化传播方向。',
    'I_S': '你对人与社会议题的底层逻辑感兴趣——研究型 + 社会型常见于心理学、用户研究、社会科学。',
    'E_A': '你想把创意做成生意——企业型 + 艺术型常见于创意创业者、品牌策划、内容运营。',
    'I_E': '你既想理解世界，又想改变它——研究型 + 企业型常见于产品研究、咨询、商业分析。',
    'R_I': '你喜欢动手解决具体问题，又想知道背后的原理——技术 / 工程 / 产品方向。',
    'C_I': '你喜欢在结构化体系里钻研——数据分析、财务研究、系统设计方向。'
  }
  const key = `${t1}_${t2}`
  const interp = combinations[key] || combinations[`${t2}_${t1}`]
  if (interp) return interp
  // 默认解释
  return `你的兴趣以「${RIASEC_SHORT[t1]}」「${RIASEC_SHORT[t2]}」为主${t3 && scores[t3] > 60 ? `，辅以「${RIASEC_SHORT[t3]}」` : ''}——这种组合决定你更容易在哪些类型的活动中产生持续动力。`
}

// 适应力解释
function AdaptabilityInterp({ norm }: { norm: Adaptability }) {
  const sorted = (Object.keys(norm) as (keyof Adaptability)[]).sort((a, b) => norm[b] - norm[a])
  const top = sorted[0]
  const bottom = sorted[sorted.length - 1]
  const interp = top === 'curiosity' && bottom === 'control'
    ? '你对未来高度好奇，但目前职业决策和行动控制能力还没有完全匹配你的探索欲——这是接下来最值得刻意训练的部分。'
    : top === 'concern' && bottom === 'confidence'
    ? '你关注未来，但对自己"能否走出来"信心不足——可以通过小步快跑的真实尝试逐步建立信心。'
    : top === 'confidence' && bottom === 'concern'
    ? '你对自己有信心，但对未来想得不多——可以试着为 3 年后的自己写一封信，把模糊变具体。'
    : `你的职业适应力以「${ADAPTABILITY_SHORT[top]}」为强项，「${ADAPTABILITY_SHORT[bottom]}」相对薄弱——这是接下来可以刻意发展的部分。`
  return (
    <div className="mt-3 rounded-xl bg-indigo-50/40 p-3 text-xs text-ink-600 leading-relaxed">
      {interp}
    </div>
  )
}

// 决策困难解释
function DecisionDiffInterp({ norm }: { norm: DecisionDiff }) {
  const sorted = (Object.keys(norm) as (keyof DecisionDiff)[]).sort((a, b) => norm[b] - norm[a])
  const top = sorted[0]
  const labelMap: Record<keyof DecisionDiff, string> = {
    infoLack: '信息不足——你不知道外面有哪些工作。建议先做信息收集：找 3–5 个从业者聊，或读行业入门书。',
    selfUnclear: '自我认识不足——你不确定自己喜欢什么。建议做更多尝试，从行动中反推兴趣。',
    goalConflict: '目标冲突——你想要的东西互相矛盾（如自由 vs 稳定）。建议明确优先级，分阶段实现。',
    choiceOverload: '选择过多——你看的太多反而难决策。建议先把范围收敛到 3 个以内再比较。',
    fearWrong: '害怕选错——你想找"绝对正确"的答案。建议把选择视为可逆实验而非终身承诺。',
    economicPressure: '经济压力——现实收入要求限制了选择空间。建议分阶段：先解决生存，再追求理想。',
    familyExpect: '家庭期待——家人的意见影响你的决策。建议明确：这是你的生活还是他们的？',
    noAction: '缺乏行动——你想得多做得少。建议设定"两周内必做一件事"的最小承诺。',
    lowConfidence: '职业信心不足——你怀疑自己能不能做好。建议用小项目积累真实反馈。',
    marketUnclear: '无法判断市场——你不知道哪些方向有前景。建议关注行业报告与从业者动向。'
  }
  return (
    <div className="mt-3 rounded-xl bg-rose-50/40 p-3 text-xs text-ink-600 leading-relaxed">
      <div className="font-medium text-ink-800 mb-1">主要卡点：{labelMap[top] ? top : ''}</div>
      {labelMap[top]}
    </div>
  )
}
