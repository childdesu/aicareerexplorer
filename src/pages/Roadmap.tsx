import { useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowLeft, Sparkles, Flag, MapPin } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import { computeProfile, matchCareers, buildRoadmap } from '../lib/analysis'
import { Card, Chip, EmptyState } from '../components/ui'

export default function Roadmap() {
  const nav = useNavigate()
  const answers = useAppStore((s) => s.answers)
  const basicInfo = useAppStore((s) => s.basicInfo)

  if (answers.length < 4) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10">
        <EmptyState
          title="还没有职业路线"
          desc="完成 AI 访谈后，这里会生成从现在到 5 年后的可执行路线图。"
          action={<button className="btn-accent" onClick={() => nav('/chat')}>去访谈 <ArrowRight size={16} /></button>}
        />
      </div>
    )
  }

  const { scores } = computeProfile(answers)
  const matches = matchCareers(scores, basicInfo)
  const topCareer = matches[0]?.career
  if (!topCareer) return null

  const roadmap = buildRoadmap(topCareer, basicInfo)

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <button onClick={() => nav(-1)} className="text-sm text-ink-400 hover:text-ink-700 mb-4 inline-flex items-center gap-1">
        <ArrowLeft size={15} /> 返回
      </button>
      <div className="mb-8">
        <Chip tone="accent"><Sparkles size={12} /> 职业路线</Chip>
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-ink-900 mt-3">我的职业路线</h1>
        <p className="text-ink-400 mt-2 text-sm max-w-xl">
          以「{topCareer.name}」为目标方向。这是一条可调整的路径，不是单行道——你随时可以根据现实反馈重新探索。
        </p>
      </div>

      {/* 时间线 */}
      <div className="relative">
        <div className="absolute left-[19px] md:left-[27px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-accent-soft via-accent to-ink-200" />
        <div className="space-y-4">
          {roadmap.map((step, i) => (
            <div key={i} className="relative pl-12 md:pl-16">
              <div className={`absolute left-0 top-0 w-10 h-10 md:w-14 md:h-14 rounded-2xl grid place-items-center text-[11px] md:text-xs font-semibold shrink-0 ${i === 0 ? 'bg-gradient-to-br from-accent-soft to-accent-deep text-white shadow-[0_8px_20px_-6px_rgba(79,70,229,.5)]' : i === roadmap.length - 1 ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-white text-ink-500 border border-ink-100'}`}>
                {i === 0 ? <Flag size={16} /> : i === roadmap.length - 1 ? <MapPin size={16} /> : i + 1}
              </div>
              <Card className={i === 0 ? 'border-accent/20 bg-gradient-to-br from-accent/[0.04] to-transparent' : ''}>
                <div className="text-[11px] text-accent-deep font-medium">{step.stage}</div>
                <div className="text-base font-semibold text-ink-900 mt-0.5">{step.title}</div>
                <p className="text-sm text-ink-500 mt-1.5 leading-relaxed">{step.detail}</p>
              </Card>
            </div>
          ))}
        </div>
      </div>

      <Card className="mt-6 bg-gradient-to-br from-accent/[0.04] to-transparent">
        <div className="text-sm text-ink-600 leading-relaxed">
          <span className="font-medium text-ink-900">记住：</span>
          职业规划是「探索 → 验证 → 学习 → 作品 → 实习 → 工作 → 再调整」的循环。
          每完成一个阶段，回来重新做一次访谈，你的画像会更清晰，路线也会更精准。
        </div>
        <button className="btn-ghost mt-4" onClick={() => nav('/report')}>查看完整职业报告 <ArrowRight size={15} /></button>
      </Card>
    </div>
  )
}
