import { useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowLeft, Wrench, Sparkles } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import { computeProfile, matchCareers, recommendTools } from '../lib/analysis'
import { Card, Chip, EmptyState } from '../components/ui'

const levelDesc = ['', '知道是什么', '可以独立使用', '可以完成作品', '可以商业交付', '可以指导别人']

export default function Tools() {
  const nav = useNavigate()
  const answers = useAppStore((s) => s.answers)
  const basicInfo = useAppStore((s) => s.basicInfo)

  if (answers.length < 4) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10">
        <EmptyState
          title="还没有工具推荐"
          desc="完成 AI 访谈后，这里会列出针对你目标方向的具体工具与学习建议。"
          action={<button className="btn-accent" onClick={() => nav('/chat')}>去访谈 <ArrowRight size={16} /></button>}
        />
      </div>
    )
  }

  const { scores } = computeProfile(answers)
  const matches = matchCareers(scores, basicInfo)
  const topCareer = matches[0]?.career
  if (!topCareer) return null

  const tools = recommendTools(topCareer)

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <button onClick={() => nav(-1)} className="text-sm text-ink-400 hover:text-ink-700 mb-4 inline-flex items-center gap-1">
        <ArrowLeft size={15} /> 返回
      </button>
      <div className="mb-8">
        <Chip tone="accent"><Sparkles size={12} /> 工具学习</Chip>
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-ink-900 mt-3">需要学习什么</h1>
        <p className="text-ink-400 mt-2 text-sm max-w-xl">
          针对「{topCareer.name}」方向，下面只列出你真正需要的工具。不要试图一次学会所有软件——按顺序逐个达到「可以完成作品」即可。
        </p>
      </div>

      <div className="space-y-3">
        {tools.map((t, i) => (
          <Card key={t.name}>
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-accent/10 grid place-items-center shrink-0">
                <Wrench size={18} className="text-accent-deep" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-semibold text-ink-900">{t.name}</h3>
                  <span className="chip bg-ink-100 text-ink-500">建议达到 Level {t.level}</span>
                  {i === 0 && <span className="chip bg-emerald-50 text-emerald-600">优先学习</span>}
                </div>
                <p className="text-sm text-ink-500 mt-1.5 leading-relaxed">{t.desc}</p>
                <div className="mt-3 flex items-center gap-1.5">
                  <span className="text-[11px] text-ink-400 mr-1">等级</span>
                  {[1, 2, 3, 4, 5].map((lv) => (
                    <span key={lv} className={`text-[10px] px-1.5 py-0.5 rounded ${lv <= t.level ? 'bg-accent/10 text-accent-deep' : 'bg-ink-50 text-ink-300'}`}>
                      L{lv}
                    </span>
                  ))}
                  <span className="text-[11px] text-ink-400 ml-2">{levelDesc[t.level]}</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="mt-6 bg-gradient-to-br from-accent/[0.04] to-transparent">
        <div className="text-sm text-ink-600 leading-relaxed">
          <span className="font-medium text-ink-900">学习节奏建议：</span>
          先用 1 个工具完成 1 个完整小项目，再学下一个。工具是手段，作品集才是结果。
          每完成一个项目，你的目标岗位匹配度都会明显提升。
        </div>
        <button className="btn-ghost mt-4" onClick={() => nav('/roadmap')}>查看完整学习路线 <ArrowRight size={15} /></button>
      </Card>
    </div>
  )
}
