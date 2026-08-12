import { useNavigate } from 'react-router-dom'
import { useAppStore } from '../store/useAppStore'
import { confidence } from '../lib/analysis'

// 全局进度提示卡：显示当前完成阶段，引导用户继续
export default function ProgressHint() {
  const nav = useNavigate()
  const answers = useAppStore((s) => s.answers)
  const basicInfo = useAppStore((s) => s.basicInfo)
  const profileGenerated = useAppStore((s) => s.profileGenerated)

  const steps = [
    { key: 'info', done: !!basicInfo, label: '基础信息', to: '/explore' },
    { key: 'chat', done: answers.length >= 12, label: 'AI 访谈', to: '/chat' },
    { key: 'profile', done: profileGenerated, label: '职业画像', to: '/profile' },
    { key: 'report', done: profileGenerated, label: '最终报告', to: '/report' }
  ]
  const current = steps.find((s) => !s.done) || steps[steps.length - 1]
  const conf = confidence(answers)

  return (
    <div className="card p-4 flex items-center gap-4">
      <div className="flex-1 min-w-0">
        <div className="text-xs text-ink-400">下一步</div>
        <div className="text-sm font-medium text-ink-900 truncate">{current.label}</div>
        <div className="mt-2 flex items-center gap-1.5">
          {steps.map((s) => (
            <span
              key={s.key}
              className={`h-1.5 flex-1 rounded-full ${s.done ? 'bg-accent' : 'bg-ink-100'}`}
            />
          ))}
        </div>
      </div>
      {answers.length > 0 && (
        <div className="text-right">
          <div className="text-xs text-ink-400">置信度</div>
          <div className="text-sm font-semibold text-ink-900">{conf}%</div>
        </div>
      )}
      <button className="btn-primary px-4 py-2 shrink-0" onClick={() => nav(current.to)}>
        继续
      </button>
    </div>
  )
}
