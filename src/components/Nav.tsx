import { NavLink, useLocation } from 'react-router-dom'
import { Compass, MessageSquare, User, Briefcase, Radar, Wrench, Building2, Route, FileText, LayoutGrid, Settings as SettingsIcon } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import { confidence } from '../lib/analysis'

const navItems = [
  { to: '/', label: '首页', icon: Compass, end: true },
  { to: '/explore', label: '探索', icon: LayoutGrid },
  { to: '/chat', label: 'AI 访谈', icon: MessageSquare },
  { to: '/profile', label: '画像', icon: User },
  { to: '/career', label: '职业', icon: Briefcase },
  { to: '/strategy', label: '战略', icon: Radar },
  { to: '/skills', label: '能力缺口', icon: Wrench },
  { to: '/tools', label: '工具', icon: Wrench },
  { to: '/jobs', label: '岗位', icon: Building2 },
  { to: '/roadmap', label: '路线', icon: Route },
  { to: '/report', label: '报告', icon: FileText }
]

export default function Nav() {
  const loc = useLocation()
  const answers = useAppStore((s) => s.answers)
  const conf = confidence(answers)

  // 首页隐藏顶部导航，让首屏更纯粹
  if (loc.pathname === '/') return null

  return (
    <>
      {/* 顶部导航 */}
      <header className="sticky top-0 z-40 glass border-b border-black/[0.06]">
        <div className="mx-auto max-w-5xl px-4 h-14 flex items-center justify-between">
          <NavLink to="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent-soft to-accent-deep grid place-items-center">
              <Compass size={16} className="text-white" />
            </div>
            <span className="font-semibold tracking-tight text-ink-900">职业探索实验室</span>
          </NavLink>
          <div className="hidden md:flex items-center gap-1">
            {navItems.slice(1).map((it) => (
              <NavLink
                key={it.to}
                to={it.to}
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-lg text-sm transition ${isActive ? 'bg-ink-900 text-white' : 'text-ink-500 hover:text-ink-900 hover:bg-ink-100/60'}`
                }
              >
                {it.label}
              </NavLink>
            ))}
          </div>
          <div className="flex items-center gap-2">
            {answers.length > 0 && (
              <div className="chip bg-ink-100/70 text-ink-600">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                画像置信度 {conf}%
              </div>
            )}
            <NavLink
              to="/settings"
              className={({ isActive }) =>
                `w-8 h-8 grid place-items-center rounded-lg transition ${isActive ? 'bg-ink-900 text-white' : 'text-ink-400 hover:text-ink-900 hover:bg-ink-100/60'}`
              }
              title="设置"
            >
              <SettingsIcon size={16} />
            </NavLink>
          </div>
        </div>
      </header>

      {/* 底部移动端导航 */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 glass border-t border-black/[0.06] pb-[env(safe-area-inset-bottom)]">
        <div className="grid grid-cols-5 gap-1 px-1 py-1 overflow-x-auto">
          {[
            { to: '/chat', label: '访谈', icon: MessageSquare },
            { to: '/profile', label: '画像', icon: User },
            { to: '/career', label: '职业', icon: Briefcase },
            { to: '/roadmap', label: '路线', icon: Route },
            { to: '/report', label: '报告', icon: FileText }
          ].map((it) => (
            <NavLink
              key={it.to}
              to={it.to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 py-1.5 rounded-lg text-[11px] ${isActive ? 'text-accent-deep' : 'text-ink-400'}`
              }
            >
              <it.icon size={18} />
              {it.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  )
}
