import type { Job } from '../types'

// 模拟真实招聘数据（MVP 阶段使用，后续可接入真实招聘 API）
// 数据更新时间统一标注，页面会显示
export const jobsUpdatedAt = '2026-08-09'

export const jobs: Job[] = [
  {
    id: 'job_1',
    company: '光年数字科技',
    position: 'AI 视觉设计师',
    city: '上海',
    edu: '本科',
    experience: '1-3 年 / 接受优秀应届',
    salary: '12-20k·14薪',
    skills: ['Midjourney', 'Photoshop', 'AI视频工具', '审美', '创意'],
    postedAt: '2026-08-07',
    link: '#',
    careerId: 'ai_visual_designer'
  },
  {
    id: 'job_2',
    company: '像素生长工作室',
    position: 'AIGC 内容设计师',
    city: '杭州',
    edu: '本科',
    experience: '应届 / 实习可转正',
    salary: '9-15k',
    skills: ['ComfyUI', 'Midjourney', 'Premiere Pro', 'After Effects', '创意'],
    postedAt: '2026-08-06',
    link: '#',
    careerId: 'ai_video_artist'
  },
  {
    id: 'job_3',
    company: '流明科技',
    position: 'UX 设计师（AI 产品方向）',
    city: '深圳',
    edu: '本科',
    experience: '1-3 年',
    salary: '15-25k·14薪',
    skills: ['Figma', '用户研究', '交互设计', '逻辑', '沟通'],
    postedAt: '2026-08-08',
    link: '#',
    careerId: 'ux_designer'
  },
  {
    id: 'job_4',
    company: '云栖互娱',
    position: '内容策划 / 创意策划',
    city: '北京',
    edu: '本科',
    experience: '1-2 年',
    salary: '10-18k',
    skills: ['故事', '创意', 'AI Agent', 'Midjourney', '表达'],
    postedAt: '2026-08-05',
    link: '#',
    careerId: 'content_strategist'
  },
  {
    id: 'job_5',
    company: '远见研究院',
    position: '行业研究助理',
    city: '北京',
    edu: '研究生优先',
    experience: '应届可',
    salary: '11-16k',
    skills: ['研究', '逻辑', '写作', 'AI Agent'],
    postedAt: '2026-08-04',
    link: '#',
    careerId: 'researcher'
  },
  {
    id: 'job_6',
    company: '潮汐网络',
    position: '产品经理（AI 工具）',
    city: '上海',
    edu: '本科',
    experience: '2-4 年',
    salary: '18-30k·15薪',
    skills: ['逻辑', '沟通', '商业', 'Figma', 'AI Agent'],
    postedAt: '2026-08-08',
    link: '#',
    careerId: 'product_manager'
  },
  {
    id: 'job_7',
    company: '夜航影视',
    position: 'AI 短片导演 / 后期',
    city: '远程',
    edu: '不限',
    experience: '作品集优先',
    salary: '8-16k + 项目分成',
    skills: ['AI视频工具', 'Premiere Pro', 'After Effects', '镜头语言', '故事'],
    postedAt: '2026-08-03',
    link: '#',
    careerId: 'ai_video_artist'
  },
  {
    id: 'job_8',
    company: '方寸空间设计',
    position: '空间设计助理',
    city: '成都',
    edu: '本科',
    experience: '应届可',
    salary: '7-11k',
    skills: ['Blender', 'Photoshop', '空间能力', '审美'],
    postedAt: '2026-08-06',
    link: '#',
    careerId: 'architect_spatial'
  },
  {
    id: 'job_9',
    company: '量知数据',
    position: '数据分析师',
    city: '杭州',
    edu: '本科',
    experience: '1-3 年',
    salary: '13-22k',
    skills: ['逻辑', '数据', 'SQL', 'AI Agent', '商业'],
    postedAt: '2026-08-07',
    link: '#',
    careerId: 'data_analyst'
  },
  {
    id: 'job_10',
    company: '声浪营销',
    position: '品牌运营 / 增长',
    city: '广州',
    edu: '本科',
    experience: '1-2 年',
    salary: '9-15k',
    skills: ['沟通', '商业', 'AI Agent', 'Midjourney', '执行'],
    postedAt: '2026-08-05',
    link: '#',
    careerId: 'marketer'
  }
]
