/**
 * 站点全局配置
 * 后期改内容：公司名、电话、邮箱、地址、备案号等只需修改这里，全站自动同步。
 */
export const site = {
  name: '云极致（杭州）科技有限公司',
  shortName: '云极致',
  nameEn: 'YUNJIZHI TECH',
  tagline: '技术服务与商贸并举',
  description: '云极致（杭州）科技有限公司业务涵盖软件开发、技术服务与咨询、计算机网络工程、电子及通信设备商贸、进出口业务，以及轻工、工艺、纺织、服装、照明等产品的设计研发与销售，为客户提供多元化综合服务。',
  contactName: '林先生',
  phone: '18868150989',
  wechat: '微信同号',
  email: 'lhh@yunmax.cn',
  address: '浙江省杭州市',
  icp: '浙ICP备00000000号',
};

export const nav = [
  { label: '首页', href: '/' },
  { label: '关于我们', href: '/about/' },
  { label: '产品服务', href: '/services/' },
  { label: '新闻动态', href: '/news/' },
  { label: '联系我们', href: '/contact/' },
];

// 由公司经营范围提炼的核心服务（共 6 项）
export const services = [
  {
    title: '软件开发',
    desc: '应用软件定制开发，从需求到交付全流程保障，满足企业个性化业务场景。',
    icon: 'code',
  },
  {
    title: '技术服务与咨询',
    desc: '技术开发、咨询、交流、转让与推广，提供信息技术咨询及网络技术服务。',
    icon: 'compass',
  },
  {
    title: '网络工程与集成',
    desc: '承包计算机网络工程，计算机软硬件及网络系统成果转让与系统集成。',
    icon: 'layers',
  },
  {
    title: '商贸与互联网销售',
    desc: '批发零售电子计算机及配件、电子产品及通信设备，开展互联网销售及国内广告设计制作代理。',
    icon: 'store',
  },
  {
    title: '进出口业务',
    desc: '货物进出口、技术进出口及进出口代理，经营各类商品的进出口业务。',
    icon: 'globe',
  },
  {
    title: '轻工产品设计与销售',
    desc: '轻工业品、工艺品、纺织品、服装、照明及家居装饰品的设计研发、技术服务与销售。',
    icon: 'box',
  },
];
