import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowLeft, Building2, MapPin, GraduationCap, Briefcase, Sparkles, Clock } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import { computeProfile, matchCareers, computeSkillGaps } from '../lib/analysis'
import { jobs, jobsUpdatedAt } from '../data/jobs'
import { careerMap } from '../data/careers'
import { ABILITY_LABELS } from '../lib/analysis'
import type { Abilities, Job } from '../types'
import { Card, Chip, EmptyState } from '../components/ui'

export default function Jobs() {
  const nav = useNavigate()
  const answers = useAppStore((s) => s.answers)
  const basicInfo = useAppStore((s) => s.basicInfo)

  const [filterCareer, setFilterCareer] = useState<string>('all')

  if (answers.length < 4) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10">
        <EmptyState
          title="还没有岗位匹配"
          desc="完成 AI 访谈后，这里会显示与你目标方向匹配的真实招聘岗位。"
          action={<button className="btn-accent" onClick={() => nav('/chat')}>去访谈 <ArrowRight size={16} /></button>}
        />
      </div>
    )
  }

  const { scores } = computeProfile(answers)
  const matches = matchCareers(scores, basicInfo)
  const topCareerIds = matches.filter((m) => m.tier > 0).slice(0, 5).map((m) => m.career.id)
  const topCareer = matches[0]?.career
  const gaps = topCareer ? computeSkillGaps(scores, topCareer) : []
  // 用户较弱能力
  const weakAbilities = new Set(
    gaps.filter((g) => !g.have).map((g) => {
      const entry = Object.entries(ABILITY_LABELS).find(([, v]) => v === g.name)
      return entry ? entry[0] : ''
    })
  )

  // 候选岗位：优先 top 职业相关
  let visibleJobs = jobs.filter((j) => topCareerIds.includes(j.careerId))
  if (filterCareer !== 'all') visibleJobs = jobs.filter((j) => j.careerId === filterCareer)
  if (visibleJobs.length === 0) visibleJobs = jobs

  // 计算每个岗位与用户的匹配度
  const scored = visibleJobs.map((j) => {
    const career = careerMap[j.careerId]
    const match = matches.find((m) => m.career.id === j.careerId)
    const base = match?.overall ?? 50
    // 技能缺口：岗位要求技能中，用户弱项越多扣分
    const jobSkillNames = j.skills
    const missing = jobSkillNames.filter((s) => {
      // 粗略映射技能名到能力
      return gaps.some((g) => !g.have && (s.includes(g.name) || g.name.includes(s)))
    })
    const skillScore = Math.max(0, 100 - missing.length * 8)
    const overall = Math.round(base * 0.6 + skillScore * 0.4)
    return { job: j, career, overall, missing }
  }).sort((a, b) => b.overall - a.overall)

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <button onClick={() => nav(-1)} className="text-sm text-ink-400 hover:text-ink-700 mb-4 inline-flex items-center gap-1">
        <ArrowLeft size={15} /> 返回
      </button>
      <div className="mb-6">
        <Chip tone="accent"><Sparkles size={12} /> 真实岗位</Chip>
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-ink-900 mt-3">真实招聘市场</h1>
        <p className="text-ink-400 mt-2 text-sm">
          以下为模拟招聘数据（MVP 阶段），后续版本将接入真实招聘平台 / API。
        </p>
      </div>

      {/* 筛选 */}
      <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-1">
        <button
          onClick={() => setFilterCareer('all')}
          className={`chip shrink-0 ${filterCareer === 'all' ? 'bg-ink-900 text-white' : 'bg-white text-ink-500 border border-ink-100'}`}
        >
          全部推荐
        </button>
        {matches.filter((m) => m.tier > 0).slice(0, 5).map((m) => (
          <button
            key={m.career.id}
            onClick={() => setFilterCareer(m.career.id)}
            className={`chip shrink-0 ${filterCareer === m.career.id ? 'bg-ink-900 text-white' : 'bg-white text-ink-500 border border-ink-100'}`}
          >
            {m.career.name}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {scored.map(({ job, career, overall, missing }) => (
          <JobCard key={job.id} job={job} careerName={career?.name || ''} overall={overall} missing={missing} />
        ))}
      </div>

      <p className="text-xs text-ink-300 mt-6 flex items-center gap-1">
        <Clock size={12} /> 招聘数据更新时间：{jobsUpdatedAt}
      </p>
    </div>
  )
}

function JobCard({ job, careerName, overall, missing }: { job: Job; careerName: string; overall: number; missing: string[] }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-semibold text-ink-900">{job.position}</h3>
            <span className="chip bg-accent/10 text-accent-deep">{careerName}</span>
          </div>
          <div className="text-sm text-ink-500 mt-1">{job.company}</div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs text-ink-400">
            <span className="inline-flex items-center gap-1"><Building2 size={12} /> {job.company}</span>
            <span className="inline-flex items-center gap-1"><MapPin size={12} /> {job.city}</span>
            <span className="inline-flex items-center gap-1"><GraduationCap size={12} /> {job.edu}</span>
            <span className="inline-flex items-center gap-1"><Briefcase size={12} /> {job.experience}</span>
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className={`text-xl font-semibold ${overall >= 75 ? 'text-emerald-600' : overall >= 60 ? 'text-accent-deep' : 'text-amber-600'}`}>{overall}%</div>
          <div className="text-[11px] text-ink-400">匹配度</div>
        </div>
      </div>

      <div className="flex items-center gap-2 mt-3">
        <span className="text-sm font-medium text-ink-900">{job.salary}</span>
        <span className="text-xs text-ink-300">· 发布于 {job.postedAt}</span>
      </div>

      <div className="flex flex-wrap gap-1.5 mt-3">
        {job.skills.map((s) => <span key={s} className="chip bg-ink-100 text-ink-600">{s}</span>)}
      </div>

      <button onClick={() => setOpen((o) => !o)} className="text-sm text-accent-deep mt-3 hover:underline">
        {open ? '收起分析' : '查看匹配分析'}
      </button>
      {open && (
        <div className="mt-3 pt-3 border-t border-ink-100 space-y-3 animate-fadeup">
          <div>
            <div className="text-xs text-ink-400 mb-1.5">能力比对</div>
            {missing.length > 0 ? (
              <div className="text-sm text-ink-600">
                主要缺口：<span className="text-amber-600 font-medium">{missing.join('、')}</span>
              </div>
            ) : (
              <div className="text-sm text-emerald-600">你的能力与岗位要求匹配良好。</div>
            )}
          </div>
          {missing.length > 0 && (
            <div className="rounded-xl bg-amber-50/60 p-3 text-xs text-ink-600">
              建议完成以下作品可明显提高匹配度：
              <ul className="mt-1.5 space-y-1 list-disc list-inside">
                {missing.slice(0, 3).map((m) => <li key={m}>围绕「{m}」完成 1 个完整作品并放入作品集</li>)}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
