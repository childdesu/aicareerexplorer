import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Trash2, RotateCcw, Info, User, Database } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import { Card, Chip } from '../components/ui'

export default function Settings() {
  const nav = useNavigate()
  const basicInfo = useAppStore((s) => s.basicInfo)
  const answers = useAppStore((s) => s.answers)
  const resetAll = useAppStore((s) => s.resetAll)
  const clearAnswers = useAppStore((s) => s.clearAnswers)
  const [confirm, setConfirm] = useState(false)

  const doReset = () => {
    resetAll()
    nav('/')
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <div className="mb-8">
        <Chip>设置</Chip>
        <h1 className="text-2xl font-semibold tracking-tight text-ink-900 mt-3">设置</h1>
      </div>

      <div className="space-y-4">
        <Card>
          <div className="flex items-center gap-2 mb-3">
            <User size={16} className="text-ink-500" />
            <span className="font-medium text-ink-900">基础信息</span>
          </div>
          {basicInfo ? (
            <div className="grid sm:grid-cols-2 gap-2 text-sm">
              <Info2 k="昵称" v={basicInfo.nickname || '—'} />
              <Info2 k="年龄" v={basicInfo.age || '—'} />
              <Info2 k="学历阶段" v={basicInfo.eduStage || '—'} />
              <Info2 k="专业" v={basicInfo.major || '—'} />
              <Info2 k="所在城市" v={basicInfo.city || '—'} />
              <Info2 k="希望工作城市" v={basicInfo.workCity || '—'} />
              <Info2 k="毕业时间" v={basicInfo.graduation || '—'} />
              <Info2 k="最低收入" v={basicInfo.minIncome ? basicInfo.minIncome + ' 元' : '—'} />
            </div>
          ) : (
            <p className="text-sm text-ink-400">尚未填写</p>
          )}
          <button className="btn-ghost mt-3 px-4 py-2 text-sm" onClick={() => nav('/basic-info')}>
            {basicInfo ? '修改基础信息' : '去填写'}
          </button>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-3">
            <Database size={16} className="text-ink-500" />
            <span className="font-medium text-ink-900">数据</span>
          </div>
          <div className="text-sm text-ink-500">已回答 {answers.length} 道访谈题</div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button className="btn-ghost px-4 py-2 text-sm" onClick={() => { clearAnswers(); nav('/chat') }}>
              <RotateCcw size={14} /> 重新开始访谈（保留基础信息）
            </button>
            {confirm ? (
              <div className="inline-flex items-center gap-2">
                <span className="text-xs text-rose-500">将清除全部数据，确定？</span>
                <button className="btn-primary px-3 py-2 text-sm bg-rose-500 hover:bg-rose-600" onClick={doReset}>确认清除</button>
                <button className="btn-ghost px-3 py-2 text-sm" onClick={() => setConfirm(false)}>取消</button>
              </div>
            ) : (
              <button className="btn-ghost px-4 py-2 text-sm text-rose-600" onClick={() => setConfirm(true)}>
                <Trash2 size={14} /> 清除全部数据
              </button>
            )}
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-2">
            <Info size={16} className="text-ink-500" />
            <span className="font-medium text-ink-900">关于</span>
          </div>
          <p className="text-sm text-ink-500 leading-relaxed">
            职业探索实验室 · MVP v1。这是一套通过 AI 连续对话、情境判断、行为分析、职业兴趣、能力分析、
            人格特征、职业价值观和现实就业条件综合判断职业方向的系统。
            当前版本使用模拟招聘数据，后续将接入真实招聘平台 / API。
          </p>
          <p className="text-xs text-ink-300 mt-3">
            你的所有数据仅保存在本地浏览器，不会上传。清除浏览器数据将重置全部进度。
          </p>
        </Card>
      </div>
    </div>
  )
}

function Info2({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-ink-50 px-3 py-1.5">
      <span className="text-ink-400 text-xs">{k}</span>
      <span className="text-ink-800 text-sm">{v}</span>
    </div>
  )
}
