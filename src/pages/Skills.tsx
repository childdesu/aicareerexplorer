import { useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowLeft, Sparkles } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import { computeProfile, matchCareers, computeSkillGaps } from '../lib/analysis'
import { Card, SectionTitle, Chip, EmptyState } from '../components/ui'

const levelDesc = [
  '',
  '知道是什么',
  '可以独立使用',
  '可以完成作品',
  '可以商业交付',
  '可以指导别人'
]

export default function Skills() {
  const nav = useNavigate()
  const answers = useAppStore((s) => s.answers)
  const basicInfo = useAppStore((s) => s.basicInfo)

  if (answers.length < 4) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10">
        <EmptyState
          title="还没有能力画像"
          desc="完成 AI 访谈后，这里会显示你的能力结构与缺口。"
          action={<button className="btn-accent" onClick={() => nav('/chat')}>去访谈 <ArrowRight size={16} /></button>}
        />
      </div>
    )
  }

  const { scores } = computeProfile(answers)
  const matches = matchCareers(scores, basicInfo)
  const topCareer = matches[0]?.career
  if (!topCareer) return null

  const gaps = computeSkillGaps(scores, topCareer)
  const have = gaps.filter((g) => g.have)
  const need = gaps.filter((g) => !g.have)

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <button onClick={() => nav(-1)} className="text-sm text-ink-400 hover:text-ink-700 mb-4 inline-flex items-center gap-1">
        <ArrowLeft size={15} /> 返回
      </button>
      <div className="mb-8">
        <Chip tone="accent"><Sparkles size={12} /> 能力缺口</Chip>
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-ink-900 mt-3">能力缺口分析</h1>
        <p className="text-ink-400 mt-2 text-sm max-w-xl">
          以你最匹配的方向「{topCareer.name}」为目标，看清你已经具备什么、还需要补充什么。
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-5 mb-6">
        <Card className="bg-emerald-50/40">
          <SectionTitle>你已经拥有</SectionTitle>
          <div className="space-y-2 mt-3">
            {have.map((g) => (
              <LevelRow key={g.name} name={g.name} cur={g.currentLevel} tgt={g.targetLevel} have />
            ))}
            {have.length === 0 && <p className="text-sm text-ink-400">尚无明显优势项，继续探索以积累信号。</p>}
          </div>
        </Card>

        <Card className="bg-amber-50/40">
          <SectionTitle>需要补充</SectionTitle>
          <div className="space-y-2 mt-3">
            {need.map((g) => (
              <LevelRow key={g.name} name={g.name} cur={g.currentLevel} tgt={g.targetLevel} have={false} />
            ))}
            {need.length === 0 && <p className="text-sm text-ink-400">暂无明显缺口，保持精进即可。</p>}
          </div>
        </Card>
      </div>

      <Card>
        <SectionTitle sub="Level 1 知道是什么 · Level 2 可以独立使用 · Level 3 可以完成作品 · Level 4 可以商业交付 · Level 5 可以指导别人">
          能力等级说明
        </SectionTitle>
        <p className="text-sm text-ink-500 leading-relaxed">
          每一项能力都标注了你当前的估计等级与目标等级。目标等级来自「{topCareer.name}」岗位的典型要求，
          让你清楚自己距离目标还有多远。建议优先把"需要补充"项提升到 Level 3（可以完成作品）。
        </p>
        <button className="btn-ghost mt-4" onClick={() => nav('/tools')}>查看推荐学习工具 <ArrowRight size={15} /></button>
      </Card>
    </div>
  )
}

function LevelRow({ name, cur, tgt, have }: { name: string; cur: number; tgt: number; have: boolean }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-white/60 px-3 py-2.5">
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium text-ink-900">{name}</div>
        <div className="text-[11px] text-ink-400">{levelDesc[cur]} → 目标 {levelDesc[tgt]}</div>
      </div>
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((lv) => (
          <span
            key={lv}
            className={`w-2.5 h-2.5 rounded-full ${lv <= cur ? (have ? 'bg-emerald-400' : 'bg-amber-400') : lv <= tgt ? 'bg-ink-200' : 'bg-ink-100'}`}
          />
        ))}
      </div>
      <div className="text-xs text-ink-500 w-16 text-right">L{cur} → L{tgt}</div>
    </div>
  )
}
