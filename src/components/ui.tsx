import type { ReactNode } from 'react'

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`card p-5 ${className}`}>{children}</div>
}

export function SectionTitle({ children, sub }: { children: ReactNode; sub?: string }) {
  return (
    <div className="mb-4">
      <h2 className="section-title">{children}</h2>
      {sub && <p className="text-sm text-ink-400 mt-1">{sub}</p>}
    </div>
  )
}

export function Stat({ label, value, hint }: { label: string; value: ReactNode; hint?: string }) {
  return (
    <div className="rounded-xl bg-ink-50 px-4 py-3">
      <div className="text-xs text-ink-400">{label}</div>
      <div className="text-lg font-semibold text-ink-900 mt-0.5">{value}</div>
      {hint && <div className="text-xs text-ink-300 mt-0.5">{hint}</div>}
    </div>
  )
}

// 横向条形图（用于维度展示）
export function Bar({ label, value, max = 100, color = 'bg-accent' }: { label: string; value: number; max?: number; color?: string }) {
  const pct = Math.max(2, Math.min(100, (value / max) * 100))
  return (
    <div className="flex items-center gap-3">
      <div className="w-24 shrink-0 text-sm text-ink-500 text-right">{label}</div>
      <div className="flex-1 h-2 rounded-full bg-ink-100 overflow-hidden">
        <div className={`h-full ${color} rounded-full transition-all`} style={{ width: `${pct}%` }} />
      </div>
      <div className="w-10 text-sm font-medium text-ink-700 tabular-nums">{Math.round(value)}</div>
    </div>
  )
}

export function Chip({ children, tone = 'default' }: { children: ReactNode; tone?: 'default' | 'accent' | 'green' | 'amber' | 'red' | 'ghost' }) {
  const tones: Record<string, string> = {
    default: 'bg-ink-100 text-ink-600',
    accent: 'bg-accent/10 text-accent-deep',
    green: 'bg-emerald-50 text-emerald-600',
    amber: 'bg-amber-50 text-amber-600',
    red: 'bg-rose-50 text-rose-600',
    ghost: 'bg-transparent border border-ink-200 text-ink-500'
  }
  return <span className={`chip ${tones[tone]}`}>{children}</span>
}

export function EmptyState({ title, desc, action }: { title: string; desc: string; action?: ReactNode }) {
  return (
    <div className="card p-10 text-center">
      <div className="text-base font-semibold text-ink-800">{title}</div>
      <p className="text-sm text-ink-400 mt-2 max-w-md mx-auto">{desc}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
