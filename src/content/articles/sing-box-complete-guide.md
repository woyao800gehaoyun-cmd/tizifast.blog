---
title: "sing-box完整指南：新一代统一代理内核架构、配置体系与客户端生态解析"
seoTitle: "sing-box完整指南：统一代理内核架构、JSON配置体系与客户端对比｜梯子快选"
description: "深入解析sing-box新一代统一代理内核的架构设计，拆解多协议原生支持（SS-2022/VLESS/Trojan/Hysteria2/TUIC）、二进制rule-set规则集、DNS路由与TUN模式原理，并对比sing-box、mihomo与Xray-core的核心差异与桌面端实操。"
category: "protocols"
primaryKeyword: "sing-box完整指南"
secondaryKeywords:
  - "sing-box内核"
  - "sing-box配置"
  - "sing-box和Clash对比"
  - "sing-box客户端"
  - "通用代理平台"
publishedAt: "2026-12-15"
updatedAt: "2026-12-15"
readingMinutes: 28
featured: false
pillar: false
schemaType: "Article"
summaryAnswer: "sing-box是由SagerNet团队打造的开源通用代理平台与新一代统一内核，用高模块化、低内存占用的Go语言核心终结了过去多内核割据的局面。它原生支持SS-2022、VMess、VLESS Reality、Trojan、Hysteria2与TUIC等现代协议，内置高性能TUN虚拟网卡、精细DNS分流与极省内存的二进制rule-set（.srs）规则集。"
faq:
  - q: "sing-box是客户端软件还是代理协议？它和Clash（mihomo）是什么关系？"
    a: "sing-box既不是某一种加密协议，也不只是某一款桌面软件，而是一个底层“通用代理内核（Core）”，同时官方也提供了iOS、macOS、Android和Apple TV上的原生图形App（SFI/SFM/SFA/SFT）。它和mihomo（Clash Meta）、Xray-core处于同一层级，负责解析分流规则、接管系统流量并驱动各类代理协议通信。"
  - q: "sing-box和mihomo（Clash Meta）相比，主要优势在哪里？"
    a: "sing-box是从零开始设计的现代架构，采用结构严谨的JSON配置与二进制rule-set（.srs）规则集，在内存控制、DNS防泄漏精细度、TUN虚拟网卡性能以及对Hysteria2、TUIC等QUIC新协议的原生支持上非常出色；而mihomo强在延续了庞大的Clash YAML订阅生态，绝大多数机场都能直接一键导入。"
  - q: "为什么机场给的Clash订阅不能直接导入sing-box？"
    a: "两者的配置文件格式和字段规范完全不同：Clash/mihomo走YAML格式，结构是proxies、proxy-groups和rules；sing-box走JSON格式，结构是inbounds、outbounds、route和dns。想在sing-box里用机场，要么向机场获取原生sing-box订阅，要么借助v2rayN、NekoBox、Hiddify或本地部署的Sub-Store做格式转换。"
  - q: "sing-box支持老旧的SSR协议吗？"
    a: "不支持。sing-box明确拒绝背负历史代码债，已经彻底放弃早已停更的ShadowsocksR（SSR）和老旧弱加密流密码。如果你的订阅里还有SSR节点，建议换用保留兼容层的mihomo内核，或者干脆升级到支持SS-2022、Trojan和VLESS Reality的现代线路。"
references:
  - label: "sing-box 官方文档：架构概览与配置体系（Configuration）"
    url: "https://sing-box.sagernet.org/configuration/"
  - label: "SagerNet / sing-box GitHub 开源仓库与版本演进日志"
    url: "https://github.com/SagerNet/sing-box"
  - label: "sing-box 规则集规范（Rule Set / SRS 二进制编译格式）"
    url: "https://sing-box.sagernet.org/configuration/rule-set/"
relatedSlugs:
  - "vless-protocol-guide"
  - "trojan-airport-guide"
  - "ss-airport-guide"
  - "v2ray-airport-guide"
---

过去挺长一段时间里，折腾网络代理的人多少都有点“精神分裂”：电脑上想用漂亮的分流面板和自动测速组，得装 Clash；想第一时间尝鲜 [VLESS + Reality](/articles/vless-protocol-guide/)，得换回 Xray-core；晚高峰运营商抽风，想跑条 Hysteria2 或者 TUIC 急救，又得在后台额外挂一个独立的命令行二进制程序；更别提家里那台只有 256MB 内存的路由器，一加载动辄十几兆的 `geosite.dat` 和 `geoip.dat`，动不动就内存爆表直接重启。

**sing-box** 就是冲着终结这种碎片化乱局来的。由 SagerNet 团队操刀，它从第一行代码起就没把自己当成某个协议的附庸，而是直接定位于“通用代理平台（The universal proxy platform）”。无论你是桌面端用户、MacBook 续航党、OpenWrt 软路由折腾党，还是自己买 VPS 搭服务的进阶玩家，这两年几乎绕不开 sing-box 这个名字。

但这玩意儿上手也有门槛——它不用大家滚瓜烂熟的 Clash YAML，改用语法极其严谨的 JSON；而且大版本迭代非常激进，去年还能跑的配置文件，今年升个小版本可能就满屏废弃警告甚至直接拒跑。下面我结合自己在 Windows、macOS、iPhone 和软路由上长期切换使用 sing-box 与 mihomo 的真实体验，把它的底层架构、规则集、DNS 防泄漏、TUN 协议栈、桌面端选型、开发终端协同以及迁移排错一次讲透。

## 一、为什么代理生态需要 sing-box 这样的统一内核

要理解 sing-box 为什么能迅速接管极客圈和新一代客户端的底层，得先看看它诞生之前另外几条路线留下的历史包袱：

- **V2Ray / Xray-core**：传输层的绝对王者，VLESS、XTLS Vision、Reality、XHTTP 全是这一脉打出来的江山。但它在客户端体验上一直偏“工程工具”——没有内置像 Clash 那样顺手的策略组（`selector`、`urltest`）和直观的可视化控制 API，写一套带国内外分流、广告拦截、AI 专用出口的路由表，配置写出来能让人眼花缭乱；系统级 TUN 接管更是长期缺位，得靠第三方壳子外挂实现。
- **原版 Clash（已归档）及其社区继任者 mihomo（Clash Meta）**：拥有最成功的规则分流语法和全行业普及度最高的 YAML 订阅生态。但原版架构早期并不是按“全协议大一统”设计的，后来社区在 mihomo 上不断往里塞新协议、新规则集、新 DNS 逻辑，虽然功能极其强大，但在底层抽象的整洁度和低配设备上的内存开销控制上，天生背着不少向下兼容的包袱。
- **单协议小众工具（Hysteria、TUIC、WireGuard、NaiveProxy 等）**：每个在特定场景下都很能打，但各自为战。你没法让它们共享同一张虚拟网卡、同一套 DNS 缓存和同一份分流规则，开两个就会在系统路由表里打架。

**sing-box 干的事非常干脆：推倒重来，用 Go 语言重写一套高度统一的底层抽象。**

在 sing-box 内部，不管你是 [Shadowsocks-2022](/articles/ss-airport-guide/)、[VMess](/articles/v2ray-airport-guide/)、[Trojan](/articles/trojan-airport-guide/)、[VLESS Reality](/articles/vless-protocol-guide/)，还是基于 UDP/QUIC 的 Hysteria2、TUIC v5，抑或是 WireGuard、SSH、AnyTLS、ShadowTLS，全部被抽象成统一的 `Outbound`（出站）接口；不管流量是从系统代理端口、TUN 虚拟网卡还是 Linux 透明代理（Redirect / TProxy）进来的，全部被抽象成统一的 `Inbound`（入站）接口。

一个干净的轻量级二进制进程，既能装在 Windows/Mac 上当客户端，也能丢进 OpenWrt 当旁路由透明网关，还能直接跑在海外 VPS 上当服务端，甚至同时挂载多协议出站且互相链式代理（`detour`）。

同时，sing-box 在取舍上也极其决绝：它直接拒绝支持早已停更的 [ShadowsocksR (SSR)](/articles/ssr-airport-guide/) 以及早年那些存在安全隐患的弱流密码（如 RC4-MD5）。很多老机场用户因此吐槽它“不够包容”，但站在架构角度看，正是因为甩掉了这些陈年包袱，sing-box 的代码体积、内存占用和安全基线才能保持得这么干净。

## 二、sing-box 核心架构与 JSON 配置骨架拆解

习惯了 Clash YAML 的人，第一次打开 sing-box 的 `config.json` 往往会倒吸一口凉气：满屏的花括号、双引号，少一个逗号或者多写一个尾逗号直接解析报错。但只要你看懂它的六个顶层模块，会发现它的逻辑其实比 YAML 更清晰、歧义更少：

```text
sing-box 顶层配置骨架
├── log          -> 控制日志级别、时间戳与输出位置
├── dns          -> 独立且支持规则匹配的 DNS 解析器与 FakeIP 引擎
├── inbounds     -> 入站接管方式（mixed 混合端口、tun 虚拟网卡、tproxy/redirect）
├── outbounds    -> 具体代理节点、direct/block 基础出站、selector/urltest 策略组
├── route        -> 流量分流引擎、规则动作（sniff / hijack-dns）与 .srs 规则集引用
└── experimental -> 持久化缓存（cache_file）与 Clash API / V2Ray API 面板接口
```

### 2.1 避开大版本演进的“老教程坑”

玩 sing-box 最容易踩的坑，就是照着搜索引擎里一两年前的老教程抄配置，结果新版内核一启动直接红字报错。sing-box 的开发者对配置语义洁癖极重，从 1.8 到 1.11/1.12+，有几项关键的规范化演进你必须心里有数：

1. **彻底告别臃肿的 `geosite.db` / `geoip.db`**：早期 sing-box 还兼容传统 Geo 数据库，但新版本已经正式将其移除，全面改用轻量、按需加载的 **`rule_set`（规则集，尤其是编译后的 `.srs` 二进制文件）**。如果你复制的模板里还写着 `"geosite": ["cn"]`，新版内核会直接拒跑。
2. **协议嗅探（Sniff）与 DNS 劫持迁入 `route` 规则动作**：以前我们在 `inbounds` 里写 `"sniff": true`，或者在 `route` 里专门配一个 `type: "dns"` 的出站来接管 53 端口的 DNS 流量。新版架构把这些逻辑统一收编进了 `route.rules` 的 `action` 字段里——比如 `"action": "sniff"`、`"action": "hijack-dns"`、`"action": "resolve"`。这样一来，哪类流量该嗅探、哪类直接放行，执行顺序一目了然，不会再出现“入站偷偷嗅探导致某些私有协议异常”的玄学问题。
3. **`experimental.cache_file` 的重要性被提到前所未有的高度**：sing-box 强烈建议开启 `cache_file`（本地 BoltDB 缓存文件），用来持久化保存三样东西：手动选择组（`selector`）上次选中的节点、FakeIP 映射表、以及远程下载回来的 `.srs` 规则集缓存。如果不配 `cache_file`，每次重启客户端或者电脑休眠重启，你手动选好的 AI 节点全重置回默认第一个，远程规则集还得重新联网下载，离线环境下甚至直接启动失败。

## 三、sing-box 的三大杀手锏：`.srs` 规则集、解耦 DNS 与 TUN 协议栈

很多人问：“我都用惯 mihomo 了，sing-box 到底好在哪里，值得大家这么吹？”抛开情怀，真正让老手用完回不去的，主要是下面这三个实打实的工程设计。

### 3.1 二进制规则集（`.srs`）：低配设备与手机的内存救星

传统代理内核启动时，往往要把几十兆的 `geosite.dat` 和 `geoip.dat` 整个加载进内存建索引。在 32GB 内存的台式机上你毫无感觉，但换到 128MB/256MB 内存的家用硬路由、老旧 OpenWrt 盒子，或者后台内存限制极其严苛的 iOS 系统（苹果给 iOS Network Extension 划死的内存红线只有短短几十 MB，超了直接被系统杀进程断网！），传统全量规则库就是定时炸弹。

sing-box 推出的 **Rule Set（`.srs`）** 彻底换了思路：
- 社区和开发者提前把庞大的域名列表和 IP 段编译成高度压缩的二进制 `.srs` 文件（比如单独拆出 `geosite-cn.srs`、`geoip-cn.srs`、`geosite-openai.srs`、`geosite-category-ads-all.srs`）；
- 你的配置文件里用到哪几个分类，内核就只按需拉取和加载这几个 `.srs` 文件，用不到的冷门规则一字节都不占内存；
- 编译后的二进制前缀树加载极快、匹配耗时极低，而且支持配置 `update_interval`（比如每 24 小时后台静默更新），配合 `cache_file` 本地落盘，断网重启也能秒开。

在 iPhone 上用官方 sing-box（SFI）或者在廉价路由器上跑 HomeProxy，内存占用经常能稳稳压在 20MB–35MB 左右，长时间挂机几乎不会触发 OOM 闪退。

### 3.2 精细解耦的 DNS 路由与 FakeIP 防泄漏

用代理遇到“国内视频 App 变卡”“打开 Netflix 提示检测到代理”“ChatGPT 明明挂了美国节点还是提示地区不支持”，十有八九不是节点坏了，而是 **DNS 解析翻车了**——要么国内域名被送去海外 DNS 解析出了绕地球半圈的海外 CDN IP，要么海外域名被本地运营商 DNS 污染返回了假 IP。

sing-box 的 `dns` 模块设计得像一台独立的小型智能 DNS 服务器：
- 你可以同时定义多个上游 DNS 服务器：比如用阿里/腾讯的加密 DoH/DoT 或直连 ISP DNS 专门解析国内域名（并指定 `detour: "direct"`，防止 DNS 查询自己绕进代理死循环），用 Cloudflare/Google DoH 或 FakeIP 引擎专门处理海外域名（指定 `detour: "proxy"`，走代理隧道查解析，彻底杜绝运营商窥探与污染）。
- 支持针对不同域名规则指定不同的 `strategy`（比如强制 `ipv4_only`，避免某些不支持 IPv6 的节点或双栈宽带出现长达十几秒的 IPv6 超时卡顿）。
- 内置 **`fakeip`** 引擎，能把海外域名在本地瞬间映射成 `198.18.0.0/15` 网段的虚拟 IP 交给应用程序，等真实 TCP/UDP 连接进入 TUN 网卡后，再把原始域名还原出来交给远程节点去解析。不仅把本地 DNS 解析延迟压到几乎为零，还从根源上杜绝了 DNS 泄漏。

### 3.3 一体化高性能 TUN 虚拟网卡：System、gVisor 与 Mixed 栈怎么选

打开 TUN 模式时，sing-box 会在操作系统里虚拟出一张网卡，接管整机流量。配置文件里有个非常关键的参数叫 `stack`（网络协议栈），新手经常不知道填哪个：

- **`system`（系统栈）**：直接调用操作系统的原生 TCP/IP 协议栈处理流量。吞吐性能最高、CPU 占用最低，跑千兆宽带最爽。但缺点是在某些老旧 Windows 环境、或者同时装了复杂防火墙/杀毒软件的电脑上，偶尔会出现兼容性怪病或端口回环异常。
- **`gvisor`（用户态栈）**：用 Google 开源的 gVisor 在用户态完整跑一套独立的 TCP/IP 协议栈。兼容性极好，几乎不受宿主机奇葩防火墙规则干扰，隔离性极强；代价是高带宽满速下载时 CPU 占用和内存比 `system` 略高一点。
- **`mixed`（混合栈，桌面端最推荐）**：非常聪明的折中方案——TCP 流量走高性能的 `system` 栈，UDP 流量走兼容性更好的 `gvisor` 栈。在 Windows 和 Linux 桌面端日常使用，直接填 `"stack": "mixed"` 往往是最省心、最稳的选择。

至于 macOS 上如果使用官方 App Store 版的 sing-box（SFM），它走的是苹果原生的 `Network Extension` 系统扩展框架，和 macOS 的休眠唤醒、Wi-Fi/有线切换融合得天衣无缝，比命令行手动拉起 `utun` 网卡稳得多。

## 四、sing-box 与 mihomo (Clash Meta)、Xray-core 深度横向对比

2026 年的代理内核格局其实很清晰，就是 **sing-box**、**mihomo** 和 **Xray-core** 三足鼎立。很多读者纠结到底该站哪一队，下面直接上实测对比表，再聊点实在的选型建议：

| 对比项目 | sing-box | mihomo (Clash Meta) | Xray-core |
| :--- | :--- | :--- | :--- |
| **核心定位** | 统一代理平台（客户端/网关/服务端通吃） | 规则分流导向的现代 Clash 主力内核 | 专注传输协议与抗干扰的前沿引擎 |
| **配置文件格式** | JSON（语义严格，无注释或需 JSONC） | YAML（人类可读性极佳，支持锚点与覆写） | JSON（偏底层工程风格，策略组能力弱） |
| **商业机场直连兼容** | 逐步普及（部分机场原生支持，其余需转换） | 统治级（95% 以上机场默认给 Clash 订阅） | 高（通用 V2Ray 订阅生态成熟） |
| **现代协议覆盖** | 极全（SS-2022/VLESS/Trojan/Hy2/TUIC/WG/AnyTLS） | 极全（并额外保留老旧 SSR 兼容层） | 强在 VLESS/Vision/Reality/XHTTP，缺部分 QUIC 协议 |
| **内存占用与低配适配** | 极优（`.srs` 按需加载，路由器/iOS 极稳） | 良好（支持 `.mrs` 二进制规则，整体略高于 sing-box） | 较低（纯传输引擎轻量，但缺少内建面板与策略组） |
| **DNS 与 TUN 精细度** | 顶级（DNS 与 Route 同级规则引擎） | 很强（支持 Fake-IP 与多级 Fallback，细节略逊） | 偏弱（原生 TUN 非强项，常需外挂） |
| **官方图形客户端** | 官方维护 SFI / SFM / SFA / SFT 原生全系 App | 依赖社区优秀 GUI（Clash Verge Rev / FlClash 等） | 依赖社区优秀 GUI（v2rayN / v2rayNG 等） |
| **日常上手与维护门槛** | 中等（手写 JSON 易踩版本变更坑；配合 GUI 较轻松） | 极低（教程铺天盖地，复制订阅即可用） | 低至中等（单节点简单，复杂分流繁琐） |

说句大实话，这两大主力内核（sing-box 和 mihomo）根本不是“谁消灭谁”的关系，而是**各占山头**：
- 如果你买了商业机场，平时根本不想操心什么 DNS 规则、`.srs` 编译或者订阅格式转换，就想复制一条链接点一下导入、五分钟看上 4K 视频，那选基于 mihomo 的 [Clash 机场生态](/articles/clash-airport-guide/)（比如 Clash Verge Rev、FlClash）绝对更省心，没必要为了赶时髦硬上 sing-box。
- 但如果你符合下面任意一条：**家里用小内存 OpenWrt 软路由做全家透明代理**、**iPhone/MacBook/Apple TV 全家桶想免费用原生 App 且极致省电**、**自己买 VPS 搭了 VLESS Reality + Hysteria2 双协议想在一个内核里精细控路由和 DNS**、或者**你是喜欢把一切网络流量握在自己手里的开发者**，那 sing-box 给你的掌控感和低资源占用体验，用顺手了是真的回不去。

## 五、桌面端与全平台 sing-box 客户端实战选型

绝大多数人没必要在终端里敲 `sing-box run -c config.json` 裸跑，选一款靠谱的图形客户端，既能享受 sing-box 内核的红利，又不用天天手改 JSON。按平台把当前最靠谱的客户端理一遍：

### 5.1 Windows 桌面端

Windows 上驱动 sing-box 内核的客户端主要有四条路（更完整的 Windows 横评可参考 [Windows 机场客户端指南](/articles/windows-airport-clients-guide/)）：

1. **v2rayN（最稳妥的多核方案）**：别被名字骗了，新版 v2rayN 早已不是单纯的 V2Ray 壳子。它内置了 Xray-core、sing-box 和 mihomo 三套内核，而且**你在 v2rayN 里开启 TUN 模式时，底层默认调用的就是 sing-box 内核**！你只需要像往常一样导入机场的通用订阅或者自建的 VLESS/Hysteria2 节点，v2rayN 会自动帮你生成合法的 sing-box JSON 配置并拉起虚拟网卡，彻底免去了手写 JSON 的痛苦。详细玩法可看 [V2RayN 使用教程](/articles/v2rayn-tutorial/)。
2. **GUI.for.SingBox（深度定制派首选）**：专门为 sing-box 打造的开源跨平台桌面前端，界面是清爽的现代卡片风。它把 sing-box 的入站、出站、DNS、规则集、TUN 参数全部做成了可视化表单，还内置了插件市场，支持直接把外部机场的 Clash/通用订阅在本地转换成 sing-box 配置，适合想系统学习 sing-box 配置逻辑的玩家。
3. **Hiddify（新手一键流）**：基于 Flutter 开发的开源全平台客户端，底层就是 sing-box。它的最大优点是“傻瓜化”——几乎什么格式的订阅链接粘进去都能自动识别解析，界面简洁，支持一键开关 TUN 模式。缺点是给进阶玩家留的精细自定义空间不如 GUI.for.SingBox。
4. **Throne（原 Nekoray 社区延续版）**：极客圈很喜欢的轻量级 Qt 桌面工具，启动飞快、内存极低，原生以 sing-box 为核心，支持直接粘贴各类单节点链接并开启系统代理或 TUN，非常适合手里有一堆自建节点、讨厌臃肿界面的开发者。

### 5.2 macOS 桌面端

Mac 用户对耗电和原生质感最敏感（详见 [Mac 机场客户端指南](/articles/mac-airport-clients-guide/)）：

- **sing-box for macOS（SFM，官方原生版）**：直接上架了 Mac App Store（需要非国区 Apple ID），也提供 GitHub 独立签名包。纯 Swift 编写，原生调用 macOS 的 Network Extension，菜单栏交互极度克制、后台功耗几乎可以忽略不计，还支持通过 iCloud 和 iPhone、iPad、Apple TV 同步配置文件。唯一门槛是它**只认原生 sing-box JSON 订阅或本地 JSON 配置文件**，不能直接吞 Clash YAML。
- **GUI.for.SingBox / v2rayN (macOS) / Hiddify**：如果你手头只有普通机场订阅又想在 Mac 上用 sing-box，用这三款开源前端过渡最顺手。注意下载时核对处理器架构：M1/M2/M3/M4 芯片务必选 `arm64` / `aarch64` 版本；如果首次双击被系统提示“已损坏无法打开”，在终端执行 `sudo xattr -r -d com.apple.quarantine "/Applications/软件名.app"` 解除 Gatekeeper 隔离即可。

### 5.3 移动端与 OpenWrt 软路由

- **iOS / tvOS**：官方 **sing-box（SFI / SFT）** 免费上架 App Store，是 Apple TV 上最香的免费原生代理工具之一（不用再折腾旁路由就能让 Apple TV 直接看流媒体）。如果希望在 iPhone 上直接吞各种格式的机场链接，还是配一个 Shadowrocket 或 Stash 更省事（见 [iOS 机场客户端指南](/articles/ios-airport-clients-guide/)）。
- **Android**：官方 **sing-box（SFA）** 干净极简；更推荐给普通用户的是 **NekoBox for Android** 或 **Hiddify**，原生基于 sing-box 内核且能直接解析机场通用订阅和 Clash 订阅，分应用代理非常顺手（见 [Android 机场客户端指南](/articles/android-airport-clients-guide/)）。
- **OpenWrt / Linux 软路由**：**HomeProxy** 是专门为新版 OpenWrt（内置 firewall4 / nftables）+ sing-box 打造的透明代理插件，代码干净、内存占用远低于传统重型插件，256MB 内存的硬路由也能丝滑跑起全套分流；喜欢命令行轻量化部署的 Linux 玩家则常用 **ShellCrash** 切换 sing-box 内核，或者直接用 systemd 托管单文件。更多客户端教程可前往 [sing-box 客户端使用教程](/articles/sing-box-client-tutorial/)。

## 六、实战配置：一份现代规范的 sing-box JSON 核心骨架

纸上谈兵不如看真代码。下面是一份遵循现代 sing-box（1.11+ 规范，采用 `rule_set` 二进制规则集与 `route action` 动作机制）精简后的核心配置骨架。它能帮你直观理解 DNS 防泄漏、TUN 接管、本地混合端口、AI/国内分流是怎么咬合在一起的：

```json
{
  "log": {
    "level": "info",
    "timestamp": true
  },
  "dns": {
    "servers": [
      {
        "tag": "dns_proxy",
        "address": "https://1.1.1.1/dns-query",
        "detour": "proxy"
      },
      {
        "tag": "dns_direct",
        "address": "https://223.5.5.5/dns-query",
        "detour": "direct"
      },
      {
        "tag": "dns_fakeip",
        "address": "fakeip"
      }
    ],
    "rules": [
      {
        "outbound": "any",
        "server": "dns_direct"
      },
      {
        "rule_set": "geosite-cn",
        "server": "dns_direct"
      },
      {
        "query_type": ["A", "AAAA"],
        "server": "dns_fakeip"
      }
    ],
    "fakeip": {
      "enabled": true,
      "inet4_range": "198.18.0.0/15",
      "inet6_range": "fc00::/18"
    },
    "independent_cache": true,
    "strategy": "prefer_ipv4"
  },
  "inbounds": [
    {
      "type": "mixed",
      "tag": "mixed-in",
      "listen": "127.0.0.1",
      "listen_port": 7897
    },
    {
      "type": "tun",
      "tag": "tun-in",
      "interface_name": "sb-tun0",
      "address": ["172.19.0.1/30", "fdfe:dcba:9876::1/126"],
      "auto_route": true,
      "strict_route": true,
      "stack": "mixed"
    }
  ],
  "outbounds": [
    {
      "type": "selector",
      "tag": "proxy",
      "outbounds": ["auto", "jp-vless-reality", "us-hy2", "direct"],
      "default": "auto"
    },
    {
      "type": "selector",
      "tag": "ai-group",
      "outbounds": ["us-hy2", "jp-vless-reality"],
      "default": "us-hy2"
    },
    {
      "type": "urltest",
      "tag": "auto",
      "outbounds": ["jp-vless-reality", "us-hy2"],
      "url": "https://www.gstatic.com/generate_204",
      "interval": "10m",
      "tolerance": 80
    },
    {
      "type": "direct",
      "tag": "direct"
    }
  ],
  "route": {
    "auto_detect_interface": true,
    "final": "proxy",
    "rules": [
      {
        "action": "sniff"
      },
      {
        "protocol": "dns",
        "action": "hijack-dns"
      },
      {
        "ip_is_private": true,
        "outbound": "direct"
      },
      {
        "rule_set": "geosite-openai",
        "outbound": "ai-group"
      },
      {
        "rule_set": ["geosite-cn", "geoip-cn"],
        "outbound": "direct"
      }
    ],
    "rule_set": [
      {
        "tag": "geosite-cn",
        "type": "remote",
        "format": "binary",
        "url": "https://raw.githubusercontent.com/SagerNet/sing-geosite/rule-set/geosite-cn.srs",
        "download_detour": "proxy",
        "update_interval": "1d"
      },
      {
        "tag": "geoip-cn",
        "type": "remote",
        "format": "binary",
        "url": "https://raw.githubusercontent.com/SagerNet/sing-geoip/rule-set/geoip-cn.srs",
        "download_detour": "proxy",
        "update_interval": "1d"
      },
      {
        "tag": "geosite-openai",
        "type": "remote",
        "format": "binary",
        "url": "https://raw.githubusercontent.com/SagerNet/sing-geosite/rule-set/geosite-openai.srs",
        "download_detour": "proxy",
        "update_interval": "1d"
      }
    ]
  },
  "experimental": {
    "cache_file": {
      "enabled": true,
      "path": "cache.db",
      "store_fakeip": true
    },
    "clash_api": {
      "external_controller": "127.0.0.1:9090",
      "external_ui": "ui"
    }
  }
}
```

看懂这段配置里的四个关键细节，你就超过了八成照抄模板的新手：

1. **为什么 `dns.rules` 第一条要写 `"outbound": "any", "server": "dns_direct"`**：因为你的代理节点本身可能填的是域名（比如 `jp.example.com`），内核连节点之前得先解析节点域名。如果这条解析也被送去 `dns_proxy` 走代理查，就会陷入“先有鸡还是先有蛋”的死循环，全网直接瘫痪！把节点解析统一交给 `dns_direct`，死锁立马解开。
2. **为什么同时留着 `mixed-in` 和 `tun-in`**：`tun-in` 负责全局接管，但如果你在写代码时想把 TUN 关掉省电、或者需要连公司 VPN 避开路由冲突，保留着 `127.0.0.1:7897` 的 `mixed` 入站端口，浏览器插件和终端环境变量照样可以随时无缝接进来。
3. **`strict_route: true` 与 `auto_detect_interface: true`**：前者能防止 Windows/macOS 在开启 TUN 时部分系统流量绕过虚拟网卡造成 DNS 泄漏；后者让内核在笔记本切换 Wi-Fi、插拔网线或连手机热点时，自动追踪当前活跃的物理出口网卡，大幅减少切网断流。
4. **千万别把机场订阅丢进不明来源的在线转换网站**：很多用户手里只有 Clash 订阅，为了转成 sing-box JSON，顺手去搜了个公开的在线订阅转换。记住，订阅链接就是你的明文密码和节点资产！如果你需要长期把多家机场和自建节点合并成 sing-box 订阅，最安全靠谱的做法是在自己电脑、NAS 或闲置 VPS 上用 Docker 跑一个开源的 **Sub-Store**，完全本地化转换和定制模板，数据绝不经他人之手。

### 6.2 链式代理（`detour`）实战：机场中转 + 干净落地 IP 的终极玩法

聊 sing-box 如果不提 `detour`（出站链式代理），那就白瞎了它最让老手着迷的一个特性。

现在很多人都有一个共同的痛点：花钱买的商业机场线路确实快，晚高峰 4K 秒开、延迟四五十毫秒，但因为几千个用户共用同一个落地出口 IP，拿去登 ChatGPT、Claude、PayPal、海外银行或者做跨境社媒运营，动不动就弹出人机验证甚至直接封号；反过来，自己花几美元买一台带有干净 [原生 IP 或住宅 IP](/articles/native-ip-vs-residential-ip/) 的海外小鸡，IP 纯净度满分，可国内直连过去丢包丢到怀疑人生，晚高峰连网页都刷不出来。

在 sing-box 里，解决这个死结只需要在出站节点里加一行 `"detour": "你的机场高速节点"`。

它的流量路径非常优雅：你的电脑先通过高速的 [中转机场](/articles/transit-airport-guide/) 节点（比如香港或日本专线节点）丝滑出境，到达机场落地机后，再由机场节点把加密后的流量直接转发到你那台纯净的美国/日本住宅 IP 落地小鸡上，最后由你的专属小鸡去访问目标 AI 或流媒体网站。

实操里有四个老手才会提醒你的细节：
- **底层协议搭配有讲究**：前置跳板（机场）和后置落地（自建小鸡）之间的连接，尽量避免“TCP 代理套 TCP 代理”在极高丢包环境下触发双层 TCP 拥塞崩溃。如果前置是优质专线机场（几乎零丢包），后置落地用 [VLESS Reality](/articles/vless-protocol-guide/)、SOCKS5-TLS 或 Shadowsocks-2022 都很稳；如果想在后置落地里跑 WireGuard（比如连 Warp 或商业住宅 WireGuard），sing-box 原生支持把 WireGuard 出站的 `detour` 指向上游支持 UDP 转发的代理节点，而且记得把 WireGuard 的 `mtu` 适当调小（比如从 1420 降到 1280），防止封装后超过公网 MTU 触发分片丢包。
- **路由分流别一刀切**：千万别把全部网页浏览和 YouTube 4K 都塞进链式代理，不仅白白消耗你小鸡的月流量，还会多绕一跳延迟。正确做法是在 `route.rules` 里只把 `geosite-openai`、`anthropic`、特定流媒体或工作域名指向你的链式落地节点，日常查资料看视频继续走高速机场直出。
- **确保前置机场节点开启 UDP**：如果你的落地小鸡是 Hysteria2、TUIC 或 WireGuard（底层全走 UDP），前置机场节点必须原生支持 UDP 转发，否则链式握手直接超时。怎么判断？先用普通模式连上机场节点，测一下 Telegram 语音或 DNS over UDP 通不通就知道了。
- **面板实时监控连接归属**：前面配置骨架里我们在 `experimental.clash_api` 开了 `127.0.0.1:9090`。这可不是摆设——sing-box 完整兼容 Clash 控制接口，你可以直接用浏览器打开 **Zashboard**、**MetaCubeXD** 或 **Yacd** 这类 Web 面板连上 `9090` 端口。点进“连接（Connections）”标签页，每一条流量从哪个进程发出、命中了哪条 `.srs` 规则、走了哪个 `detour` 链条、实时上传下载多少流量，全看得一清二楚，排错效率比翻黑框日志高十倍。

### 6.3 商业机场订阅转 sing-box 的安全落地方案

前面反复强调别把机场订阅贴进陌生的公开在线转换网站，那普通人手里只有机场给的 Clash YAML 订阅，又想在 macOS 官方 SFM、iOS 官方 SFI 或 OpenWrt HomeProxy 上用 sing-box，到底该怎么办？目前最稳妥、完全掌控在自己手里的路线有三条：

1. **优先看机场后台是否已提供原生 sing-box 订阅**：2025 至 2026 年，越来越多技术底子扎实的中高端机场已经在面板里加了原生 sing-box 订阅按钮，或者能自动识别 sing-box 客户端的 User-Agent 下发对应 JSON。拿到原生订阅前，记得确认它下发的配置语法和你本地 sing-box 内核大版本匹配（比如是否已经从老式 `geosite` 升级到了 `rule_set`）。
2. **桌面端用 v2rayN / GUI.for.SingBox / Hiddify 做本地转换**：这类开源客户端在你的本机内存里直接解析机场订阅并动态生成对应版本的 sing-box JSON，没有任何第三方中转服务器经手，且随软件更新自动适配最新的 sing-box 字段规范，省心程度最高。
3. **进阶玩家自建 Sub-Store（Docker / Cloudflare Workers）**：如果你手头有两三家机场加上几台自建节点，想把它们合并过滤、按地区分组、自动套上自己维护的现代 `.srs` 规则集，并生成一条私有加密链接同时喂给家里的 iPhone、Mac、Apple TV 和软路由，自己搭一个开源的 **Sub-Store** 是目前公认的终极解法。一次配好模板，以后不管换哪家机场，所有设备点一下“更新订阅”全自动同步。

## 七、OpenWrt 与 Linux 软路由上的 sing-box 透明代理实操

很多老玩家最后爱上 sing-box，根本不是因为桌面端，而是因为家里的 **OpenWrt 软路由** 或 **Linux 旁路由**。把 sing-box 塞进路由器里，家里的 iPhone、iPad、电视盒子、PlayStation、Switch、智能音箱不用装任何客户端，连上 Wi-Fi 就能自动按规则分流，这才是全屋无缝体验的终点。

但在软路由上部署 sing-box，跟在 Windows/Mac 桌面端完全是两码事，有几个绕不开的硬核细节必须提前摸清：

### 7.1 软路由里选 TUN 模式还是 TProxy 模式？

在老一代 OpenWrt（iptables 时代），透明代理常常用 Redirect 接管 TCP、TProxy 接管 UDP，规则写得极其繁琐。到了现代 OpenWrt 23.05/24.10（全面转向 `nftables` / `firewall4`）配合 sing-box 时，主流方案演变成了两种：

- **TUN 模式（HomeProxy 默认及推荐方案）**：sing-box 在路由器里拉起一张虚拟网卡，配合 `nftables` 把局域网发往公网的流量引流进 TUN。优点是配置极简、天然同时接管 TCP/UDP/ICMP、对游戏主机（Switch/PS5）的 FullCone NAT 兼容很好，而且 `auto_route` 逻辑成熟，不容易把路由器自己搞成砖头。
- **TProxy 模式（极客性能派）**：直接通过 Linux 内核的 `tproxy` 模块在三层/四层拦截数据包，省去了 TUN 虚拟网卡的用户态/内核态来回拷贝开销。在低性能 ARM 路由器（如老款硬路由）上跑 500M–1000M 高速宽带时，TProxy 的 CPU 占用率明显比 TUN 低一截，但防火墙 `nftables` 规则和路由策略表（`ip rule`）配置门槛高得多，写错一行就会导致局域网全断或回环死机。

如果你用的是 N100、J4125 这类 x86 软路由或者高性能 ARM 盒子（如 NanoPi R4S/R5S/R6S），直接用 HomeProxy 跑 TUN 模式就能轻松跑满千兆，完全没必要折腾手写 TProxy；只有 CPU 算力吃紧的低配硬路由，才值得花时间上 TProxy。

### 7.2 软路由跑 sing-box 必须补上的三条防翻车规则

1. **严防局域网 BT/PT 下载和 NAS 同步跑进代理**：很多人刚配好软路由，晚上挂着 NAS 下载几十 GB 的 PT 蓝光电影，第二天醒来发现机场一个季度的 500GB 流量全被刷干了！原因很简单：BT/PT 节点遍布全球，海外 Peer 的 IP 命中了 `final: proxy` 规则，全走了代理。在软路由的 sing-box 规则里，务必把 NAS 的局域网固定 IP（通过 `source_ip_cidr`）直接放行 `direct`，或者在 `route.rules` 里针对 `protocol: "bittorrent"` 直接走 `direct`。
2. **管好局域网的 IPv6 流量**：现在国内三大运营商家庭宽带基本都默认下发了公网 IPv6。如果你的软路由只接管了 IPv4 流量，或者机场节点本身不支持 IPv6 出站，局域网设备访问 Google/YouTube 时会优先走运营商直连 IPv6，直接撞墙超时，导致网页卡十几秒才回退到 IPv4 打开。稳妥做法要么在 sing-box 的 DNS 里把海外域名策略设为 `ipv4_only`，要么在软路由上把局域网 IPv6 代理链路完整打通并做好测试，切忌半吊子开一半留一半。
3. **给局域网管理后台和运营商测速留好逃生通道**：万一远程 `.srs` 规则集下载失败或者主力机场临时跑路，千万别把路由器自己的 SSH 和 LuCI 后台锁死。在 `route.rules` 最顶部永远放好 `"ip_is_private": true -> "direct"`，确保无论代理通不通，你随时都能连上 `192.168.1.1` 进后台改配置。

## 八、系统代理与 TUN 实战、开发终端协同及功耗调优

把配置跑起来只是第一步，真正考验一套代理工具能不能当主力，看的是你每天写代码、开会、打游戏、合盖通勤时它顺不顺手、吵不吵人。

### 7.1 终端、Git、Docker、WSL2 与浏览器协同工作流

对于程序员和重度办公用户，我最推荐两种成熟协同方案：

- **方案 A（轻量不扰民）：关掉 TUN，只开 `mixed` 端口 + 浏览器插件 + 终端按需代理**
  如果你平时要连公司内网、打国服游戏、或者电脑上跑了一堆国内企业通信软件，开着 TUN 偶尔会碰到内网域名被 FakeIP 拦住、游戏延迟跳动的小麻烦。不如直接关掉 `tun-in`，让 sing-box 只在后台安静监听 `127.0.0.1:7897`：
  - 浏览器装 **ZeroOmega（SwitchyOmega 继任者）**，新建情景模式指向 `127.0.0.1:7897`，配合自动切换规则，只有访问海外站点才走 sing-box，国内网站和公司内网连本地代理端口都不沾边。
  - Windows PowerShell 或 macOS Zsh 里配好 `proxy_on` / `proxy_off` 快捷命令，需要 `git pull`、`npm install`、`pip`、`brew` 时敲一下命令，记得顺手加上 `NO_PROXY="localhost,127.0.0.1,10.0.0.0/8,192.168.0.0/16"` 防止本地调试接口走歪。
  - Git 使用 SSH 方式拉代码时，在 `~/.ssh/config` 里通过 `ProxyCommand` 走 `127.0.0.1:7897` 的 SOCKS5 代理，走 443 端口连 `ssh.github.com`，稳得一批。

- **方案 B（全自动接管）：开启 TUN 模式 + 内网与私网段精准放行**
  如果你每天要用 Cursor、Docker Desktop、微软商店 UWP 应用、各种桌面端 AI 软件，懒得给每个软件单独填代理，那就直接开 TUN 模式：
  - **Windows 11 + WSL2**：在 `C:\Users\你的用户名\.wslconfig` 里加上 `networkingMode=mirrored` 开启镜像网络模式，配合宿主机 sing-box 的 TUN，WSL2 里不需要改任何环境变量就能直接流畅拉取 Docker 镜像和安装包。
  - **Windows 权限管理**：别每次都右键“以管理员身份运行”图形客户端，容易把开机自启和文件拖放搞废。像 GUI.for.SingBox、v2rayN 或 Clash Verge Rev 这类工具都支持注册后台系统服务来拉起 Wintun 虚拟网卡，装一次服务以后普通用户权限就能无感开关 TUN。
  - **公司内网域名绕过**：如果开了 TUN + FakeIP 后发现公司内网域名（比如 `*.corp.local`）打不开，只需在 `dns.rules` 中把内网域名后缀排在 `dns_fakeip` 规则之前，指定交给内网 DNS 或 `dns_direct` 解析，同时在 `route.rules` 里走 `direct` 即可完美共存。

### 7.2 功耗控制、休眠唤醒与冲突排查

用笔记本电脑（尤其是 MacBook Air/Pro 或轻薄 Windows 本）跑 sing-box，想要全天不插电续航不崩、后台稳如泰山，盯紧这四件事：

1. **把 `urltest` 测速间隔拉长到 10 分钟（`10m`）以上**：千万别设成 30 秒或 1 分钟。高频自动测速会让网卡无法进入低功耗休眠，每分钟批量向海外节点发起 TLS/QUIC 握手，是笔记本后台掉电的第一元凶。甚至日常主力节点很稳的话，直接用 `selector` 手动选定，完全不开后台轮询，功耗几乎为零。
2. **注意 Hysteria2 / TUIC 在高负载下的 UDP 软中断开销**：QUIC 类协议在丢包弱网下提速非常猛，但持续满速下载几十 GB 大文件时，UDP 加密和用户态拥塞控制的 CPU 消耗会略高于 [VLESS + Vision](/articles/vless-protocol-guide/) 或 Shadowsocks-2022。平时线路质量好时主力走 TCP 类协议，只有晚高峰丢包严重时切到 Hysteria2 救场，既省电又稳定。
3. **绝对不要和游戏加速器、企业 VPN 同时开 TUN**：Windows 上的 UU 加速器、雷神加速器，或者公司用的 Cisco AnyConnect、Sangfor VPN 都会强行篡改系统默认路由表。两个虚拟网卡一撞车，立刻出现“看着连上了其实全网断流”的惨剧。打游戏或连公司 VPN 前，顺手把 sing-box 的 TUN 开关关掉，或者改用上面的“方案 A（仅浏览器插件走本地端口）”，永绝后患。
4. **Windows Defender 误报与休眠假死**：Go 语言编译的 sing-box 核心偶尔会被 Defender 抽风误杀，从 GitHub 官方仓库确认哈希无误后，把客户端目录加入 Defender 排除项即可。笔记本合盖换 Wi-Fi 唤醒后如果网页转圈，先检查是否开启了 `auto_detect_interface: true`；若偶发假死，重开关一次 TUN 刷新路由表就能瞬间恢复。

### 8.3 进阶加分项：单进程同跑多协议服务端与内置排错命令

前面聊的大多是把 sing-box 当客户端和软路由用，其实如果你自己买过海外 VPS 折腾自建节点，sing-box 当服务端同样香得离谱。

以前想在一台 1 核 512MB 的廉价小鸡上同时提供 VLESS Reality（TCP 443）和 Hysteria2（UDP 443）双协议——平时走 TCP 稳如老狗，晚高峰丢包切 UDP 救命——你得装一个 Xray-core 再装一个 Hysteria 服务端，管两套 systemd 服务、看两份日志、盯两份证书。换成 sing-box 后，**一个进程、一份 `config.json` 就能同时监听 TCP 443 跑 VLESS + Vision + Reality、监听 UDP 443 跑 Hysteria2 或 TUIC v5**，因为 TCP 和 UDP 的 443 端口在操作系统里互不冲突，内存总共也就吃掉二十多兆。

而且 sing-box 命令行本身自带了一套特别趁手的运维小工具，不管你是写客户端配置还是写服务端配置，日常用熟这三条命令能省掉大半排错时间：

1. **配置语法预检（`sing-box check -c config.json`）**：改完 JSON 千万别直接重启服务，先敲一下 `check`。它不仅会抓出 JSON 尾逗号和括号不匹配，还会直接告诉你哪个字段在新版本里被废弃了、哪条路由规则引用了不存在的 `tag`，甚至会提前指出潜在的 DNS 循环依赖，比对着崩溃日志猜谜强太多。
2. **一键格式化（`sing-box format -w -c config.json`）**：手改 JSON 缩进乱七八糟时，一条命令帮你把整份配置排得整整齐齐，视觉清爽了，低级拼写错误自然少一半。
3. **内置密钥与凭证生成器（`sing-box generate`）**：需要给 VLESS 生成 UUID、给 Reality 生成 X25519 公私钥对、或者给 Shadowsocks-2022 生成符合长度要求的 Base64 密钥时，直接执行 `sing-box generate uuid`、`sing-box generate reality-keypair`、`sing-box generate rand --base64 16`，完全不用再去网上找第三方在线生成器，既快又绝对安全。

很多老手正是因为客户端、软路由和海外服务器全套统一成了 sing-box，维护心智负担一下子降了一大半——以后不管哪个平台出新特性或者要排查一条链路的握手日志，看的是同一套日志格式、用同一套排错逻辑，这种前后一致的清爽感，是混用三四个不同内核时很难体会到的。

## 九、sing-box 常见踩坑排错与老用户迁移建议

最后整理一份我在社区和自己折腾过程中见过最多的 sing-box 报错清单，以及给 Clash / V2Ray 老用户的客观迁移建议。

### 8.1 常见报错与秒级定位

1. **启动直接报错 `invalid character '}' looking for beginning of object key string`**
   - **原因**：JSON 语法里多写了一个**尾逗号**（比如数组最后一个元素或者大括号最后一行后面多了个 `,`）。标准 JSON 不允许尾逗号，也不允许随便写 `//` 注释（除非客户端明确支持 JSONC）。用 VS Code 打开配置，红波浪线一眼就能揪出来。
2. **升级内核后报错 `unknown field "geosite"` 或 `sniff is deprecated / removed`**
   - **原因**：踩中了 sing-box 大版本移除废弃字段的坑。对照官方 Changelog，把老的 `geosite`/`geoip` 换成 `rule_set`（`.srs`），把入站里的 `sniff` 挪到 `route.rules` 里写成 `{"action": "sniff"}`。如果懒得手动改，直接用最新版 GUI.for.SingBox、v2rayN 或更新后的 Sub-Store 模板重新生成一份配置。
3. **首次启动一直卡在下载 `.srs` 规则集，导致整个内核起不来**
   - **原因**：远程 `.srs` 规则集托管在 GitHub 上，如果 `download_detour` 填了 `direct`，国内直连 GitHub 经常超时；如果填了 `proxy`，但你的 `cache_file` 里又没有缓存，某些老版本启动顺序不对也会卡住。
   - **解法**：把 `download_detour` 指向你的代理组，或者给 `.srs` 链接换上稳定的加速镜像地址，同时务必启用 `experimental.cache_file`，下过一次就落盘本地，以后秒开。
4. **能连上代理，但所有海外网站打不开，日志里全是 `DNS` 超时或回环**
   - **原因**：十有八九是 `dns.rules` 里漏掉了 `"outbound": "any"` 走直连 DNS 的规则，或者 `dns_direct` 忘了写 `"detour": "direct"`，导致连节点域名本身都解析不出来。
5. **macOS 开启 TUN 后 Safari 打不开网页，Chrome 却正常**
   - **原因**：苹果自带的 **iCloud 专用代理（Private Relay）** 劫持了 Safari 流量，和 sing-box 的 FakeIP 发生冲突。去“系统设置 > Apple ID > iCloud > 专用代理”里直接关掉，Safari 瞬间恢复丝滑。
6. **Apple TV 装好官方 sing-box（SFT）后不知道怎么导入长篇 JSON 配置**
   - **解法**：千万别傻傻拿着遥控器去敲订阅链接！确保你的 iPhone 和 Apple TV 连在同一个 Wi-Fi 局域网里，先在 iPhone 的官方 sing-box（SFI）里把配置文件导好并验证跑通，然后打开 Apple TV 上的 SFT，选择导入配置文件，直接用 iPhone 扫屏幕上的二维码或者开启 iCloud 同步，十秒钟就能把完整配置无损传过去。如果家里电视看 Netflix、Disney+ 或 YouTube 4K 频繁缓冲，记得进策略组把流媒体规则绑定到支持对应地区解锁的原生节点上，不要放任自动测速组乱切地区。
7. **规则集明明命中了直连，但访问某些国内 App 或网银还是慢半拍**
   - **原因**：常见于双栈网络（IPv4+IPv6）下 DNS 返回了不可达的 IPv6 地址，或者 `dns_direct` 填了离你所在省份很远的公共 DNS，导致国内视频站给你分配了跨省甚至跨运营商的 CDN 节点。
   - **解法**：把 `dns_direct` 换成延迟最低的阿里 DoH（`223.5.5.5`）或腾讯 DoH（`119.29.29.29`），必要时在 `dns.rules` 里针对国内域名指定你的本地宽带网关 DNS；如果家里宽带 IPv6 质量不稳定，在 `dns` 全局配置里保留 `"strategy": "prefer_ipv4"` 或直接设为 `"ipv4_only"`，网页秒开的体感会立刻回来。

### 8.2 迁移建议：你现在到底需不需要切到 sing-box？

别被技术圈的“唯新论”裹挟，选工具的核心标准永远是**省心、稳用、贴合你的设备**。你可以对照下面两条线做决定：

- **建议立刻拥抱 sing-box 的人群**：
  - 家里用 OpenWrt 软路由（尤其是内存 128MB–512MB 的硬路由），装 HomeProxy + sing-box 比跑臃肿的老插件稳太多；
  - 苹果全家桶用户（iPhone + Mac + Apple TV），想用官方免费原生 App 且看重极低耗电和 iCloud 同步；
  - 手里同时维护 VLESS Reality、Hysteria2、TUIC、WireGuard 等多种自建协议，希望用一个统一内核彻底解决所有分流与 DNS 问题。
- **完全可以继续安心用 mihomo（Clash Verge Rev / FlClash）的人群**：
  - 主力依赖商业机场的 Clash YAML 托管订阅，且当前机场尚未提供原生 sing-box 订阅；
  - 习惯了 Clash 的 YAML 覆写脚本（JavaScript Merge）和各种现成面板，电脑内存充裕（16GB/32GB），日常用着本来就毫无卡顿。

哪怕你决定迁移，也建议先在电脑上保留原有客户端（关掉它的开机自启和系统代理，别抢 `7890`/`7897` 端口），用 v2rayN 或 GUI.for.SingBox 试跑一周，确认国内直连、AI 工具解锁、开发终端和休眠唤醒全都顺畅无误，再彻底卸载旧工具。想进一步对比全平台客户端选型，可以直接翻看站内的 [Clash 机场客户端与生态指南](/articles/clash-airport-guide/) 或前往 [全平台客户端导航中心](/clients/) 按系统挑选。
