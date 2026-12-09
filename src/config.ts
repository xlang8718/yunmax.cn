/**
 * 站点全局配置
 * 后期改内容：公司名、电话、邮箱、地址、备案号等只需修改这里，全站自动同步。
 */
export const site = {
  name: '云极致（杭州）科技有限公司',
  shortName: '云极致',
  nameEn: 'YUNJIZHI TECH',
  tagline: '专注企业数字化技术服务',
  description: '云极致（杭州）科技有限公司专注软件定制开发、技术服务与咨询、计算机网络工程与集成，以及云环境部署、Linux 运维、数据库管理等运维技术服务，为企业提供稳定可靠的技术支撑。',
  contactName: '林先生',
  phone: '18868150989',
  wechat: '微信同号',
  email: 'lhh@yunmax.cn',
  address: '浙江省杭州市',
  icp: '', // 备案号下来后填这里，页脚会自动显示
};

export const nav = [
  { label: '首页', href: '/' },
  { label: '产品服务', href: '/services/', dropdown: true },
  { label: '案例中心', href: '/#cases' },
  { label: '知识库', href: 'https://devops.yunmax.cn/', external: true },
  { label: '关于我们', href: '/about/' },
];

// 由公司业务提炼的核心技术服务（共 4 项，纯 IT 技术定位）
// 卡片样式参考 fit2cloud 产品项：图标 + 产品名 + 一句话定位 + 数字指标 + 整卡可点
// metric 为服务能力指标（真实业务覆盖范围，不编造客户数据）
// anchor 对应服务页区块 id，供首页卡片/导航下拉精准跳转
export const services = [
  {
    title: '软件开发',
    tagline: '按需定制，从需求到交付',
    desc: '应用软件定制开发，从需求到交付全流程保障，满足企业个性化业务场景。',
    metric: '全流程',
    metricLabel: '需求到交付',
    icon: 'code',
    anchor: 'dev',
  },
  {
    title: '技术服务与咨询',
    tagline: '技术赋能，全程陪伴',
    desc: '技术开发、咨询、交流、转让与推广，提供信息技术咨询及网络技术服务。',
    metric: '6 类',
    metricLabel: '技术服务方向',
    icon: 'compass',
    anchor: 'dev',
  },
  {
    title: '网络工程与集成',
    tagline: '稳定架构，可靠集成',
    desc: '承包计算机网络工程，计算机软硬件及网络系统成果转让与系统集成。',
    metric: '端到端',
    metricLabel: '工程与集成',
    icon: 'layers',
    anchor: 'dev',
  },
  {
    title: '运维技术服务',
    tagline: '让环境稳定跑起来，有人管',
    desc: '云环境部署、Linux 运维、数据库管理、应用上线与轻量开发，远程交付，按需评估报价。',
    metric: '5 大',
    metricLabel: '运维能力模块',
    icon: 'server',
    anchor: 'ops',
    badge: 'HOT', // 下拉菜单角标，对齐 fit2cloud 的热门标记；不需要可删
  },
];

// 首页 Hero 下方的资讯横幅（对齐 fit2cloud 悬浮胶囊：标签 + 标题 + 高亮副文案 + 按钮）
export const newsBanner = {
  label: '最新消息',
  title: '企业数字化技术服务全新升级，一站式覆盖',
  descPrefix: '软件开发、技术咨询、系统集成与运维支撑 · ',
  descHighlight: '4 大核心服务',
  descSuffix: ' · 远程交付，7×24 响应支持',
  link: '/news/',
  linkText: '查看详情',
};

// 首页数据区（对齐 fit2cloud「服务超过…用户」统计区，用真实服务能力表述，不编造客户数字）
export const stats = [
  { value: '多年', unit: '', label: '技术深耕', desc: '专注企业数字化技术服务' },
  { value: '4', unit: '大', label: '核心服务', desc: '软件 · 技术 · 集成 · 运维' },
  { value: '端到端', unit: '', label: '交付流程', desc: '从需求到上线全程陪伴' },
  { value: '7×24', unit: '', label: '响应支持', desc: '远程交付，问题及时响应' },
];

// 服务场景区（对齐 fit2cloud 案例图片墙，展示真实服务场景而非编造客户案例）
export const scenarios = [
  { title: '企业管理系统', desc: '定制开发贴合业务的软件系统', icon: 'code' },
  { title: '云环境部署', desc: '云服务器初始化与环境搭建', icon: 'server' },
  { title: '数据库运维', desc: 'MySQL / Redis 备份、迁移与维护', icon: 'layers' },
  { title: '网络工程集成', desc: '计算机网络工程与系统集成', icon: 'compass' },
  { title: '应用上线排障', desc: '反向代理、监控、日志与备份', icon: 'shield' },
  { title: '自动化脚本', desc: 'Shell / Python 小工具与任务', icon: 'layers' },
];

// 运维服务的详细内容（展示在产品服务页）
export const opsService = {
  title: '运维技术服务',
  badge: '', // 顶部徽章，留空则不显示（已移除兼职相关表述）
  heroTitle: 'IT运维 · 部署 · 开发',
  subtitle: '多年实战经验，面向小企业与个人团队，把环境搭好、问题排掉，交付一个能跑、有人管的环境。',
  heroCta: '有需求先私信，免费评估方案',
  highlights: ['远程交付', '响应及时', '按需报价', '沟通透明'],
  tags: ['云环境部署', 'Linux 运维', '数据库管理', '应用部署上线', '轻量开发定制', '部署透明'],
  items: [
    { t: '云环境部署', d: '阿里云 / 腾讯云 / 云服务器初始化、环境搭建、域名与 SSL 证书配置。' },
    { t: 'Linux 运维', d: '系统安装配置、环境部署、权限与安全加固、故障排查、性能优化。' },
    { t: '数据库管理', d: 'MySQL / Redis 等安装、备份、主从、迁移与日常维护。' },
    { t: '应用部署', d: '项目上线、调试、反向代理、监控、日志与备份方案。' },
    { t: '轻量开发', d: 'Shell / Python 脚本、小工具、自动化任务、功能小定制。' },
  ],
  way: '远程交付，按需报价；先沟通判断可行性，不浪费彼此时间；过程同步进度、部署透明，交付后保留一段时间答疑。',
  process: [
    { n: '01', t: '描述场景', d: '私信说明系统、环境、当前问题或想做的事。' },
    { n: '02', t: '评估报价', d: '评估工作量并给出报价，确认后开工。' },
    { n: '03', t: '远程交付', d: '远程完成交付，验收无误后收尾。' },
  ],
  exclude: '不承接违法违规、翻墙、破解、薅羊毛类需求。',
  cta: '有需求先联系我们，描述场景、把报错或部署目标发过来，免费帮你评估方案是否可做。',
};
