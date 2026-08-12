import { useNavigate } from 'react-router-dom'
import { ArrowRight, Sparkles, Compass, Map as MapIcon, Zap } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import ProgressHint from '../components/ProgressHint'

export default function Home() {
  const nav = useNavigate()
  const answers = useAppStore((s) => s.answers)
  const basicInfo = useAppStore((s) => s.basicInfo)
  const loadDemo = useAppStore((s) => s.loadDemo)
  const started = !!basicInfo || answers.length > 0

  const runDemo = () => {
    loadDemo()
    nav('/report')
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="absolute -top-32 -right-24 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
      <div className="absolute -bottom-40 -left-24 w-96 h-96 rounded-full bg-accent-soft/10 blur-3xl" />

      <div className="relative mx-auto max-w-3xl px-5 pt-20 pb-24 md:pt-32">
        {/* 顶部 logo */}
        <div className="flex items-center gap-2 mb-12">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-soft to-accent-deep grid place-items-center shadow-[0_8px_24px_-8px_rgba(79,70,229,.6)]">
            <Compass size={18} className="text-white" />
          </div>
          <span className="font-semibold tracking-tight text-ink-900">职业探索实验室</span>
        </div>

        <div className="animate-fadeup">
          <div className="chip bg-white/70 text-ink-500 mb-6 border border-black/[0.04]">
            <Sparkles size={13} /> AI 驱动的职业探索系统
          </div>

          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-ink-900 leading-[1.15]">
            你不需要现在就<br className="hidden md:block" />知道自己<span className="gradient-text">适合什么工作</span>。
          </h1>

          <p className="mt-6 text-ink-500 text-base md:text-lg leading-relaxed max-w-2xl">
            通过一段持续的 AI 对话，从你的真实选择、行为和偏好中，逐渐找到适合你的职业方向。
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              className="btn-accent px-6 py-3.5 text-base"
              onClick={() => nav(started ? '/chat' : '/explore')}
            >
              {started ? '继续探索' : '开始职业探索'}
              <ArrowRight size={18} />
            </button>
            <button className="btn-ghost px-5 py-3.5" onClick={() => nav('/explore')}>
              查看完整流程
            </button>
          </div>

          {/* 快速体验模拟数据 */}
          <button
            onClick={runDemo}
            className="mt-3 inline-flex items-center gap-2 text-sm text-ink-500 hover:text-accent-deep transition group"
          >
            <Zap size={14} className="text-amber-500 group-hover:scale-110 transition" />
            快速体验（一键填充模拟数据，直达最终报告）
          </button>

          <div className="mt-10 flex flex-wrap gap-2">
            {['兴趣', '能力', '现实职业路径'].map((t) => (
              <span key={t} className="chip bg-ink-100/70 text-ink-600">{t}</span>
            ))}
          </div>
        </div>

        {/* 进度卡 */}
        {started && (
          <div className="mt-14 animate-fadeup">
            <ProgressHint />
          </div>
        )}

        {/* 流程说明 */}
        <div className="mt-16 grid md:grid-cols-3 gap-4">
          {[
            { icon: Sparkles, t: '情境式访谈', d: '不是抽象问卷，而是让你进入真实场景，选择你真正会怎么做。' },
            { icon: Compass, t: '动态追问', d: 'AI 会根据你的回答深入挖掘，像职业访谈专家一样理解你。' },
            { icon: MapIcon, t: '可执行路线图', d: '不只是职业名称，而是一份从现在到 5 年后的行动路线。' }
          ].map((it) => (
            <div key={it.t} className="card p-5">
              <div className="w-9 h-9 rounded-lg bg-accent/10 grid place-items-center mb-3">
                <it.icon size={18} className="text-accent-deep" />
              </div>
              <div className="font-medium text-ink-900">{it.t}</div>
              <p className="text-sm text-ink-400 mt-1.5 leading-relaxed">{it.d}</p>
            </div>
          ))}
        </div>

        <p className="mt-12 text-xs text-ink-300 text-center">
          这不是一道测试题，而是一次逐渐理解你的探索。
        </p>
      </div>
    </div>
  )
}
