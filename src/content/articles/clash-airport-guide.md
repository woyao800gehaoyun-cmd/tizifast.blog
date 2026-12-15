---
title: "Clash 机场客户端与生态选型指南：内核演进、订阅格式与分流实战"
seoTitle: "Clash机场客户端怎么选｜内核演进、订阅兼容与分流规则实战｜梯子快选"
description: "系统梳理 Clash 机场生态现状：从原版内核停更到 mihomo（Clash Meta）全面接棒，深度对比全平台主流衍生客户端，详解 YAML 托管订阅、本地覆写脚本、规则分流、Fake-IP DNS、TUN 模式与开发终端协同的实操避坑要点。"
category: "clients"
primaryKeyword: "Clash机场"
secondaryKeywords:
  - "Clash订阅"
  - "Clash规则分流"
  - "Clash内核"
  - "Clash客户端推荐"
  - "mihomo内核"
publishedAt: "2026-12-15"
updatedAt: "2026-12-15"
readingMinutes: 32
featured: false
pillar: false
schemaType: "Article"
summaryAnswer: "挑选 Clash 机场与客户端，前提是两端都对齐 mihomo（原 Clash Meta）内核标准。原版 Clash 与 Clash for Windows 早已停更，如今主流机场普遍下发 VLESS Reality、Hysteria2 等现代协议，必须搭配 Clash Verge Rev、FlClash、Mihomo Party 或 Stash 等持续维护的客户端，才能完整解析 YAML 订阅并稳定运行本地覆写、规则分流与 TUN 全流量接管。"
faq:
  - q: "原版 Clash 已经停止维护，现在用 Clash 机场还安全吗？"
    a: "原版仓库归档并不意味着 Clash 生态死了，社区早就全面平滑过渡到了开源的 mihomo（原 Clash Meta）内核以及 Clash Verge Rev、FlClash 等活跃维护的图形客户端。只要坚持从官方 GitHub Releases 或正规应用商店下载，配合靠谱机场的托管订阅，日常使用既安全又能吃满最新协议红利。"
  - q: "为什么同一条订阅链接导入 Clash 后部分节点显示超时，或者直接报 YAML 解析错误？"
    a: "九成原因是内核版本与机场下发的协议不匹配。比如机场已经上线了 VLESS Reality、Hysteria2 或 TUIC v5，但你电脑上还在跑几年前的 Clash Premium 老内核，或者 OpenClash 没切到 Meta 内核，解析 YAML 时就会直接报错或静默丢弃节点。换用内置最新 mihomo 内核的客户端即可解决。"
  - q: "Clash 的规则模式（Rule）、全局模式（Global）和直连模式（Direct）日常该选哪个？"
    a: "绝大多数日常场景请长期锁在 Rule（规则模式）。规则模式会按域名、IP 段和规则集自动分流，国内网站直连不绕路，海外站点走对应的策略组；Global 模式只适合临时排查某个冷门网站是不是被规则误判成了直连，平时开着不仅拖慢国内网速，还会白白烧掉大量机场流量。"
  - q: "开启系统代理后，为什么终端命令行、Git 或部分桌面软件依然不走 Clash？"
    a: "系统代理只向操作系统注册了 HTTP/SOCKS 代理地址，很多 CLI 工具（如 git、curl、npm、brew）、微软商店 UWP 应用和桌面游戏压根不读系统代理。想接管整机流量，要么在客户端里通过服务模式开启 TUN 虚拟网卡，要么在终端里单独配置代理环境变量。"
references:
  - label: "mihomo（原 Clash.Meta）官方开源文档与配置规范"
    url: "https://wiki.metacubex.one/"
  - label: "Clash Verge Rev 项目主页与跨平台发行说明"
    url: "https://github.com/clash-verge-rev/clash-verge-rev"
  - label: "梯子快选协议百科与全平台客户端收录标准"
relatedSlugs:
  - "clash-verge-tutorial"
  - "clash-meta-tutorial"
  - "clash-for-windows-legacy-guide"
  - "windows-airport-clients-guide"
  - "mac-airport-clients-guide"
  - "airport-subscription-import-tutorial"
---

只要你在国内折腾过多设备科学上网，几乎不可能绕开“Clash”这个名字。但如果你还停留在两三年前的印象里，觉得买个机场、去网上搜个 Clash for Windows 装上就能一劳永逸，那今天大概率会直接撞墙——不是节点连不上，就是导入订阅时满屏 YAML 语法报错，甚至不小心下到带后门的李鬼安装包。

过去这两年，整个 Clash 生态其实已经悄悄完成了一次彻底的换血：原版 Clash 内核和曾经一统桌面的 Clash for Windows 早已归档退场，今天大家嘴上依然习惯喊的“Clash 机场”“Clash 客户端”，底层其实全换成了社区开源接棒的 **mihomo（原 Clash Meta）** 内核，前台则是 **Clash Verge Rev**、**FlClash**、**Mihomo Party**、**Stash** 这批现代软件。

这篇长文不念枯燥概念，完全按一个从 Clash for Windows 时代一路踩坑踩过来的老玩家视角，把 mihomo 内核现状、全平台客户端怎么挑、机场 Clash 订阅怎么验货、本地覆写与规则分流怎么写、多机场聚合怎么玩、Fake-IP 和 DNS 防泄漏怎么配、TUN 与开发终端怎么协同，以及休眠断流和老版本迁移的坑，一次性全部讲透。

## 一、Clash 生态现状：为什么今天必须认准 mihomo 内核

很多人好奇，市面上代理工具那么多，为什么偏偏是 Clash 统治了商业机场的订阅生态？

答案其实就在于它当年定下的那套 **YAML 托管订阅标准**。在 Clash 流行之前，买机场拿到的是一串纯节点列表（Base64 编码的 SS/V2Ray 链接），你导进客户端之后，所有国内外分流规则、广告拦截、流媒体解锁分组全得自己配，普通用户根本搞不定。Clash 干了一件极聪明的事：它把节点列表（`proxies`）、策略组（`proxy-groups`）、分流规则（`rules`）和 DNS 策略（`dns`）全部打包进同一份人类可读的 YAML 文件里。用户只要从机场面板复制一条 URL 粘进客户端，几秒钟就能把整套带自动测速、故障转移和流媒体解锁的路由方案原样部署到位。

这套体验太顺手了，顺手到 95% 以上的机场至今都把 Clash 订阅当成头号默认格式。但 2023 年底原版 Clash 内核（包括闭源的 Clash Premium）与 Clash for Windows 宣布归档停更后，继续死守旧版客户端开始出现三个躲不开的硬伤：

1. **严重的协议代差**：2024 到 2026 年，机场和自建圈全面向 [VLESS + Vision + Reality](/articles/vless-protocol-guide/)、Hysteria2、TUIC v5、WireGuard 出站以及 [Shadowsocks-2022](/articles/ss-airport-guide/) 迁移。原版 Clash 内核一个都不认！你把新机场的订阅导进老版 Clash for Windows，轻则新协议节点直接蒸发，重则整个配置文件解析失败、彻底罢工。
2. **规则集内存爆炸与语法落后**：现代分流已经普遍用上了 `rule-providers` 远程规则集，并且升级到了极其省内存的 **`.mrs` 二进制规则格式**。老内核不仅不认识 `.mrs` 和新的 `geosite` 写法，加载几万条文本规则时内存蹭蹭往上涨，老旧笔记本或者 256MB 内存的硬路由直接吃不消。
3. **停更带来的本地安全隐患**：老版 Electron 壳子多年没有安全补丁，历史上就爆出过通过恶意配置文件触发远程代码执行（RCE）的漏洞。更麻烦的是，现在搜索引擎里排在前面的所谓“Clash for Windows 汉化最新版”，十有八九是第三方二次打包加了料的钓鱼包。如果你还在用旧版，建议抽十分钟看完 [Clash for Windows 历史版本与迁移指南](/articles/clash-for-windows-legacy-guide/) 赶紧换掉。

接过这面大旗的就是开源的 **mihomo（Clash Meta）**。它最讨喜的地方在于“既向前看，又兜住底”：一方面 100% 向下兼容过去所有的老 Clash YAML 订阅，另一方面把 VLESS Reality、Hysteria2、TUIC v5、SS-2022、AnyTLS、`.mrs` 二进制规则集、更细粒度的 DNS 嗅探（Sniffer）、子规则（`sub-rules`）与策略分流全补齐了，甚至还贴心地保留了对极少数老机场仍在使用的 [SSR](/articles/ssr-airport-guide/) 的兼容层。

想深入研究 mihomo 底层参数可以顺手收藏 [Clash Meta 配置教程](/articles/clash-meta-tutorial/)；如果你同时对另一条从零重写的统一内核路线感兴趣，也可以对比看看 [sing-box 完整指南](/articles/sing-box-complete-guide/)。两者的核心差别很直白：mihomo 赢在机场原生订阅开箱即用，几乎零折腾成本；sing-box 赢在底层架构极简、移动端原生扩展极其省电，但机场原生下发标准 JSON 配置的普及度目前还远不如 Clash YAML。

## 二、全平台主流 Clash / mihomo 客户端横向对比与真实体验

选对了内核，还得选对套在外面的图形壳子（GUI）。不同框架写出来的客户端，在内存占用、启动速度、服务模式稳定性和覆写易用性上差距非常明显。下面把目前真正活跃维护、口碑过硬的几款主力软件拉出来横向对比：

| 客户端名称 | 适用平台 | 底层内核 | 技术框架 / 收费 | 核心优势 | 真实短板与槽点 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Clash Verge Rev** | Win / Mac / Linux | mihomo | Tauri / 开源免费 | 生态最成熟，服务模式装 TUN 极稳，支持全局 YAML/JS 覆写 | Windows 依赖 WebView2；界面偶尔略显紧凑 |
| **FlClash** | Win / Mac / Linux / Android | mihomo | Flutter / 开源免费 | 跨平台交互高度统一，流畅度极高，内存控制很出色 | 高级脚本覆写和细分面板功能比 Verge 精简一些 |
| **Mihomo Party (Clash Party)** | Win / Mac / Linux | mihomo | Electron / 开源免费 | 可视化覆写极其友好，内置 Sub-Store，新手调参数不用手写 YAML | 基于 Electron，常驻内存占用比 Tauri/Flutter 略高 |
| **Clash Nyanpasu** | Win / Mac / Linux | mihomo / ClashRS | Tauri / 开源免费 | 支持多内核热切换，界面视觉和动效定制空间大 | 选项偏多，对只想导入即用的新手不够克制 |
| **Clash Meta for Android** | Android | mihomo | 原生 / 开源免费 | 安卓端经典老牌，按应用分流和覆写规则极其成熟 | 界面设计偏传统实用主义，颜值不如 FlClash |
| **Stash** | iOS / macOS / tvOS | 自研兼容 Clash | Swift 原生 / 商业付费 | 苹果全家桶体验顶级，iCloud 自动同步，原生 Network Extension 极省电 | 收费软件（iOS 与 macOS 分别或套装购买），闭源 |
| **OpenClash** | OpenWrt 软路由 | mihomo (需切换) | LuCI 插件 / 开源免费 | 软路由老牌霸主，功能细到牙齿，支持各种覆写与分流 | 体积偏大，256MB 以下低配硬路由跑起来容易内存吃紧 |

说点带个人立场的真实上手体验，帮你省掉挨个下载试错的功夫：

- **Windows / macOS 绝大多数普通用户与程序员**：闭眼首选 **Clash Verge Rev**（完整上手步骤见 [Clash Verge 使用教程](/articles/clash-verge-tutorial/)）。它把 Tauri 轻量化、稳定的 Service Mode（服务模式）和强大的本地覆写平衡得最好，常驻内存一般也就几十兆，社区遇坑一搜就有答案。
- **不想看任何 YAML 代码、喜欢全可视化点选的新手**：试试 **Mihomo Party**。它把 DNS 开关、覆写规则、TUN 设置甚至本地 Sub-Store 都做成了直观的开关按钮，哪怕你完全看不懂缩进语法，也能鼠标点点点把配置调顺。唯一代价是 Electron 壳子会比 Tauri 多吃一百多兆内存，对如今 16GB/32GB 内存的电脑来说其实无伤大雅。
- **安卓 + 桌面双修、追求丝滑动画和低占用**：选 **FlClash**。手机和电脑长得几乎一模一样，侧边栏逻辑和节点测速动画极其顺滑，切换设备零学习成本。如果你习惯用很复杂的 JavaScript 覆写脚本，再回来看 Verge 或 Mihomo Party。
- **iPhone + MacBook + Apple TV 苹果全家桶且不差那几十块钱**：直接上 **Stash**（参考 [Stash 使用教程](/articles/stash-tutorial/)）。苹果原生 Swift 加上官方 Network Extension，合盖休眠的稳定性和电池续航体验确实比跨平台开源壳子高出半个身位，而且你在 iPhone 上改了一条覆写规则，过几秒 MacBook 就通过 iCloud 自动同步好了。
- **家里有软路由、想全屋电视和游戏机无感出国**：在 OpenWrt 上跑 **OpenClash**，但装好后第一件事就是去插件设置里把内核切到 Meta（mihomo）内核，别再用默认的旧内核，否则照样解析不了新协议。

如果你想跳出 Clash 生态，把 v2rayN、Shadowrocket、Quantumult X、sing-box 这些跨阵营工具一起纳入对比，可以直接跳转对应平台专题：[Windows 机场客户端指南](/articles/windows-airport-clients-guide/)、[Mac 机场客户端指南](/articles/mac-airport-clients-guide/)、[Android 机场客户端指南](/articles/android-airport-clients-guide/)、[iOS 机场客户端指南](/articles/ios-airport-clients-guide/) 以及 [Linux 机场客户端指南](/articles/linux-airport-clients-guide/)。

## 三、挑选“真·支持 Clash”的机场：老手验货必看六项指标

市面上十家机场有九家半在首页大字写着“完美支持 Clash 一键导入”，但买回来一导入，体验能差出十万八千里。有的机场 YAML 写得像艺术品，AI、Netflix、Disney+、国内直连、广告拦截分得明明白白；有的机场敷衍了事，直接塞给你一个全节点大杂烩，规则还是三年前抄来的过期列表。

结合 [如何判断机场服务质量](/articles/how-to-judge-airport-quality/) 和 [机场对比中心](/compare/) 的核查维度，挑 Clash 机场重点盯紧这六点：

1. **订阅下发是否原生按 User-Agent 识别 mihomo**：技术过硬的机场，在后端能自动识别客户端请求头里的 `clash-verge` 或 `mihomo` 标识，自动下发带有 VLESS Reality、Hysteria2 和现代 `.mrs` 规则集的原生 YAML；如果还是老客户端拉取，则自动降级下发 Trojan/SS 节点。反观敷衍的小机场，连 mihomo 字段都配错，还得逼着用户自己去找第三方转换器折腾。
2. **策略组拆分是否贴合 2026 年的真实刚需**：打开导入后的代理页面，看一眼有没有单独把 **AI 服务（OpenAI / Claude / Gemini）**、**流媒体（Netflix / Disney+ / YouTube）**、**微软与苹果服务**、**国内直连** 拆成独立策略组。现在 AI 工具对落地 IP 地区和纯净度极其挑剔（比如香港节点基本用不了 ChatGPT 和 Claude），如果机场把所有流量混在同一个“节点选择”组里，你切个美国节点聊完 AI，刷 GitHub 或看油管又嫌慢，来回手切能把人烦死。
3. **测速组与故障转移参数是否克制**：有些机场为了显得“自动选优很灵敏”，把 `url-test` 的 `interval` 设成 60 秒甚至 30 秒，里面塞了八十个节点。你导入电脑后根本不知道后台每分钟都在狂发几十次测速握手，笔记本电池掉电飞快。靠谱的托管配置会把测速间隔设在 300–600 秒，容差（`tolerance`）设在 50–100ms，避免节点因为十几毫秒的正常抖动反复横跳导致视频缓冲或 SSH 断线。
4. **倍率标注透明，且高倍率节点别混进默认自动选优**：这是新手最容易吃暗亏的地方。很多机场的节点列表里混着 `1x` 常规节点和 `2x`、`3x` 甚至 `5x` 的高倍率专线。如果机场托管配置偷懒，把所有节点一股脑全塞进 `自动选择` 组里，偏偏某条 `3x` 专线延迟最低，结果你挂着自动选择看了一晚上 4K 视频，第二天醒来套餐流量直接腰斩。买完导入后，顺手展开默认自动组看一眼节点名称里的倍率标识，心里就有数了。
5. **底层线路与协议透明清晰**：搞清楚它主力是 [中转线路](/articles/transit-airport-guide/)、[IPLC/IEPL 专线](/articles/iplc-vs-iepl-guide/)还是纯 [直连线路](/articles/direct-airport-guide/)，协议是 [Trojan](/articles/trojan-airport-guide/)、[Shadowsocks-2022](/articles/ss-airport-guide/) 还是 [VLESS](/articles/vless-protocol-guide/)。别被“全球 200+ 节点”的噱头唬住——真正好用的机场，香港、日本、新加坡、台湾、美国每个地区有 5–8 条晚高峰不炸、落地 IP 干净的高可用节点，远胜于两百条倍率虚标、一到晚上九点全线飘红的僵尸节点。
6. **订阅域名防污染与客户端兼容度**：优质机场通常提供多条备用订阅域名（甚至支持直连防屏蔽拉取），在 Clash Verge Rev 里设好每 24 小时自动更新一次，机场换了中转入口 IP 你都无感过渡；反之，动不动订阅拉取超时、每次都得手动翻墙去面板重新复制链接的机场，用起来极度折磨。

如果你正打算横向挑选一家长期稳定的 Clash 机场，建议直接去本站 [机场对比中心](/compare/) 对照当前收录的六家主流品牌——按综合排序依次是 **光年梯**（优惠码 `GNT80`）、**极连云**（优惠码 `JLY888`）、**边缘节点**（优惠码 `xk808`）、**快狸**（优惠码 `kl888`）、**速界**（优惠码 `sujie888`）和 **可信云**（优惠码 `kxy80`）。选的时候别只看月付单价，先看哪家的 Clash 托管分组、协议支持和套餐流量结构更贴合你自己的设备数量与使用习惯，最好先买小额月付实测一周晚高峰再决定是否长续。

## 四、规则分流与本地覆写（Merge / Script）实战

绝大多数人用 Clash 只停留在“粘链接 -> 点更新 -> 选节点”这三步。其实 Clash / mihomo 真正封神的地方，在于**你完全不需要修改机场的远程配置，也不需要依赖任何第三方在线转换网站，光靠本地“覆写（Override / Merge / Script）”就能把任何一家机场的订阅调教得百分百顺手**。

### 4.1 避开最大的安全雷区：别乱用公开“在线订阅转换”

先泼一盆冷水：很多用户在搜索引擎随便找个免费的“Clash 订阅转换”网页，把刚花钱买的机场订阅链接粘进去，套一个网红分流模板再导进客户端。**千万别这么干！**

你的机场订阅链接本身就等价于账号密码和全部节点凭证。把订阅交给陌生人搭建的公开转换后端，存在两个极现实的风险：一是后端管理员可以直接在服务器日志里收割你的订阅链接白嫖流量，甚至批量扫号倒卖；二是恶意后端完全可以在生成的 YAML 规则里暗插几条特定域名的劫持规则，把你的加密货币交易所、网银或账号登录流量偷偷导去钓鱼节点。

记住两条铁律：
- **只需要增删几条个人规则、改测速间隔、修 DNS 或加内网直连**：全部用 Clash Verge Rev / FlClash / Stash 自带的**本地覆写功能**完成，数据永远不出你自己的电脑。
- **确实需要合并多家机场和自建节点**：用 mihomo 原生的本地 **`proxy-providers`**（外部节点集合）功能，让客户端自己分别拉取各家订阅在本地汇总；或者自己在 NAS / 闲置 VPS 上用 Docker 搭私有的 **Sub-Store**，绝不假手于人。

### 4.2 读懂三种代理模式、黑白名单与规则匹配顺序

客户端顶部永远挂着三个模式：**Rule（规则）**、**Global（全局）**、**Direct（直连）**。日常 99% 的时间请钉死在 `Rule` 模式。

而在 `Rule` 模式内部，机场托管规则通常分成两大流派，决定你平时遇上小众海外新网站时的体验：
- **白名单模式（`MATCH,PROXY` 兜底，最推荐）**：先把国内常见域名（`geosite:cn`）、国内 IP 段（`geoip:cn`）和局域网地址明确放行 `DIRECT`，其余所有没见过的陌生域名，最后一条 `MATCH` 兜底全部走代理。优点是打开任何冷门海外技术博客、学术文献、新出的 AI 工具都能一步直达，不用每次手动加规则；缺点是极少数刚上线、还没被收录进国内规则库的小众国产网站可能会误走代理（在日志里看一眼顺手加条本地覆写直连即可）。
- **黑名单模式（`MATCH,DIRECT` 兜底）**：只把已知被墙的海外域名列表（如 GFWList）送进代理，其余全部直连。优点是国内访问几乎零误判，但碰到新域名或小众海外 SaaS 经常要手动补规则，适合只偶尔查查资料的轻度用户。

写自定义规则时，一定要记住 mihomo 的核心匹配原则：**自上而下，命中即止（短路匹配）**。内核拿到一个请求后，会从 `rules` 列表的第一行开始往下扫，一旦命中某一条，立刻按这条规则指定的策略组发出，后面的规则全部跳过。

正因如此，**越精准的规则越要放前面，越宽泛的规则越要放后面**。一般顺序是：`PROCESS-NAME`（进程名）和精确 `DOMAIN` → `DOMAIN-SUFFIX`（域名后缀）→ `DOMAIN-KEYWORD`（关键词，慎用，容易误伤）→ `RULE-SET`（远程规则集）→ `IP-CIDR` / `GEOIP` → 最底部的 `MATCH` 兜底。用 Clash Verge Rev 的 `prepend-rules` 时，它会自动把你的规则插在机场原有规则的最前面，优先级最高，所以你想强行直连某个公司域名或屏蔽某个下载软件，往这里塞一定生效。

### 4.3 一份拿来就能用的 Clash Verge Rev 全局覆写（Merge）实战配置

在 Clash Verge Rev 左侧点进“订阅（Profiles）”，右键“全局扩展覆写配置（Global Extend Config）”，把下面这段精简实用的 YAML 粘进去。它不会覆盖机场的节点列表，而是在机场每次更新订阅后，自动把你的个人定制规则“叠”上去：

```yaml
# 1. 优化 DNS 与 Fake-IP，防止内网、NAS 与系统网络检测抽风
dns:
  enable: true
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  proxy-server-nameserver:
    - https://dns.alidns.com/dns-query
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "*.corp.internal"
    - "localhost.ptlogin2.qq.com"
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
    - "time.*.com"
    - "ntp.*.com"
    - "+.stun.*.*"
    - "+.stun.*.*.*"

# 2. 开启自动检测物理网卡，缓解笔记本切换 Wi-Fi 或休眠后断流
tun:
  enable: true
  stack: mixed
  auto-route: true
  auto-detect-interface: true
  dns-hijack:
    - any:53

# 3. 置顶个人高频规则（prepend-rules 会插在机场规则最前面，优先级最高）
prepend-rules:
  - DOMAIN-SUFFIX,company-oa.com,DIRECT
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - PROCESS-NAME,qbittorrent.exe,DIRECT
  - PROCESS-NAME,Thunder.exe,DIRECT
  - DOMAIN-SUFFIX,claude.ai,AI专用
  - DOMAIN-SUFFIX,anthropic.com,AI专用
```

注意里面三个非常实用的老手细节：
- **`IP-CIDR` 后面加 `no-resolve`**：这条千万别漏！如果在域名还没命中前面规则时就遇到一条不带 `no-resolve` 的 IP 规则，mihomo 为了判断目标域名对应的 IP 在不在网段里，被迫先在本地发起一次真实 DNS 解析，不仅白白多出一轮延迟，还可能直接把海外域名泄露给国内 DNS！加上 `no-resolve` 后，这条规则只对本身就是纯 IP 访问的流量生效，域名流量直接跳过，速度和隐私两全其美。
- **把下载工具按进程名直连（`PROCESS-NAME`）**：迅雷、qBittorrent、百度网盘这类吞带宽大户，按进程名直接置顶 `DIRECT`，再也不用担心挂机下载一个晚上把机场几百 GB 流量全烧光。（注意 macOS 下进程名不带 `.exe`，比如直接写 `qbittorrent` 或 `Transmission`。）
- **策略组名称要和你的机场对齐**：上面最后两行写的是 `AI专用`，如果你当前订阅里的分组名叫 `ChatGPT` 或 `OpenAI`，一定要改成完全一致的名字，不然内核重载时会提示找不到该策略组而报错。

### 4.4 进阶玩法：用 JavaScript 全局脚本批量调教所有机场

YAML 覆写只能做静态合并，如果你同时订阅了两三家机场，想自动把所有 `url-test` 组的测速周期统一改成 600 秒、容差改成 80ms，或者自动把机场漏掉的美国/日本节点抽出来拼一个统一的 `AI专用` 组，用 Clash Verge Rev 的 **全局扩展脚本（Global Extend Script）** 会爽得多：

```javascript
function main(config) {
  // 1. 统一拉长所有自动测速组间隔，给笔记本省电
  if (Array.isArray(config["proxy-groups"])) {
    config["proxy-groups"].forEach((group) => {
      if (group.type === "url-test" || group.type === "fallback") {
        group.interval = 600;
        group.tolerance = 80;
      }
    });
  }

  // 2. 自动筛选名称含美国/日本/新加坡且不含高倍率的节点，组建 AI 专属手选组
  const proxies = config.proxies || [];
  const aiNodes = proxies
    .map((p) => p.name)
    .filter((name) => /(美国|日本|新加坡|US|JP|SG)/i.test(name) && !/(3x|5x|倍率)/i.test(name));

  if (aiNodes.length > 0 && Array.isArray(config["proxy-groups"])) {
    const exists = config["proxy-groups"].some((g) => g.name === "AI专用");
    if (!exists) {
      config["proxy-groups"].unshift({
        name: "AI专用",
        type: "select",
        proxies: aiNodes,
      });
    }
  }

  return config;
}
```

这套脚本写好之后，不管你以后换哪家机场、对方订阅怎么更新，导入进来的瞬间就自动完成了省电优化和 AI 分组整理，彻底告别每次换订阅都要手工重配的麻烦。

### 4.5 策略组的正确打开方式：别把所有东西塞进一个自动测速组

很多用户觉得 Clash 策略组太复杂，其实真正好用的组合就三个，还有一个新手千万别乱碰的坑：
- **自动测速组（`url-test`）**：挂在日常网页浏览、Google、GitHub、YouTube 上。容差设 `80ms`，测速周期设 `600s`（10 分钟）。记住，延迟测试（HTTP 204）只代表空载握手快慢，不等于实际下载带宽，所以选节点时别只盯着 25ms 和 35ms 的微弱差距。
- **故障转移组（`fallback`）**：按顺序把你最信赖的三四条主力专线排好队，平时死死锁在第一条上不乱切，只有第一条彻底断联超时才会自动顺延切到第二条。特别适合远程 SSH 连服务器、开跨国 Zoom/Teams 会议或者登对 IP 跳变敏感的金融/办公账号。
- **手动选择组（`select`）**：专门伺候 **AI 服务（ChatGPT / Claude / Gemini）** 和 **流媒体（Netflix / Disney+）**。手动锁死在支持解锁的美国/日本/新加坡原生 IP 节点上，杜绝自动测速一抽风切到香港节点导致 AI 界面瞬间报 403 地区限制的尴尬。
- **负载均衡组（`load-balance`，日常慎用）**：很多新手看到“负载均衡”四个字觉得很高级，把它当成默认出口。实际上轮询分发会导致你同一个网页里的不同请求分别从香港、日本、新加坡三个不同 IP 出去，网银、PayPal、OpenAI、甚至普通论坛的登录态会立刻触发风控把你踢下线。除非你非常清楚自己在跑多线程无状态爬虫或下载，否则不要把日常上网挂在 `load-balance` 上。

### 4.6 多机场本地聚合：原生 `proxy-providers` 思路

不少重度用户手里会配“一主一备”两家机场（比如主力日常跑专线，备用机场专攻冷门地区或大流量下载）。与其每次手动切换配置卡片，不如在本地建一个空白 YAML，利用 mihomo 原生的 `proxy-providers` 把两家订阅同时拉进来：

```yaml
proxy-providers:
  main-airport:
    type: http
    url: "这里填主力机场的Clash订阅链接"
    interval: 86400
    path: ./providers/main.yaml
    health-check:
      enable: true
      interval: 600
      url: https://www.gstatic.com/generate_204
  backup-airport:
    type: http
    url: "这里填备用机场的Clash订阅链接"
    interval: 86400
    path: ./providers/backup.yaml
    health-check:
      enable: true
      interval: 600
      url: https://www.gstatic.com/generate_204
```

接着在 `proxy-groups` 里通过 `use: [main-airport, backup-airport]` 引用，甚至可以用 `filter` 正则把 A 机场的香港节点和 B 机场的美国原生节点揉进同一个策略组。全程纯本地拉取，不经过任何第三方中转服务器，既安全又丝滑。

### 4.7 老玩家私藏进阶玩法：mihomo 链式代理（`dialer-proxy`）

如果你既想享受大机场低延迟、晚高峰不卡顿的优质中转速度，又在跑跨境电商店铺、海外银行、或者对出口 IP 纯净度极度挑剔的 AI 业务，单靠普通机场的共享落地 IP 有时候确实容易撞上风控验证码。mihomo 相比老版 Clash 有一个极其好用的绝招，叫**链式代理（`dialer-proxy`）**。

原理非常简单：你在本地覆写里，把自己花几十块钱买的一台独享静态住宅 IP 或干净 VPS 节点（称为“落地节点”）写进 `proxies`，并在它下面加一行 `dialer-proxy: 香港中转组`。这样一来，数据包从你电脑发出后，先走机场高速稳定的香港中转节点出国，再由机场节点把加密流量转交给你的独享落地服务器，最后以你自己的干净 IP 访问目标网站。你既吃到了机场中转的抗晚高峰和低丢包红利，又拿到了完全独享、不被万人骑的出口 IP。搭配上文讲的 `DOMAIN-SUFFIX` 精确分流，只把需要高纯净度 IP 的那三五个核心站点指给这条链式节点，其他日常网页和视频依然走常规机场节点，既省钱又把账号风控概率压到最低。

## 五、系统代理、TUN 模式与 DNS（Fake-IP vs Redir-Host）实操避坑

我帮身边几十个朋友排查过“开了 Clash 反而网更慢”“国内网站打不开”“终端连不上 GitHub”的问题，九成毛病都不是机场节点挂了，而是没搞清系统代理、TUN 和 DNS 这三件事的脾气。

### 5.1 系统代理和 TUN 模式，日常到底怎么选？

- **系统代理（System Proxy）**：客户端启动后，只去改操作系统的 HTTP/SOCKS 代理注册表（Windows 是 WinINET，macOS 是网络偏好设置里的当前网卡代理）。
  - **优点**：开销几乎为零，不碰系统路由表，不干扰微信、网银控件、国服游戏加速器和公司内网 VPN；
  - **缺点**：只对“听话”的软件（Chrome、Edge、Safari、主流聊天与办公 App）生效。终端里的 `git`、`curl`、`brew`、`pip`，微软商店下载的 UWP 应用，以及绝大多数桌面游戏和 Docker，压根不看系统代理设置。
- **TUN 虚拟网卡模式**：客户端在操作系统网络栈底层创建一张虚拟网卡（Windows 用 Wintun，macOS 用 `utun` 或 Network Extension），并把系统默认路由指向它，直接拦截全机 TCP、UDP 甚至 ICMP 数据包。
  - **优点**：真正意义上的全流量接管，终端、UWP、游戏、桌面端 AI 工具全部无感吃上规则分流，免去一个个软件配代理的麻烦；
  - **缺点**：需要较高系统权限，且绝对不能和游戏加速器（UU、雷神）或公司 SSL VPN 同时开启，两张虚拟网卡抢默认路由表必断网。

**老手黄金法则**：平时只在浏览器里查资料、看视频、办公，**单开系统代理最省心**；一旦需要写代码跑终端、拉 Docker 镜像、或者用不遵循系统代理的桌面软件，再打开 TUN（且 Windows 务必安装 **Service Mode 服务模式**，不要每次右键“以管理员身份运行”主程序）。另外，开启 TUN 时没必要同时勾着系统代理——虽说新版 Clash Verge Rev 做了防冲突处理，但只留 TUN 一个入口，链路更干净，排查问题也少绕弯子。

### 5.2 彻底搞懂 Fake-IP 和 Redir-Host 的区别

在 Clash / mihomo 的配置里，DNS 的 `enhanced-mode` 有两个选项：`fake-ip` 和 `redir-host`。

- **`fake-ip`（现代默认首选）**：当你访问 `www.google.com` 时，Clash 的 DNS 模块根本不等海外服务器回包，当场就甩给浏览器一个 `198.18.0.x` 网段的假 IP。浏览器拿到假 IP 立刻发起 TCP 连接，数据包进了 Clash 之后，内核查一下内存映射表：“哦，这个假 IP 对应的是 `www.google.com`”，直接拿着域名去匹配规则并交给远程节点去解析。
  - **好处**：速度极快（省去本地等待海外 DNS 往返的几十上百毫秒），而且从根源上防止了 DNS 污染和泄漏。
  - **副作用**：有些老旧软件、公司内网客户端、NAS 局域网发现服务、以及 Windows 自己的网络连通性检测（`msftconnecttest.com`），拿到 `198.18.x.x` 这种假地址会懵圈，表现出来就是任务栏网络图标变成“无 Internet 访问”小地球、或者公司 OA 死活登不上。解决办法超级简单——**不用关掉 Fake-IP，只需要把这些域名加进前面演示过的 `fake-ip-filter` 列表里**，让它们返回真实 IP 就好了。
- **`redir-host`（兼容兜底选项）**：始终给应用程序返回真实的公网 IP，Clash 靠域名嗅探（Sniffing）或反向查询记录来判断流量原本访问的是哪个域名。如果你所在的公司内网环境极其复杂、几百个内部域名实在写不完 `fake-ip-filter`，切回 `redir-host` 配合严谨的国内外 DNS 分流也是一个稳妥的备选方案。

### 5.3 五句话理清 mihomo DNS 的四个易混字段与 Sniffer 嗅探

自己改 YAML 时，经常被 `default-nameserver`、`nameserver`、`proxy-server-nameserver` 和 `fallback` 搞晕，其实分工特别直白：
1. `default-nameserver`：必须是**纯 IP**（如 `223.5.5.5`），专门用来解析下面 DoH/DoT 域名（比如 `dns.alidns.com` 本身对应的 IP 是多少）。
2. `proxy-server-nameserver`：专门用来解析你机场节点配置里的服务器域名，**必须填国内直连 DNS**，不然就会陷入“连节点前要先靠节点查节点 IP”的死锁。
3. `nameserver`：日常默认解析国内域名用的上游 DNS（推荐阿里/腾讯 DoH），确保国内视频站、淘宝、微信拿到离你最近的国内 CDN 节点。
4. `nameserver-policy` / `fallback`：当需要为特定内网域名指定公司内网 DNS（例如 `"+.corp.internal": "10.0.0.53"`），或者给海外域名指定防污染上游时，用 `nameserver-policy` 精准映射，干净利落。
5. **域名嗅探（`sniffer`）**：很多现代 App 或浏览器开了自己的 DoH 后，进到 Clash 的数据包里只剩下目标 IP，看不到域名，导致基于域名的分流规则全部失效。在 mihomo 里开启 `sniffer`（针对 HTTP、TLS 和 QUIC 端口嗅探 SNI），内核就能从 TLS 握手包里把真实域名“捞”出来重新匹配规则，非常救命。

## 六、开发者终端、Git、WSL2 与浏览器插件协同工作流

对每天泡在 VS Code、终端和浏览器里的开发者来说，Clash 绝对不只是个“看油管工具”，配顺了能把开发效率拉满。

### 6.1 办公室防翻车神器：后台开端口 + 浏览器 ZeroOmega 插件

如果你在公司上班，电脑既要连公司内网 VPN、访问几十个内部管理系统，又要随时查 Stack Overflow、GitHub 和 AI 文档，最怕开了系统代理或 TUN 把公司内网搞炸。这时候强烈推荐一套老程序员传了十年的经典打法：

- Clash Verge Rev / FlClash 正常启动并选中订阅，但**既不开系统代理，也不开 TUN 模式**，只让它在后台安静监听本地混合端口（比如 `127.0.0.1:7897`）；
- 在 Chrome / Edge 里安装开源插件 **ZeroOmega（SwitchyOmega 的现代 Manifest V3 继任者）**，建一个代理情景模式指向 `127.0.0.1:7897`，再开一个自动切换规则列表（或者干脆配合手动快捷切换）；
- 结果就是：只有浏览器里需要出境的标签页才走 Clash，你电脑上的微信、钉钉、飞书、公司内网客户端、企业 VPN 和所有本地调试服务完全不受任何干扰，稳到离谱。

### 6.2 终端命令行、Git SSH、Docker 与 WSL2 无缝接管

不开 TUN 时，怎么让终端里的 `git`、`npm`、`pip`、`go get`、`brew`、`curl` 随时走 Clash？

- **Windows PowerShell**：在 `$PROFILE` 里写一对快捷函数 `proxy_on` / `proxy_off`，把 `$env:HTTP_PROXY`、`$env:HTTPS_PROXY` 指向 `http://127.0.0.1:7897`，并务必设置 `$env:NO_PROXY="localhost,127.0.0.1,10.0.0.0/8,192.168.0.0/16"`，防止本地前后端联调请求（比如 `localhost:3000` 调 `localhost:8080`）被误送到代理端口报 502。
- **macOS / Linux Zsh**：同理在 `~/.zshrc` 里加 `export http_proxy`、`https_proxy`、`all_proxy` 和 `NO_PROXY` 快捷别名。注意部分老旧工具只认大写环境变量，部分只认小写，稳妥起见大小写一起导出。
- **Git SSH 拉代码超时**：`git clone git@github.com:...` 走的是 22 端口 SSH，不吃 HTTP 代理变量。在 `~/.ssh/config` 里把 `github.com` 改成走 `ssh.github.com` 的 443 端口，并通过 `ProxyCommand`（macOS/Linux 用 `nc -X 5 -x 127.0.0.1:7897 %h %p`，Windows 用 Git 自带的 `connect.exe -S 127.0.0.1:7897 %h %p`）挂上本机 SOCKS5 代理，从此 `git push` 丝滑如飞。
- **Windows 11 WSL2**：别再折腾查宿主机虚拟网卡动态 IP 的老脚本了，直接在 `C:\Users\你的用户名\.wslconfig` 里写上 `networkingMode=mirrored` 和 `autoProxy=true`，重启 WSL 后子系统直接共享宿主机的代理和 TUN 路由，拉 Docker 镜像和 `apt update` 一步到位。
- **Docker Desktop 镜像拉取**：Docker 守护进程在后台独立运行，不会读取你终端里的临时环境变量。如果不开 TUN，记得去 Docker Desktop 的 `Settings > Resources > Proxies` 里把 HTTP/HTTPS 代理填成 `http://127.0.0.1:7897`，拉海外镜像立刻起飞。

## 七、功耗控制、休眠唤醒与后台稳定性调优

挂一整天 Clash，怎么才能让笔记本不发烫、不断流、不和其他软件打架？记牢这五条实战经验：

1. **治理笔记本后台掉电**：真正吃电的从来不是转发几个网页数据包，而是机场配置里过于激进的 `url-test` 定时测速（比如 60 秒轮询几十个节点），以及没关掉的大量无效连接。用前面的本地覆写把测速间隔拉长到 600 秒以上，或者主力日常直接切到手动选择组，MacBook Air 和轻薄 Windows 本的续航肉眼可见地多出两三个小时。
2. **解决合盖休眠、切 Wi-Fi 后的“假死”**：带着笔记本从公司合盖回家，连上家里 Wi-Fi 后客户端图标还是绿的，但网页就是一直转圈。这是因为物理网卡 IP 和默认网关变了，内核里还攥着休眠前的失效 TCP 套接字。先确认配置里开了 `auto-detect-interface: true`；遇到偶发假死时，在客户端托盘菜单点一次“关闭所有连接”，或者把系统代理/TUN 关一下再打开，三秒钟满血复活。
3. **绝对不要同时运行两个代理客户端**：Clash 默认混合端口是 `7890` 或 `7897`。如果你电脑上同时装了 Clash Verge Rev 和 v2rayN（或者旧版 Clash for Windows 没删干净还在开机自启），两个进程互相抢端口，或者关闭软件时把对方的系统代理配置覆盖掉，极易出现“关掉软件整个电脑彻底断网”的惨案。真遇到关闭客户端后浏览器打不开网页，别慌，去 Windows 设置的“网络和 Internet > 代理”（或 macOS 网络设置 > 代理）把手动代理开关拨回关闭，一秒恢复联网。
4. **Windows Defender 误报与 UWP 回环豁免**：mihomo 内核是 Go 语言编译的，偶尔会被 Windows Defender 或某些国产安全软件抽风当成可疑文件直接隔离，导致客户端弹窗报错找不到核心。确认是从官方 GitHub Releases 下载后，把安装目录加入安全软件白名单即可。如果只开系统代理（不开 TUN）时发现微软商店、Xbox 或某些 UWP 应用没网，点开 Clash Verge Rev 设置里的“UWP 应用回环豁免”一键放行即可。
5. **校园网与家庭双栈宽带的 IPv6 怪病**：不少国内宽带虽然分了 IPv6 地址，但机场节点落地或分流规则对 IPv6 的支持参差不齐。如果你发现某些网页偶尔要卡十几秒才突然加载出来（浏览器先试 IPv6 超时再回退 IPv4），在本地覆写里把 `dns` 下的 `ipv6: false` 设死，往往瞬间恢复秒开。
6. **局域网共享代理给客厅电视、主机与测试机**：家里如果没有部署软路由，但又想让任天堂 Switch、PS5、Apple TV 或者手边的开发测试机临时蹭一下电脑上的 Clash 规则分流，完全不需要额外买硬件。只要在 Clash Verge Rev 的“设置”里打开“允许局域网连接（Allow LAN）”，并在 Windows 防火墙或 macOS 防火墙里放行客户端的入站连接，再去路由器后台给这台主力电脑绑一个固定局域网 IP（比如 `192.168.1.50`）。其他设备连上同一个 Wi-Fi 后，把网络代理改成手动，服务器填电脑的内网 IP、端口填混合端口（如 `7897`），立刻就能共享整套国内外分流规则。不过记住一点：如果你人在咖啡馆、酒店或者公司公共 Wi-Fi，千万别开着“允许局域网连接”，否则同一网段里的陌生人扫到你的端口就能直接白嫖你的机场流量，甚至借你的出口干坏事。
7. **多设备配置分层与重装系统防丢习惯**：手里同时有台式机、笔记本、手机和平板的朋友，最头疼的就是每换一台设备或重装一次系统，都要重新回忆一遍“上次那个公司内网域名怎么写直连的”“下载软件进程名怎么屏蔽的”。最省心的管理方式是把配置彻底拆成两层：第一层是机场原始订阅，永远保持原样并开启自动更新，负责同步最新节点；第二层是你自己的全局覆写 YAML 和 JS 脚本，单独存一份在本地加密笔记或私有 Git 仓库里（**切记绝对不要把带有个人 Token 的机场订阅链接上传到公开 GitHub 仓库**，网上每天都有爬虫专门扫公开库里的订阅链接）。每次换新电脑，装好客户端、粘进机场订阅、再把那一份通用的覆写文件拷进去，三分钟就能百分百还原顺手的工作环境，哪怕以后换了新机场也能无缝沿用所有个人规则。

## 八、常见故障排错速查与老 Clash 迁移清单

如果你正在把老旧的 Clash for Windows、ClashX 或老版本 OpenClash 迁移到现代 mihomo 生态，或者刚上手碰到了报错，直接对照下面这份排查表定位：

### 8.1 高频报错速查

- **导入订阅提示下载失败 / 超时**：通常是机场默认订阅域名在当前宽带下被屏蔽或 DNS 污染，换机场后台提供的备用订阅链接，或者先找手机热点/临时节点拉下来再开启自动更新。更细的排查步骤见 [机场订阅失效排查](/articles/airport-subscription-failed-troubleshooting/) 与 [机场订阅导入教程](/articles/airport-subscription-import-tutorial/)。
- **导入成功但节点测速全红（Timeout）**：先看一眼电脑系统时间对不对（差超过 90 秒会导致 VMess 及部分 TLS 握手失败）；再确认客户端内核是不是最新版 mihomo（老内核不认 VLESS Reality 和 Hysteria2）；最后排查是不是同时开着游戏加速器或公司 VPN 抢了路由。更多连不上排错可参考 [机场连接失败排查](/articles/airport-connection-failed-troubleshooting/)。
- **流媒体或 AI 提示地区不可用，明明已经选了美国/日本节点**：第一，打开客户端的“连接（Connections）”面板，搜索目标域名，确认它到底有没有命中你指定的策略组（别是被前面某条规则漏去了香港节点或直连）；第二，确认浏览器没有开启冲突的 DoH（安全 DNS）或者 macOS 的 iCloud 专用代理；第三，检查所选节点本身的出口 IP 是否已被目标平台拉黑，切到标明解锁的节点或干净落地 IP 重试，选完节点后顺手点一下“关闭所有连接”，把旧的 HTTP/2 或 QUIC 长连接清掉再刷新页面。
- **升级客户端后原有的本地覆写脚本报错**：mihomo 在新版本里会逐步淘汰极少数早年废弃字段（比如老式 `fallback-filter` 语法的微调），打开客户端的日志页，报错行会精准指出哪一行 YAML 字段名不合法，按 mihomo 官方 Wiki 改掉对应键名即可。
- **明明是 Rule 模式，国内网站却突然变慢**：先打开“连接”面板搜一下该国内域名，看它有没有误走代理；如果没有走代理却依然慢，检查 DNS 配置里的 `nameserver` 是不是被改成了海外 DNS（比如 `8.8.8.8`），导致国内网站被解析到了海外 CDN 节点。改回阿里/腾讯 DoH 立刻恢复本地满速。
- **学会看懂“日志”和“连接”面板，排错效率翻十倍**：很多新手一遇到某个软件打不开或者某个网页转圈，只会盲目重启电脑或者在十几个节点里来回瞎点。其实 Clash / mihomo 最值钱的排错工具就在客户端左侧的“连接（Connections）”和“日志（Logs）”里。遇到问题时，把日志级别临时调到 `info` 或 `debug`，再刷新一下出问题的页面，看一眼实时刷出来的连接记录：如果目标域名后面写着 `DIRECT` 却打不开，说明它被国内规则误放行了，加一条走代理的覆写规则就完事；如果后面写着你的代理节点却报 `i/o timeout` 或 `EOF`，那才是真的节点挂了或者被当前运营商干扰，直接换一条节点就行。养成“先看连接流向、再动配置”的习惯，以后不管是自己折腾还是帮朋友远程排错，基本都能两分钟定位病根。

### 8.2 老版 Clash 平滑迁移四步法

1. **先关旧软件自启，别急着直接删**：打开旧版 Clash for Windows 或 ClashX，关掉“开机自启”“系统代理”和“TUN/增强模式”，彻底退出进程，避免端口和代理注册表打架。
2. **安装官方新版 mihomo 客户端**：从 GitHub Releases 核对 CPU 架构（Windows 选 `x64`，M 系列 Mac 选 `aarch64`，Intel Mac 选 `x64`）下载安装 Clash Verge Rev 或 FlClash；macOS 首次打开遇 Gatekeeper 拦截，在终端执行 `sudo xattr -r -d com.apple.quarantine "/Applications/软件名.app"` 放行。
3. **重新从机场后台复制订阅链接导入**：不要直接把三年前的老 YAML 文件原样拷进新软件，重新拉取一次机场托管订阅，让机场自动识别你的新 mihomo 客户端并下发 VLESS Reality、Hysteria2 等现代节点和最新规则集。
4. **把个人直连与分流需求写进本地覆写**：把公司内网、下载软件、AI 独立分组和 `fake-ip-filter` 放进全局扩展覆写里，测试完国内直连、海外解锁、开发终端和休眠唤醒全没问题后，再把旧软件彻底卸载清理干净。
