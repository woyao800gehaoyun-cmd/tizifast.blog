export interface NavChild {
  label: string;
  href: string;
  desc?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export const SITE_NAV: NavItem[] = [
  { label: '首页', href: '/' },
  {
    label: '机场推荐',
    href: '/recommendations/',
    children: [
      { label: '2027机场推荐', href: '/articles/2027-airport-recommendation-guide/', desc: '年度核心选购框架与清单' },
      { label: '2027梯子推荐', href: '/articles/2027-tizi-recommendation-guide/', desc: '多场景梯子服务筛选逻辑' },
      { label: '机场选购指南', href: '/articles/how-to-judge-airport-quality/', desc: '辨别服务质量的核查维度' },
      { label: '机场对比', href: '/compare/', desc: '品牌套餐、价格与计费横向对照' },
      { label: '机场推荐排行', href: '/rankings/', desc: '月付、年付及专题分类清单' },
    ],
  },
  {
    label: '机场排行榜',
    href: '/rankings/',
    children: [
      { label: '综合机场排行', href: '/rankings/', desc: '商业收录展示序位与核验说明' },
      { label: '月付机场', href: '/rankings/#monthly', desc: '15元起灵活月付方案对比' },
      { label: '年付机场', href: '/rankings/#yearly', desc: '百元内限时年付小包汇总' },
      { label: '中转机场', href: '/lines/#transit', desc: '中转加速线路原理与选购' },
      { label: 'BGP机场', href: '/lines/#bgp', desc: 'BGP多线接入特征解析' },
      { label: '直连机场', href: '/lines/#direct', desc: '直连节点定位与适用边界' },
    ],
  },
  {
    label: '机场品牌库',
    href: '/airports/',
    children: [
      { label: '全部机场', href: '/airports/', desc: '按计费与预算实时筛选品牌' },
      { label: '品牌详情', href: '/airports/guangnianti/', desc: '独立品牌档案与套餐明细' },
      { label: '品牌评测', href: '/articles/guangnianti-review/', desc: '逐项拆解优势、局限与核验状态' },
      { label: '套餐对比', href: '/compare/', desc: '单GB成本与流量周期对照' },
      { label: '品牌更新记录', href: '/airports/#changelog', desc: '核验时间与资料变动追踪' },
    ],
  },
  {
    label: '线路知识',
    href: '/lines/',
    children: [
      { label: '中转线路', href: '/articles/transit-airport-guide/', desc: '国内入口转发与晚高峰表现' },
      { label: 'BGP线路', href: '/articles/bgp-airport-guide/', desc: '多运营商动态路由优势' },
      { label: '直连线路', href: '/articles/direct-airport-guide/', desc: '直连架构成本与波动特点' },
      { label: 'IPLC线路', href: '/articles/iplc-vs-iepl-guide/', desc: '国际私有专线与内网穿透' },
      { label: 'IEPL线路', href: '/articles/iplc-vs-iepl-guide/#iepl', desc: '以太网专线与IPLC异同' },
      { label: '原生/家宽/住宅IP', href: '/ip-types/', desc: '流媒体与风控场景IP辨析' },
    ],
  },
  {
    label: '客户端中心',
    href: '/clients/',
    children: [
      { label: 'Windows', href: '/articles/windows-airport-clients-guide/', desc: 'Clash Verge / V2RayN 等指南' },
      { label: 'Mac', href: '/articles/mac-airport-clients-guide/', desc: 'macOS 原生与内核方案' },
      { label: 'Android', href: '/articles/android-airport-clients-guide/', desc: 'v2rayNG 与安卓 Clash 配置' },
      { label: 'iOS', href: '/articles/ios-airport-clients-guide/', desc: 'Shadowrocket / Quantumult X / Stash' },
      { label: 'Linux', href: '/articles/linux-airport-clients-guide/', desc: 'sing-box 与桌面/无头端部署' },
    ],
  },
  {
    label: '协议百科',
    href: '/protocols/',
    children: [
      { label: 'SS 协议', href: '/articles/ss-airport-guide/', desc: 'Shadowsocks 轻量加密原理' },
      { label: 'SSR 协议', href: '/articles/ssr-airport-guide/', desc: 'ShadowsocksR 历史与兼容现状' },
      { label: 'V2Ray / VMess', href: '/articles/v2ray-airport-guide/', desc: '多协议路由框架与生态' },
      { label: 'VLESS 协议', href: '/articles/vless-protocol-guide/', desc: '无冗余加密与 Reality 趋势' },
      { label: 'Trojan 协议', href: '/articles/trojan-airport-guide/', desc: 'TLS 伪装特征与稳定性' },
      { label: 'sing-box', href: '/articles/sing-box-complete-guide/', desc: '新一代统一代理内核架构' },
    ],
  },
  {
    label: '使用教程',
    href: '/guides/',
    children: [
      { label: 'Clash 专题', href: '/articles/clash-airport-guide/', desc: '规则分流与订阅托管核心' },
      { label: 'Clash Verge', href: '/articles/clash-verge-tutorial/', desc: '跨平台图形化配置详解' },
      { label: 'Clash Meta', href: '/articles/clash-meta-tutorial/', desc: 'mihomo 内核新协议支持' },
      { label: 'V2RayN', href: '/articles/v2rayn-tutorial/', desc: 'Windows 经典轻量客户端' },
      { label: 'Shadowrocket', href: '/articles/shadowrocket-tutorial/', desc: 'iPhone 小火箭订阅导入' },
      { label: 'Quantumult X', href: '/articles/quantumult-x-tutorial/', desc: 'iOS 进阶分流与重写规则' },
      { label: 'Stash', href: '/articles/stash-tutorial/', desc: '原生兼容 Clash 配置的 iOS 工具' },
      { label: 'v2rayNG', href: '/articles/v2rayng-tutorial/', desc: 'Android 高兼容性开源方案' },
    ],
  },
  {
    label: '故障排查',
    href: '/troubleshooting/',
    children: [
      { label: '连接失败', href: '/articles/airport-connection-failed-troubleshooting/', desc: '系统时间、DNS 与代理端口排查' },
      { label: '订阅失效', href: '/articles/airport-subscription-failed-troubleshooting/', desc: '拉取超时、格式转换与节点更新' },
      { label: '订阅导入指南', href: '/articles/airport-subscription-import-tutorial/', desc: '一键导入与手动链接排错' },
      { label: '客户端兼容性', href: '/articles/clash-for-windows-legacy-guide/', desc: '旧版内核与新协议兼容问题' },
      { label: '常见问题', href: '/troubleshooting/#faq', desc: '新手高频疑问速查' },
    ],
  },
];
