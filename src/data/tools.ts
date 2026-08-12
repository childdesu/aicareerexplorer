import type { Tool } from '../types'

// 工具库：每个工具的简介，用于工具推荐模块
export const toolLibrary: Record<string, Tool> = {
  Midjourney: {
    name: 'Midjourney',
    desc: 'AI 图像生成与视觉概念探索，适合快速寻找风格、构图、场景和视觉方向。',
    level: 3
  },
  Photoshop: {
    name: 'Photoshop',
    desc: '后期合成、图像修改、细节调整和作品集制作。',
    level: 3
  },
  Figma: {
    name: 'Figma',
    desc: '网页、界面和交互设计，也适合快速制作职业作品集和产品原型。',
    level: 3
  },
  'Premiere Pro': {
    name: 'Premiere Pro',
    desc: '视频剪辑、节奏调整、字幕和声音基础处理。',
    level: 3
  },
  'After Effects': {
    name: 'After Effects',
    desc: '动态图形、视觉特效、文字动画和短片包装。',
    level: 3
  },
  Blender: {
    name: 'Blender',
    desc: '免费 3D 建模、场景搭建、空间可视化和动画。',
    level: 3
  },
  ComfyUI: {
    name: 'ComfyUI',
    desc: '搭建更复杂、可控的 AI 图像生成工作流，适合进阶 AIGC 创作。',
    level: 4
  },
  'AI视频工具': {
    name: 'AI 视频工具',
    desc: '把静态概念转化为动态影像、镜头和短片。',
    level: 3
  },
  'AI Agent': {
    name: 'AI Agent',
    desc: '让 AI 协助完成资料搜索、整理、网页制作、代码生成、工作流自动化等任务。',
    level: 3
  }
}
