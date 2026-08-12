import { useNavigate } from 'react-router-dom'
import { ArrowRight, Check, User, MessageSquare, FileText, Briefcase, Wrench, Building2, Route, Map, Zap } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import { Card, Chip } from '../components/ui'

export default function Explore() {
  const nav = useNavigate()
  const basicInfo = useAppStore((s) => s.basicInfo)
  const answers = useAppStore((s) => s.answers)
  const profileGenerated = useAppStore((s) => s.profileGenerated)
  const loadDemo = useAppStore((s) => s.loadDemo)

  const runDemo = () => {
    loadDemo()
    nav('/report')
  }

  const steps = [
    { icon: User, t: '基础信息', d: '收集职业分析真正需要的现实条件', done: !!basicInfo, to: '/basic-info' },
    { icon: MessageSquare, t: 'AI 情境式访谈', d: '通过具体场景与行为选择，发现你的真实模式', done: answers.length >= 12, to: '/chat', progress: answers.length },
    { icon: FileText, t: '职业画像', d: '综合兴趣、能力、价值观与现实条件', done: profileGenerated, to: '/profile' },
    { icon: Briefcase, t: '职业推荐', d: '分梯队的职业匹配与匹配度分析', done: profileGenerated, to: '/career' },
    { icon: Wrench, t: '能力缺口', d: '看清你已具备与需要补充的能力', done: profileGenerated, to: '/skills' },
    { icon: Wrench, t: '工具学习', d: '每个工具的用途与学习等级', done: profileGenerated, to: '/tools' },
    { icon: Building2, t: '真实岗位', d: '模拟招聘数据与岗位匹配度', done: profileGenerated, to: '/jobs' },
    { icon: Route, t: '职业路线', d: '从现在到 3 / 5 年的可执行路径', done: profileGenerated, to: '/roadmap' },
    { icon: FileText, t: '最终报告', d: '可导出的完整个人职业报告', done: profileGenerated, to: '/report' }
  ]

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="mb-8">
        <Chip tone="accent">完整流程</Chip>
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-ink-900 mt-3">
          职业探索流程
        </h1>
        <p className="text-ink-400 mt-2 max-w-xl">
          整个过程不是"测试 → 得出命运"，而是"探索 → 验证 → 学习 → 作品 → 实习 → 工作 → 再调整"。
        </p>
        <button
          onClick={runDemo}
          className="mt-4 inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50/60 px-4 py-2.5 text-sm text-amber-700 hover:bg-amber-50 transition"
        >
          <Zap size={14} />
          快速体验：一键填充模拟数据，直达最终报告
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        {steps.map((s, i) => (
          <button
            key={s.t}
            onClick={() => nav(s.to)}
            className="text-left card p-5 hover:border-accent/30 hover:shadow-[0_0_0_1px_rgba(99,102,241,.12)] transition group"
          >
            <div className="flex items-start gap-4">
              <div className={`w-10 h-10 rounded-xl grid place-items-center shrink-0 ${s.done ? 'bg-emerald-50 text-emerald-600' : 'bg-ink-100 text-ink-500'}`}>
                {s.done ? <Check size={18} /> : <s.icon size={18} />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-ink-300">0{i + 1}</span>
                  <div className="font-medium text-ink-900">{s.t}</div>
                  {s.progress !== undefined && s.progress > 0 && (
                    <span className="text-xs text-ink-400">· 已答 {s.progress}</span>
                  )}
                </div>
                <p className="text-sm text-ink-400 mt-1">{s.d}</p>
              </div>
              <ArrowRight size={16} className="text-ink-300 group-hover:text-accent transition shrink-0 mt-1" />
            </div>
          </button>
        ))}
      </div>

      <Card className="mt-6 bg-gradient-to-br from-accent/5 to-transparent">
        <div className="flex items-center gap-3">
          <Map size={18} className="text-accent-deep" />
          <p className="text-sm text-ink-600">
            建议从「基础信息」开始，按顺序完成。你也可以随时返回任何一步重新回答——你的数据会自动保存。
          </p>
        </div>
      </Card>
    </div>
  )
}
