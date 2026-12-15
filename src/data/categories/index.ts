export interface CategoryDef {
  id: string;
  name: string;
  en: string;
  href: string;
  description: string;
}

export const CATEGORIES: CategoryDef[] = [
  {
    id: 'recommendation',
    name: '机场推荐与选购',
    en: 'Recommendations',
    href: '/recommendations/',
    description: '2027机场推荐、2027梯子推荐、排行榜方法论、套餐价格与品牌横向对比。',
  },
  {
    id: 'review',
    name: '机场品牌评测',
    en: 'Brand Reviews',
    href: '/airports/',
    description: '围绕收录品牌展开的独立档案拆解、套餐单价分析、优势局限与核验记录。',
  },
  {
    id: 'lines',
    name: '线路架构专题',
    en: 'Routing & Lines',
    href: '/lines/',
    description: '中转、BGP、直连、IPLC 与 IEPL 专线线路的技术原理与选择权衡。',
  },
  {
    id: 'ip-types',
    name: 'IP 类型专题',
    en: 'IP Attributes',
    href: '/ip-types/',
    description: '原生 IP、家宽 IP、住宅 IP 与机房数据中心 IP 的辨析与风控认知。',
  },
  {
    id: 'protocols',
    name: '代理协议百科',
    en: 'Protocols',
    href: '/protocols/',
    description: 'Shadowsocks (SS)、SSR、V2Ray、VMess、VLESS、Trojan 与 sing-box 协议原理。',
  },
  {
    id: 'clients',
    name: '全平台客户端',
    en: 'Client Hub',
    href: '/clients/',
    description: 'Windows、Mac、Android、iOS、Linux 五大系统客户端选型与实操配置。',
  },
  {
    id: 'guides',
    name: '软件使用教程',
    en: 'Tutorials',
    href: '/guides/',
    description: 'Clash Verge、Clash Meta、V2RayN、Shadowrocket、Quantumult X、Stash、v2rayNG 教程。',
  },
  {
    id: 'troubleshooting',
    name: '故障排查指南',
    en: 'Troubleshooting',
    href: '/troubleshooting/',
    description: '订阅导入报错、连接超时、DNS 污染、订阅失效与兼容性问题系统化排查。',
  },
];

export function getCategoryById(id: string): CategoryDef | undefined {
  return CATEGORIES.find((c) => c.id === id);
}
