import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowLeft } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import type { BasicInfo, EduStage } from '../types'
import { Card } from '../components/ui'

export default function BasicInfoPage() {
  const nav = useNavigate()
  const existing = useAppStore((s) => s.basicInfo)
  const setBasicInfo = useAppStore((s) => s.setBasicInfo)

  const [info, setInfo] = useState<BasicInfo>(existing || {
    planPostgrad: null, acceptOvertime: null, willingTransfer: null,
    acceptTrial: null, hasGoal: null
  })

  const set = <K extends keyof BasicInfo>(k: K, v: BasicInfo[K]) =>
    setInfo((p) => ({ ...p, [k]: v }))

  const canSubmit = info.age && info.eduStage && info.major && info.city

  const submit = () => {
    setBasicInfo(info)
    nav('/chat')
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <button onClick={() => nav(-1)} className="text-sm text-ink-400 hover:text-ink-700 mb-4 inline-flex items-center gap-1">
        <ArrowLeft size={15} /> 返回
      </button>

      <h1 className="text-2xl font-semibold tracking-tight text-ink-900">基础信息</h1>
      <p className="text-ink-400 mt-2 text-sm">
        只收集职业分析真正需要的信息。这些信息只作为现实匹配条件，不会直接决定你的职业结果。
      </p>

      <div className="mt-8 space-y-5">
        <Card>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="姓名 / 昵称（可选）">
              <input className="input" placeholder="想怎么称呼你" value={info.nickname || ''} onChange={(e) => set('nickname', e.target.value)} />
            </Field>
            <Field label="年龄">
              <input className="input" placeholder="如 20" value={info.age || ''} onChange={(e) => set('age', e.target.value)} />
            </Field>
            <Field label="学历阶段">
              <div className="flex flex-wrap gap-2">
                {(['高中', '大学', '研究生', '其他'] as EduStage[]).map((e) => (
                  <Pill key={e} active={info.eduStage === e} onClick={() => set('eduStage', e)}>{e}</Pill>
                ))}
              </div>
            </Field>
            <Field label="专业">
              <input className="input" placeholder="如 视觉传达 / 计算机" value={info.major || ''} onChange={(e) => set('major', e.target.value)} />
            </Field>
            <Field label="所在城市 / 国家">
              <input className="input" placeholder="如 上海" value={info.city || ''} onChange={(e) => set('city', e.target.value)} />
            </Field>
            <Field label="预计毕业时间">
              <input className="input" placeholder="如 2027 年" value={info.graduation || ''} onChange={(e) => set('graduation', e.target.value)} />
            </Field>
          </div>
        </Card>

        <Card>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="希望工作的城市">
              <input className="input" placeholder="如 上海 / 深圳 / 远程" value={info.workCity || ''} onChange={(e) => set('workCity', e.target.value)} />
            </Field>
            <Field label="最低可接受月收入（元）">
              <input className="input" placeholder="如 8000" value={info.minIncome || ''} onChange={(e) => set('minIncome', e.target.value)} />
            </Field>
            <Field label="是否考虑继续读研">
              <BoolChoice value={info.planPostgrad} onChange={(v) => set('planPostgrad', v)} />
            </Field>
            <Field label="能否接受加班">
              <BoolChoice value={info.acceptOvertime} onChange={(v) => set('acceptOvertime', v)} />
            </Field>
            <Field label="是否愿意转专业 / 转行业">
              <BoolChoice value={info.willingTransfer} onChange={(v) => set('willingTransfer', v)} />
            </Field>
            <Field label="是否愿意接受短期试错">
              <BoolChoice value={info.acceptTrial} onChange={(v) => set('acceptTrial', v)} />
            </Field>
          </div>
        </Card>

        <Card>
          <Field label="是否有明确职业目标">
            <BoolChoice value={info.hasGoal} onChange={(v) => set('hasGoal', v)} />
          </Field>
          {info.hasGoal && (
            <div className="mt-3">
              <input className="input" placeholder="如果有，简单说说你想做什么" value={info.goalText || ''} onChange={(e) => set('goalText', e.target.value)} />
            </div>
          )}
        </Card>

        <div className="flex items-center justify-between">
          <span className="text-xs text-ink-400">{canSubmit ? '可以开始访谈了' : '请至少填写年龄、学历、专业、城市'}</span>
          <button className="btn-accent" disabled={!canSubmit} onClick={submit}>
            开始 AI 访谈 <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="label">{label}</label>
      {children}
    </div>
  )
}

function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`px-3.5 py-2 rounded-xl text-sm border transition ${active ? 'border-accent bg-accent/10 text-accent-deep' : 'border-ink-100 text-ink-500 hover:border-ink-200'}`}
    >
      {children}
    </button>
  )
}

function BoolChoice({ value, onChange }: { value: boolean | null | undefined; onChange: (v: boolean) => void }) {
  return (
    <div className="flex gap-2">
      <Pill active={value === true} onClick={() => onChange(true)}>是</Pill>
      <Pill active={value === false} onClick={() => onChange(false)}>否</Pill>
    </div>
  )
}
