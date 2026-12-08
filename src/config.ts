/**
 * 站点全局配置
 * 后期改内容：公司名、电话、邮箱、地址、备案号等只需修改这里，全站自动同步。
 */
export const site = {
  name: '云科网络',
  nameEn: 'YUNKE TECH',
  tagline: '专注企业数字化解决方案',
  description: '云科网络为企业提供专业的软件开发、系统集成与数字化咨询服务，助力业务高效增长。',
  phone: '400-000-0000',
  email: 'hello@yunmax.cn',
  address: '浙江省宁波市',
  icp: '浙ICP备00000000号',
};

export const nav = [
  { label: '首页', href: '/' },
  { label: '关于我们', href: '/about/' },
  { label: '产品服务', href: '/services/' },
  { label: '新闻动态', href: '/news/' },
  { label: '联系我们', href: '/contact/' },
];

export const services = [
  {
    title: '软件开发',
    desc: 'Web 应用、移动应用、企业管理系统定制开发，从需求到交付全流程保障。',
    icon: 'code',
  },
  {
    title: '系统集成',
    desc: '打通企业各业务系统，统一数据与流程，让信息流转更顺畅。',
    icon: 'layers',
  },
  {
    title: '数字化转型咨询',
    desc: '结合行业实践，为企业规划可落地的数字化升级路径。',
    icon: 'compass',
  },
  {
    title: '技术运维服务',
    desc: '7×24 小时监控与响应，保障系统稳定、安全、持续运行。',
    icon: 'shield',
  },
];
