import type { Career } from '../types'
import { careerStrategy } from './careerStrategy'

// 职业数据库：每个职业带有理想画像，用于与用户画像匹配
// tier: 1=高度匹配候选 / 2=适合培养 / 3=兴趣高但门槛高 / 这里只是分类标签，实际梯队由匹配引擎动态计算
// 注：战略层字段（trend/barriers/transferable/reverseRisk/paths/regret）从 careerStrategy 合并

const baseCareers: Omit<Career, 'trend' | 'barriers' | 'transferable' | 'reverseRisk' | 'paths' | 'regretIfChoose' | 'regretIfNotChoose'>[] = [
  {
    id: 'ai_visual_designer',
    name: 'AI 视觉设计师',
    category: '创意 / AIGC',
    tier: 1,
    ideal: {
      riasec: { A: 8, I: 5, R: 5, E: 3, S: 2, C: 2 },
      abilities: { visual: 8, aesthetic: 8, creativity: 7, tech: 6, concept: 6, execution: 6 },
      values: { interest: 7, growth: 7, freedom: 5, income: 5 },
      workStyle: { visual: 7, concept: 5, solo: 5 }
    },
    reality: {
      minEdu: '本科通常可作为基础学历，部分岗位更重视作品集',
      cities: ['北京', '上海', '深圳', '杭州', '广州', '成都'],
      incomeRange: '8k–25k / 月（初级到中级）',
      intensity: '中',
      aiImpact: '高度受益于 AI，但需把 AI 当工具而非替代创意判断',
      future: 'AIGC 内容需求持续增长，向 Art Direction 与创意策划发展'
    },
    coreSkills: ['视觉设计', 'AI 生成', '视频', '镜头语言', '审美', '创意表达'],
    entry: '本科或同等学历 + 强作品集；可从实习 / 自由项目切入',
    tools: ['Midjourney', 'Photoshop', 'Figma', 'ComfyUI', 'AI视频工具', 'After Effects'],
    matchReason: '你表现出较强的视觉概念能力、跨领域联想能力和创造欲，同时愿意使用 AI 降低技术执行成本。',
    risk: '故事结构与长期项目执行能力相对较弱，需要训练完整项目能力。'
  },
  {
    id: 'ux_designer',
    name: '用户体验（UX）设计师',
    category: '设计 / 产品',
    tier: 1,
    ideal: {
      riasec: { A: 6, I: 6, S: 6, R: 4, E: 4, C: 4 },
      abilities: { logic: 7, visual: 6, communication: 7, research: 6, concept: 6, execution: 6 },
      values: { growth: 6, interest: 6, balance: 5, income: 5 },
      workStyle: { logic: 6, teamwork: 6, research: 5 }
    },
    reality: {
      minEdu: '本科，设计 / 心理 / 计算机背景均可',
      cities: ['北京', '上海', '深圳', '杭州', '广州'],
      incomeRange: '10k–30k / 月',
      intensity: '中',
      aiImpact: 'AI 辅助提效，但用户洞察与判断仍为核心',
      future: '产品体验需求稳定，向产品 / 体验策略发展'
    },
    coreSkills: ['用户研究', '信息架构', '交互设计', '原型', '沟通', '逻辑'],
    entry: '作品集 + 实习；可从 UI / 交互切入',
    tools: ['Figma', 'Photoshop', 'AI Agent', 'Premiere Pro'],
    matchReason: '你在逻辑、研究与沟通上较均衡，且重视成长与协作，适合把创意落到可用产品上。',
    risk: '需要补充系统化用户研究与商业思维，避免停留在视觉层面。'
  },
  {
    id: 'content_strategist',
    name: '内容策划 / 创意策划',
    category: '内容 / 传播',
    tier: 1,
    ideal: {
      riasec: { A: 7, E: 6, S: 5, I: 5, R: 2, C: 3 },
      abilities: { story: 8, creativity: 7, communication: 7, concept: 6, business: 5 },
      values: { interest: 7, growth: 6, meaning: 4, income: 5 },
      workStyle: { concept: 6, teamwork: 5 }
    },
    reality: {
      minEdu: '本科，专业不限',
      cities: ['北京', '上海', '深圳', '杭州', '成都', '远程'],
      incomeRange: '7k–22k / 月',
      intensity: '中高',
      aiImpact: 'AI 大幅提效，策划与判断价值上升',
      future: '向品牌策略 / 创意总监发展'
    },
    coreSkills: ['故事', '创意', '洞察', '表达', '项目管理', '审美'],
    entry: '作品集 + 自媒体 / 项目经验',
    tools: ['AI Agent', 'Midjourney', 'Figma', 'AI视频工具'],
    matchReason: '你被新概念激发，倾向把研究转化成作品，适合把洞察包装成可传播的内容。',
    risk: '需要稳定的商业判断与执行节奏，避免只停在想法阶段。'
  },
  {
    id: 'researcher',
    name: '研究型岗位（产品 / 用户 / 行业研究）',
    category: '研究 / 分析',
    tier: 1,
    ideal: {
      riasec: { I: 8, A: 4, S: 4, R: 3, E: 2, C: 5 },
      abilities: { research: 8, logic: 7, concept: 6, communication: 5, execution: 5 },
      values: { growth: 7, interest: 6, meaning: 5 },
      workStyle: { research: 7, longterm: 6, solo: 5 }
    },
    reality: {
      minEdu: '本科，研究生更有竞争力',
      cities: ['北京', '上海', '深圳', '杭州'],
      incomeRange: '10k–28k / 月',
      intensity: '中',
      aiImpact: 'AI 加速资料处理，深度洞察更稀缺',
      future: '向研究负责人 / 策略岗位发展'
    },
    coreSkills: ['研究', '逻辑', '写作', '批判性思维', '沟通'],
    entry: '研究经历 + 报告 / 论文',
    tools: ['AI Agent', 'ComfyUI', 'Figma'],
    matchReason: '你喜欢研究问题背后的意义，且能在不确定中持续探索，适合研究型工作。',
    risk: '需要把研究结论转化为可落地建议，否则容易停留于学术。'
  },
  {
    id: 'product_manager',
    name: '产品经理',
    category: '产品 / 商业',
    tier: 1,
    ideal: {
      riasec: { E: 7, I: 6, S: 5, A: 4, C: 5, R: 3 },
      abilities: { logic: 7, communication: 7, business: 7, execution: 7, concept: 5 },
      values: { growth: 7, income: 6, meaning: 4 },
      workStyle: { teamwork: 7, logic: 6, deadline: 5 }
    },
    reality: {
      minEdu: '本科',
      cities: ['北京', '上海', '深圳', '杭州', '广州'],
      incomeRange: '12k–35k / 月',
      intensity: '高',
      aiImpact: 'AI 改变部分执行，但协调与判断更关键',
      future: '向产品负责人 / 业务线发展'
    },
    coreSkills: ['逻辑', '沟通', '商业', '执行', '协调', '判断'],
    entry: '实习 + 项目经历；作品 / 案例',
    tools: ['Figma', 'AI Agent'],
    matchReason: '你在协调、逻辑与成长动机上表现稳定，适合把多方需求整合成产品决策。',
    risk: '高压与多方协调，需评估是否接受高工作强度。'
  },
  {
    id: 'ai_video_artist',
    name: 'AI 视频 / 数字内容创作者',
    category: '创意 / AIGC',
    tier: 2,
    ideal: {
      riasec: { A: 8, I: 5, R: 5, E: 4, S: 3, C: 2 },
      abilities: { visual: 7, story: 6, tech: 7, creativity: 7, aesthetic: 7 },
      values: { interest: 7, freedom: 6, growth: 6 },
      workStyle: { visual: 6, solo: 5, concept: 5 }
    },
    reality: {
      minEdu: '本科或自学作品集',
      cities: ['北京', '上海', '深圳', '杭州', '远程'],
      incomeRange: '波动较大，自由创作 5k–30k+',
      intensity: '中高',
      aiImpact: '核心受益于 AI 视频',
      future: '向 AI 创意工作室 / 个人 IP 发展'
    },
    coreSkills: ['AI 视频', '镜头语言', '故事', '审美', '剪辑', '创意'],
    entry: '作品集为主，可从短视频 / 自由项目起步',
    tools: ['AI视频工具', 'Premiere Pro', 'After Effects', 'Midjourney', 'ComfyUI', 'Blender'],
    matchReason: '你有较强的画面感与创造欲，AI 视频能放大你的概念表达。',
    risk: '收入波动大，需要稳定的项目能力与商业转化。'
  },
  {
    id: 'architect_spatial',
    name: '建筑 / 空间设计师',
    category: '设计 / 空间',
    tier: 2,
    ideal: {
      riasec: { A: 7, R: 6, I: 5, E: 3, S: 2, C: 4 },
      abilities: { spatial: 8, aesthetic: 7, concept: 6, execution: 6, tech: 5 },
      values: { interest: 6, growth: 5, meaning: 4 },
      workStyle: { visual: 6, longterm: 5, solo: 4 }
    },
    reality: {
      minEdu: '本科建筑 / 环境艺术相关',
      cities: ['北京', '上海', '深圳', '成都', '广州'],
      incomeRange: '7k–20k / 月',
      intensity: '高',
      aiImpact: 'AI 辅助出图与方案，但落地与规范仍需人',
      future: '向主创 / 空间策略发展'
    },
    coreSkills: ['空间能力', '审美', '概念', '技术', '执行'],
    entry: '建筑 / 环艺本科 + 作品集',
    tools: ['Blender', 'Photoshop', 'Midjourney', 'ComfyUI'],
    matchReason: '你具备空间想象与概念构建能力，适合空间类设计工作。',
    risk: '行业强度高、回报周期长，需评估现实接受度。'
  },
  {
    id: 'data_analyst',
    name: '数据分析师',
    category: '数据 / 商业',
    tier: 2,
    ideal: {
      riasec: { I: 7, C: 6, R: 4, A: 3, E: 4, S: 3 },
      abilities: { logic: 8, research: 6, execution: 6, business: 5, tech: 6 },
      values: { stability: 6, income: 6, growth: 5 },
      workStyle: { logic: 7, research: 5, solo: 5 }
    },
    reality: {
      minEdu: '本科，统计 / 数学 / 计算机加分',
      cities: ['北京', '上海', '深圳', '杭州'],
      incomeRange: '10k–28k / 月',
      intensity: '中',
      aiImpact: 'AI 工具提效，业务理解更重要',
      future: '向数据科学 / 商业分析负责人发展'
    },
    coreSkills: ['逻辑', '数据', '统计', '商业', '工具', '表达'],
    entry: '项目 + SQL/Python 基础',
    tools: ['AI Agent'],
    matchReason: '你逻辑与稳定性动机较高，适合在数据中找规律并支持决策。',
    risk: '若创造欲强、排斥重复分析，长期可能感到枯燥。'
  },
  {
    id: 'marketer',
    name: '市场 / 品牌运营',
    category: '商业 / 增长',
    tier: 2,
    ideal: {
      riasec: { E: 8, S: 6, A: 5, I: 4, C: 4, R: 2 },
      abilities: { communication: 7, business: 7, execution: 6, creativity: 5, story: 5 },
      values: { income: 6, growth: 6, prestige: 4 },
      workStyle: { teamwork: 6, feedback: 5 }
    },
    reality: {
      minEdu: '本科',
      cities: ['北京', '上海', '深圳', '杭州', '广州'],
      incomeRange: '8k–25k / 月',
      intensity: '中高',
      aiImpact: 'AI 辅助内容与投放',
      future: '向品牌 / 增长负责人发展'
    },
    coreSkills: ['沟通', '商业', '执行', '创意', '数据', '故事'],
    entry: '实习 + 运营案例',
    tools: ['AI Agent', 'Midjourney', 'Figma'],
    matchReason: '你具备影响他人与整合资源的倾向，适合把创意转化为增长。',
    risk: '节奏快、KPI 压力大，需评估抗压与重复执行接受度。'
  },
  {
    id: 'indie_creator',
    name: '独立创作者 / 个人工作室',
    category: '创意 / 自由',
    tier: 3,
    ideal: {
      riasec: { A: 9, I: 6, E: 5, R: 5, S: 3, C: 2 },
      abilities: { creativity: 8, concept: 7, visual: 7, story: 6, execution: 6, business: 5 },
      values: { freedom: 8, autonomy: 8, interest: 8, meaning: 5 },
      workStyle: { solo: 7, longterm: 6, concept: 6 }
    },
    reality: {
      minEdu: '无硬性要求，作品与个人品牌为王',
      cities: ['任意 / 远程'],
      incomeRange: '极度波动，0–50k+',
      intensity: '高（自我驱动）',
      aiImpact: 'AI 极大降低个人创作门槛',
      future: '向个人 IP / 小型工作室发展'
    },
    coreSkills: ['创意', '概念', '视觉', '故事', '执行', '商业'],
    entry: '持续输出作品 + 积累受众',
    tools: ['Midjourney', 'AI视频工具', 'ComfyUI', 'Blender', 'After Effects', 'AI Agent'],
    matchReason: '你高度向往自由与自主，创造欲强，是独立创作的潜在画像。',
    risk: '收入与稳定性极不确定，建议先有商业项目经验再过渡。'
  },
  {
    id: 'academic_researcher',
    name: '学术研究 / 读博深造',
    category: '研究 / 学术',
    tier: 3,
    ideal: {
      riasec: { I: 9, A: 4, R: 3, S: 3, E: 2, C: 5 },
      abilities: { research: 9, logic: 8, concept: 6, communication: 5 },
      values: { growth: 7, meaning: 6, prestige: 5, interest: 7 },
      workStyle: { longterm: 8, solo: 6, research: 8 }
    },
    reality: {
      minEdu: '研究生起步，通常需博士',
      cities: ['高校所在城市'],
      incomeRange: '在读补贴 3k–8k，教职 10k–30k',
      intensity: '高（脑力）',
      aiImpact: 'AI 辅助文献与写作',
      future: '向教职 / 研究科学家发展'
    },
    coreSkills: ['研究', '逻辑', '写作', '批判性思维', '坚持'],
    entry: '研究生 + 论文产出',
    tools: ['AI Agent'],
    matchReason: '你深度倾向研究问题本身，适合长期学术探索。',
    risk: '周期长、回报慢，需评估现实经济与稳定性需求。'
  },
  {
    id: 'accountant',
    name: '财务 / 审计（常规型）',
    category: '财务 / 稳定',
    tier: 3,
    ideal: {
      riasec: { C: 9, R: 3, E: 4, I: 3, S: 2, A: 1 },
      abilities: { logic: 7, execution: 7, tech: 4, business: 5 },
      values: { stability: 8, income: 5, balance: 5 },
      workStyle: { logic: 6, deadline: 5 }
    },
    reality: {
      minEdu: '本科财务 / 会计相关',
      cities: ['各主要城市'],
      incomeRange: '6k–18k / 月',
      intensity: '中（季节性高）',
      aiImpact: '基础核算被 AI 替代，分析岗价值上升',
      future: '向财务负责人 / 分析发展'
    },
    coreSkills: ['逻辑', '执行', '规范', '细致', '工具'],
    entry: '财务本科 + 证书',
    tools: ['AI Agent'],
    matchReason: '若你稳定与逻辑动机突出、接受重复流程，可作为稳妥备选。',
    risk: '与高创造欲画像冲突，长期可能感到枯燥。'
  },
  {
    id: 'psychological_counselor',
    name: '心理咨询师',
    category: '心理 / 助人',
    tier: 2,
    ideal: {
      riasec: { S: 8, I: 7, A: 5, E: 4, C: 3, R: 2 },
      abilities: { communication: 8, research: 7, logic: 6, creativity: 5 },
      values: { meaning: 8, growth: 7, balance: 7 },
      workStyle: { teamwork: 6, longterm: 5, research: 5 }
    },
    reality: {
      minEdu: '本科心理学 / 咨询相关，二级心理咨询师证书为加分项',
      cities: ['北京', '上海', '深圳', '杭州', '广州', '成都'],
      incomeRange: '6k–20k / 月（机构），独立执业差异大',
      intensity: '中高（情绪劳动）',
      aiImpact: 'AI 辅助资料与初筛，但深度共情与干预仍需人',
      future: '心理健康需求持续增长，向资深咨询师 / 督导发展'
    },
    coreSkills: ['倾听', '共情', '沟通', '研究', '觉察', '边界感'],
    entry: '心理学本科 + 咨询培训 + 实习督导',
    tools: ['AI Agent'],
    matchReason: '你具备较强的人际敏感度与研究倾向，适合在深度关系中帮助他人探索自我。',
    risk: '情绪劳动强度高，需警惕共情疲劳与自我耗竭。'
  },
  {
    id: 'educator',
    name: '教育工作者 / 教师',
    category: '教育 / 育人',
    tier: 2,
    ideal: {
      riasec: { S: 8, E: 7, I: 5, A: 4, C: 3, R: 2 },
      abilities: { communication: 8, execution: 7, research: 6, creativity: 5 },
      values: { meaning: 8, stability: 7, growth: 6 },
      workStyle: { teamwork: 7, deadline: 6, longterm: 5 }
    },
    reality: {
      minEdu: '本科师范 / 教育相关，教师资格证',
      cities: ['全国各城市'],
      incomeRange: '5k–15k / 月（体制内），市场化机构差异大',
      intensity: '中高',
      aiImpact: 'AI 辅助备课与个性化学习，课堂管理与情感连接不可替代',
      future: '教育数字化转型，向教学管理 / 课程研发发展'
    },
    coreSkills: ['沟通', '表达', '执行', '组织', '耐心', '课程设计'],
    entry: '师范本科 + 教资 + 实习',
    tools: ['AI Agent', '在线教学平台'],
    matchReason: '你在沟通与执行上表现均衡，且重视意义与稳定，适合长期育人工作。',
    risk: '体制内晋升慢、市场化机构 KPI 压力大，需评估具体环境。'
  },
  {
    id: 'management_consultant',
    name: '管理咨询顾问',
    category: '咨询 / 商业',
    tier: 1,
    ideal: {
      riasec: { I: 8, E: 7, C: 6, S: 4, A: 3, R: 2 },
      abilities: { logic: 8, research: 8, communication: 7, business: 7 },
      values: { income: 8, growth: 8, prestige: 7 },
      workStyle: { logic: 7, teamwork: 7, deadline: 6 }
    },
    reality: {
      minEdu: '本科 / 研究生，商科或复合背景',
      cities: ['北京', '上海', '深圳', '广州', '成都'],
      incomeRange: '15k–50k+ / 月（Tier1 更高）',
      intensity: '高（出差频繁）',
      aiImpact: 'AI 加速行业研究与数据处理，洞察与交付能力更稀缺',
      future: '向项目经理 / 合伙人或行业专家发展'
    },
    coreSkills: ['逻辑', '研究', '沟通', '商业', '结构化思维', '抗压'],
    entry: '本科 / 研究生 + 实习 + 案例面试',
    tools: ['AI Agent', 'PPT', '行业数据库'],
    matchReason: '你在逻辑、研究与沟通上均表现突出，且追求高成长与高收入，适合高强度咨询工作。',
    risk: '强度极高、出差多，需评估是否接受牺牲生活质量。'
  },
  {
    id: 'software_engineer',
    name: '软件工程师',
    category: '技术 / 互联网',
    tier: 1,
    ideal: {
      riasec: { I: 8, R: 7, C: 6, A: 3, E: 3, S: 2 },
      abilities: { logic: 8, tech: 8, execution: 8, research: 6 },
      values: { growth: 8, income: 7, stability: 7 },
      workStyle: { logic: 8, solo: 6, longterm: 6 }
    },
    reality: {
      minEdu: '本科计算机 / 软件相关，自学路径也可行',
      cities: ['北京', '上海', '深圳', '杭州', '广州', '成都', '远程'],
      incomeRange: '15k–50k+ / 月',
      intensity: '中高',
      aiImpact: 'AI 辅助编码与调试，系统设计与业务理解更关键',
      future: 'AI 时代持续进化，向架构师 / 技术管理发展'
    },
    coreSkills: ['逻辑', '技术', '执行', '系统思维', '学习能力'],
    entry: '本科 CS + 项目 + 算法；或训练营 / 自学路径',
    tools: ['AI Agent', 'GitHub', 'VS Code', '云平台'],
    matchReason: '你具备强逻辑与技术学习倾向，且重视成长与稳定，适合工程化问题解决。',
    risk: '技术迭代快、需持续学习，长期伏案可能影响健康。'
  },
  {
    id: 'securities_sales',
    name: '证券 / 金融销售',
    category: '金融 / 销售',
    tier: 2,
    ideal: {
      riasec: { E: 8, S: 6, C: 5, I: 4, A: 2, R: 2 },
      abilities: { communication: 8, business: 7, execution: 7 },
      values: { income: 8, prestige: 7, growth: 6 },
      workStyle: { teamwork: 6, deadline: 6, feedback: 5 }
    },
    reality: {
      minEdu: '本科金融 / 经济相关，证券从业资格',
      cities: ['北京', '上海', '深圳', '广州'],
      incomeRange: '底薪 8k–15k，提成差异极大',
      intensity: '中高（随市场波动）',
      aiImpact: 'AI 辅助客户分析与产品匹配，信任关系仍需人维护',
      future: '向资深客户经理 / 投资顾问发展'
    },
    coreSkills: ['沟通', '商业', '执行', '市场敏感度', '客户关系'],
    entry: '本科 + 证券从业 + 销售实习',
    tools: ['AI Agent', '行情终端', 'CRM'],
    matchReason: '你在沟通与商业上表现突出，且追求高收入与声望，适合结果驱动的金融销售。',
    risk: '收入高度依赖市场与个人业绩，波动大、淘汰率高。'
  },
  {
    id: 'finance_manager',
    name: '金融管理 / 投资',
    category: '金融 / 管理',
    tier: 1,
    ideal: {
      riasec: { I: 8, C: 7, E: 6, S: 4, A: 3, R: 3 },
      abilities: { logic: 8, business: 8, research: 7 },
      values: { income: 8, stability: 7, prestige: 6 },
      workStyle: { logic: 7, research: 6, deadline: 5 }
    },
    reality: {
      minEdu: '本科金融 / 会计 / 经济相关，CFA / CPA 加分',
      cities: ['北京', '上海', '深圳', '广州', '杭州'],
      incomeRange: '15k–40k+ / 月',
      intensity: '中高',
      aiImpact: 'AI 加速数据分析与建模，决策与风控仍需人判断',
      future: '向投资经理 / 财务总监 / 风控负责人发展'
    },
    coreSkills: ['逻辑', '商业', '研究', '数据', '风控', '决策'],
    entry: '本科金融 + 证书 + 实习',
    tools: ['AI Agent', 'Wind', 'Bloomberg', 'Excel'],
    matchReason: '你逻辑与商业思维突出，且追求稳定高收入，适合需要深度分析的金融管理岗位。',
    risk: '市场风险与合规要求高，需持续学习与考证。'
  },
  {
    id: 'sports_professional',
    name: '体育行业',
    category: '体育 / 运动',
    tier: 2,
    ideal: {
      riasec: { R: 8, S: 7, E: 6, I: 3, C: 2, A: 2 },
      abilities: { execution: 8, communication: 7 },
      values: { interest: 8, freedom: 7, balance: 7 },
      workStyle: { teamwork: 7, deadline: 6, feedback: 6 }
    },
    reality: {
      minEdu: '本科体育 / 运动相关，专项技能证书',
      cities: ['北京', '上海', '广州', '深圳', '成都', '各体育城市'],
      incomeRange: '6k–30k+ / 月（因项目与级别差异大）',
      intensity: '高（体能）',
      aiImpact: 'AI 辅助训练分析与 Injury 预防，实际训练与教学仍需人',
      future: '向教练 / 体育管理 / 运动康复方向发展'
    },
    coreSkills: ['执行', '沟通', '团队合作', '专项技能', '抗压'],
    entry: '体育本科 / 专项证书 + 实习',
    tools: ['运动追踪', 'AI Agent'],
    matchReason: '你在执行与团队协作上表现突出，且重视兴趣与自由，适合体育相关工作。',
    risk: '职业生命周期短、收入不稳定，需规划退役后发展。'
  },
  {
    id: 'tourism_professional',
    name: '旅游行业',
    category: '旅游 / 服务',
    tier: 2,
    ideal: {
      riasec: { S: 8, E: 7, R: 6, A: 4, C: 3, I: 2 },
      abilities: { communication: 8, execution: 7, research: 5 },
      values: { freedom: 8, meaning: 7, balance: 6 },
      workStyle: { teamwork: 6, feedback: 5, deadline: 5 }
    },
    reality: {
      minEdu: '本科旅游管理 / 酒店管理相关',
      cities: ['各旅游城市', '远程'],
      incomeRange: '5k–18k / 月',
      intensity: '中高（季节性波动）',
      aiImpact: 'AI 辅助行程规划与客户匹配，体验与服务仍需人',
      future: '向产品经理 / 目的地营销 / 文旅策划发展'
    },
    coreSkills: ['沟通', '执行', '组织', '文化感知', '服务意识'],
    entry: '旅游 / 酒店本科 + 实习',
    tools: ['AI Agent', '预订平台', 'CRM'],
    matchReason: '你在沟通与执行上均衡，且向往自由与文化体验，适合旅游行业。',
    risk: '受经济与政策波动影响大、节假日无休。'
  },
  {
    id: 'pet_professional',
    name: '宠物行业',
    category: '宠物 / 服务',
    tier: 2,
    ideal: {
      riasec: { S: 8, R: 7, E: 6, I: 4, A: 3, C: 2 },
      abilities: { communication: 7, execution: 7, research: 6 },
      values: { meaning: 8, balance: 7, stability: 6 },
      workStyle: { teamwork: 5, longterm: 5, feedback: 5 }
    },
    reality: {
      minEdu: '本科动物医学 / 宠物相关，或行业培训证书',
      cities: ['北京', '上海', '深圳', '广州', '成都', '杭州'],
      incomeRange: '5k–15k / 月（门店），自营差异大',
      intensity: '中',
      aiImpact: 'AI 辅助健康监测与客户管理，照护与诊断仍需人',
      future: '向店长 / 宠物医生 / 自营门店发展'
    },
    coreSkills: ['沟通', '执行', '观察力', '动物护理', '客户服务'],
    entry: '动物医学相关 + 实习 / 培训证书',
    tools: ['AI Agent', '宠物健康监测'],
    matchReason: '你在人际沟通与执行上均衡，且重视意义与平衡，适合宠物服务行业。',
    risk: '薪资普遍偏低、需亲力亲为，创业成功率不高。'
  },
  {
    id: 'lawyer',
    name: '律师',
    category: '法律 / 专业',
    tier: 3,
    ideal: {
      riasec: { I: 8, E: 7, C: 7, S: 5, A: 3, R: 2 },
      abilities: { logic: 8, communication: 8, research: 8 },
      values: { income: 8, prestige: 8, growth: 7 },
      workStyle: { logic: 8, research: 7, deadline: 6 }
    },
    reality: {
      minEdu: '本科法学，法律职业资格证（法考）',
      cities: ['北京', '上海', '深圳', '广州', '成都'],
      incomeRange: '8k–50k+ / 月（合伙人更高）',
      intensity: '高',
      aiImpact: 'AI 加速法律检索与文书起草，出庭与策略仍需人',
      future: '向资深律师 / 合伙人 / 法务总监发展'
    },
    coreSkills: ['逻辑', '研究', '沟通', '文书', '辩论', '抗压'],
    entry: '法学本科 + 法考 + 实习',
    tools: ['AI Agent', '法律数据库', '文书工具'],
    matchReason: '你逻辑与沟通能力突出，且追求声望与成长，适合需要深度思辨的法律工作。',
    risk: '前几年收入低、成长慢，案源与晋升高度依赖个人能力。'
  },
  {
    id: 'medical_doctor',
    name: '医生 / 医疗行业',
    category: '医疗 / 专业',
    tier: 3,
    ideal: {
      riasec: { I: 8, R: 7, S: 7, C: 6, A: 2, E: 3 },
      abilities: { logic: 8, research: 7, communication: 7, execution: 8 },
      values: { meaning: 8, prestige: 7, stability: 7 },
      workStyle: { logic: 7, longterm: 6, teamwork: 6 }
    },
    reality: {
      minEdu: '临床医学生（5+3 年制），规培 + 执业医师证',
      cities: ['全国各医院所在城市'],
      incomeRange: '规培 3k–8k，执业后 10k–30k+',
      intensity: '高（责任重大）',
      aiImpact: 'AI 辅助诊断与影像分析，医患沟通与最终决策仍需人',
      future: '向专科医生 / 科室主任 / 医学研究发展'
    },
    coreSkills: ['逻辑', '研究', '沟通', '执行', '抗压', '学习能力'],
    entry: '临床医学本硕博 + 规培 + 执业医师考试',
    tools: ['AI Agent', '医疗信息化系统'],
    matchReason: '你在逻辑、研究与沟通上均衡，且重视意义与稳定，适合长期医疗职业发展。',
    risk: '培养周期长、工作强度高、医患关系复杂，需谨慎评估。'
  },
  {
    id: 'hr_professional',
    name: '人力资源 / 组织发展',
    category: 'HR / 组织',
    tier: 2,
    ideal: {
      riasec: { S: 8, E: 7, C: 5, I: 4, A: 3, R: 2 },
      abilities: { communication: 8, business: 6, research: 5 },
      values: { balance: 8, stability: 7, meaning: 6 },
      workStyle: { teamwork: 7, feedback: 6, deadline: 5 }
    },
    reality: {
      minEdu: '本科人力资源 / 心理 / 管理相关',
      cities: ['北京', '上海', '深圳', '杭州', '广州'],
      incomeRange: '8k–25k / 月',
      intensity: '中',
      aiImpact: 'AI 辅助招聘筛选与数据分析，组织判断与文化建设不可替代',
      future: '向 HRBP / 组织发展负责人 / 人力总监发展'
    },
    coreSkills: ['沟通', '组织', '研究', '洞察', '协调', ' business'],
    entry: '本科 HR / 心理 + 实习',
    tools: ['AI Agent', 'HR 系统'],
    matchReason: '你在沟通与组织协调上表现突出，且重视平衡与稳定，适合组织类岗位。',
    risk: '容易陷入行政事务，需主动向业务伙伴角色转型。'
  },
  {
    id: 'social_worker',
    name: '社会工作者 / NGO',
    category: '公益 / 社会',
    tier: 2,
    ideal: {
      riasec: { S: 8, I: 7, A: 6, E: 4, C: 2, R: 2 },
      abilities: { communication: 8, research: 7, creativity: 6 },
      values: { meaning: 8, freedom: 7, balance: 6 },
      workStyle: { teamwork: 6, research: 5, longterm: 5 }
    },
    reality: {
      minEdu: '本科社工 / 心理 / 公共政策相关',
      cities: ['北京', '上海', '广州', '深圳', '成都', '各地 NGO 集中城市'],
      incomeRange: '4k–12k / 月（NGO），体制内略高',
      intensity: '中高（情感消耗）',
      aiImpact: 'AI 辅助项目管理与数据可视化，一线服务仍需人',
      future: '向项目负责人 / 政策倡导 / 社会企业发展'
    },
    coreSkills: ['沟通', '研究', '创意', '共情', '资源整合'],
    entry: '社工本科 + 实习 / NGO 经验',
    tools: ['AI Agent'],
    matchReason: '你重视意义与自由，且具备人际敏感度与研究能力，适合公益与社会服务领域。',
    risk: '收入低、资源有限，需有长期情怀与自我滋养能力。'
  },
  {
    id: 'industrial_engineer',
    name: '机械 / 工业工程师',
    category: '工程 / 制造',
    tier: 2,
    ideal: {
      riasec: { R: 8, I: 7, C: 6, A: 3, E: 3, S: 3 },
      abilities: { logic: 8, tech: 8, execution: 7, spatial: 7 },
      values: { stability: 8, income: 7, growth: 7 },
      workStyle: { logic: 7, longterm: 6, solo: 5 }
    },
    reality: {
      minEdu: '本科机械 / 工业工程 / 自动化相关',
      cities: ['各制造业集中城市'],
      incomeRange: '8k–25k / 月',
      intensity: '中',
      aiImpact: 'AI 辅助设计与仿真，系统集成与现场问题仍需人',
      future: '向技术负责人 / 工业工程师 / 智能制造方向发展'
    },
    coreSkills: ['逻辑', '技术', '执行', '空间', '系统思维'],
    entry: '工科本科 + 实习',
    tools: ['AI Agent', 'CAD', '仿真软件'],
    matchReason: '你逻辑与技术学习倾向突出，且追求稳定成长，适合工程类岗位。',
    risk: '行业周期波动，部分岗位工作环境较辛苦。'
  },
  {
    id: 'chef_restaurant',
    name: '厨师 / 餐饮管理',
    category: '餐饮 / 服务',
    tier: 2,
    ideal: {
      riasec: { R: 8, E: 6, S: 6, A: 6, C: 3, I: 2 },
      abilities: { execution: 8, creativity: 7, aesthetic: 7, business: 6 },
      values: { freedom: 7, balance: 6, meaning: 6 },
      workStyle: { teamwork: 7, deadline: 6, feedback: 5 }
    },
    reality: {
      minEdu: '无硬性学历要求，烹饪学校 / 学徒路径',
      cities: ['各城市'],
      incomeRange: '5k–20k / 月（厨师），管理岗更高',
      intensity: '高（体力 + 时间不规律）',
      aiImpact: 'AI 辅助菜单设计与成本管理，烹饪技艺与门店运营不可替代',
      future: '向主厨 / 餐厅经理 / 自营品牌发展'
    },
    coreSkills: ['执行', '创意', '品味', '管理', '团队合作'],
    entry: '烹饪学校 / 学徒 + 实际经验',
    tools: ['AI Agent'],
    matchReason: '你在执行与创意上均衡，且重视自由与体验，适合餐饮行业。',
    risk: '工作强度大、时间不规律、行业利润薄。'
  },
  {
    id: 'photographer',
    name: '摄影师',
    category: '影像 / 创意',
    tier: 2,
    ideal: {
      riasec: { A: 8, R: 6, E: 6, S: 3, C: 2, I: 4 },
      abilities: { visual: 8, aesthetic: 8, creativity: 7, story: 6 },
      values: { freedom: 8, interest: 8, balance: 6 },
      workStyle: { visual: 7, solo: 6, concept: 5 }
    },
    reality: {
      minEdu: '无硬性要求，科班 / 自学 / 学徒均可',
      cities: ['北京', '上海', '深圳', '广州', '成都'],
      incomeRange: '6k–30k+ / 月（自由职业波动大）',
      intensity: '中高（项目制）',
      aiImpact: 'AI 辅助修图与创意生成，个人风格与现场把控仍稀缺',
      future: '向摄影总监 / 创意导演 / 个人 IP 发展'
    },
    coreSkills: ['视觉', '审美', '创意', '故事', '沟通', '器材'],
    entry: '作品集 + 实习 / 学徒',
    tools: ['Photoshop', 'Lightroom', 'Midjourney', 'AI Agent'],
    matchReason: '你视觉审美与创造力突出，且向往自由，适合影像创作类工作。',
    risk: '收入不稳定、竞争激烈，需持续打造个人风格。'
  },
  {
    id: 'translator',
    name: '翻译 / 本地化',
    category: '语言 / 文化',
    tier: 2,
    ideal: {
      riasec: { S: 6, I: 7, A: 6, E: 3, C: 3, R: 2 },
      abilities: { communication: 8, research: 6, creativity: 6 },
      values: { freedom: 8, balance: 7, growth: 6 },
      workStyle: { solo: 7, longterm: 6, research: 5 }
    },
    reality: {
      minEdu: '本科语言 / 翻译相关，翻译证书加分',
      cities: ['北京', '上海', '深圳', '广州', '远程'],
      incomeRange: '6k–20k / 月（全职），自由译员按项目计',
      intensity: '中',
      aiImpact: 'AI 辅助初译与术语管理，文化适配与把关仍需人',
      future: '向高级译审 / 本地化经理 / 自由译者发展'
    },
    coreSkills: ['沟通', '语言', '文化', '研究', '细致', '表达'],
    entry: '语言本科 + 实习 / 证书',
    tools: ['AI Agent', 'CAT 工具', '词典'],
    matchReason: '你在语言与研究上表现突出，且重视自由与平衡，适合翻译与本地化工作。',
    risk: '基础翻译收入低、竞争激烈，需深耕专业领域。'
  },
  {
    id: 'game_designer',
    name: '游戏策划 / 开发',
    category: '游戏 / 创意',
    tier: 2,
    ideal: {
      riasec: { A: 8, I: 7, E: 6, R: 6, C: 4, S: 3 },
      abilities: { creativity: 8, concept: 8, logic: 7, communication: 7 },
      values: { interest: 8, growth: 7, freedom: 6 },
      workStyle: { concept: 7, teamwork: 6, logic: 6 }
    },
    reality: {
      minEdu: '本科，游戏 / 计算机 / 设计相关',
      cities: ['深圳', '广州', '上海', '北京', '成都', '杭州'],
      incomeRange: '12k–40k+ / 月',
      intensity: '高（项目制加班）',
      aiImpact: 'AI 辅助内容生成与数值调试，核心玩法设计与体验判断不可替代',
      future: '向主策划 / 制作人 / 独立游戏开发者发展'
    },
    coreSkills: ['创意', '概念', '逻辑', '沟通', '系统设计', '审美'],
    entry: '本科 + 游戏作品 / Demo + 实习',
    tools: ['AI Agent', 'Unity', 'Unreal', '游戏引擎'],
    matchReason: '你在创意与概念上表现突出，且热爱游戏，适合需要系统思维的游戏策划。',
    risk: '行业加班文化普遍、项目周期长，需评估抗压能力。'
  },
  {
    id: 'urban_planner',
    name: '城市规划师',
    category: '规划 / 空间',
    tier: 2,
    ideal: {
      riasec: { I: 7, R: 7, A: 6, C: 6, E: 3, S: 4 },
      abilities: { logic: 7, spatial: 8, research: 7, concept: 6 },
      values: { meaning: 8, growth: 7, stability: 7 },
      workStyle: { logic: 7, research: 6, longterm: 6 }
    },
    reality: {
      minEdu: '本科城乡规划 / 建筑 / 地理相关，注册规划师加分',
      cities: ['北京', '上海', '广州', '深圳', '成都', '杭州'],
      incomeRange: '8k–25k / 月',
      intensity: '中',
      aiImpact: 'AI 辅助数据分析与方案模拟，城市洞察与利益协调仍需人',
      future: '向注册规划师 / 规划总监 / 城市研究方向发展'
    },
    coreSkills: ['空间', '逻辑', '研究', '概念', '协调', '表达'],
    entry: '规划本科 + 实习 + 作品集',
    tools: ['AI Agent', 'GIS', 'CAD', '规划软件'],
    matchReason: '你在空间与逻辑上表现均衡，且重视意义与稳定，适合长期城市规划工作。',
    risk: '行业受政策影响大、周期长，需评估耐心与资源。'
  },
  {
    id: 'product_operator',
    name: '产品运营 / 增长',
    category: '产品 / 增长',
    tier: 2,
    ideal: {
      riasec: { E: 8, S: 7, I: 6, C: 5, A: 3, R: 2 },
      abilities: { communication: 8, business: 8, execution: 7, research: 5 },
      values: { income: 8, growth: 8, prestige: 6 },
      workStyle: { teamwork: 7, deadline: 6, feedback: 6 }
    },
    reality: {
      minEdu: '本科，专业不限',
      cities: ['北京', '上海', '深圳', '杭州', '广州'],
      incomeRange: '10k–30k / 月',
      intensity: '中高',
      aiImpact: 'AI 辅助用户分析与自动化运营，策略与创意仍需人',
      future: '向运营负责人 / 增长负责人 / 产品经理发展'
    },
    coreSkills: ['沟通', '商业', '执行', '数据', '创意', '用户思维'],
    entry: '本科 + 运营实习 / 项目经验',
    tools: ['AI Agent', '数据分析工具', '运营平台'],
    matchReason: '你在沟通与商业思维上表现突出，且追求快速成长与收入，适合产品运营。',
    risk: 'KPI 压力大、节奏快，需评估抗压与持续学习能力。'
  }
]

// 合并战略层数据
export const careers: Career[] = baseCareers.map((c) => ({
  ...c,
  ...(careerStrategy[c.id] || {})
})) as Career[]

export const careerMap: Record<string, Career> = Object.fromEntries(
  careers.map((c) => [c.id, c])
)
