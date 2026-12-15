---
title: "sing-box 客户端教程：跨平台安装、订阅配置与 TUN 接管实操指南"
seoTitle: "sing-box客户端教程：跨平台图形端部署、订阅导入与分流配置｜梯子快选"
description: "全面讲解新一代通用代理内核 sing-box 及其全平台官方图形客户端（SFA、SFI、SFM）、第三方桌面端与 Linux 守护进程的订阅导入、JSON 规则集适配、TUN 接管及版本升级排错。"
category: "guides"
primaryKeyword: "sing-box客户端教程"
secondaryKeywords:
  - "sing-box配置教程"
  - "sing-box订阅导入"
  - "SFA SFI SFM教程"
  - "sing-box GUI"
publishedAt: "2026-12-15"
updatedAt: "2026-12-15"
readingMinutes: 22
featured: false
pillar: false
schemaType: "HowTo"
summaryAnswer: "sing-box 是新一代高性能多协议统一代理内核，原生支持 VLESS Reality、Hysteria2 与 TUIC，并提供官方图形端（SFI/SFM/SFA）及多种第三方桌面外壳。安装对应平台客户端后，在 Profiles 中导入机场提供的 sing-box JSON 订阅链接，核对 `.srs` 远程规则集与当前内核大版本兼容，启动 TUN 模式并授权系统网络扩展，即可实现极低内存占用的全平台分流接管。"
howToSteps:
  - name: "按操作系统选定官方端或第三方图形外壳"
    text: "苹果手机和电视装外区免费官方 SFI，Mac 装官方 SFM，安卓装官方 SFA；Windows 用户优先选 V2RayN（调用 sing-box 内核）、Hiddify 或 GUI.for.SingBox，Linux 服务器直接跑官方二进制配 systemd。"
  - name: "获取与当前内核版本匹配的 sing-box JSON 订阅"
    text: "在机场用户后台复制标注为“sing-box”的 JSON 订阅链接；若机场只给 Base64 或 Clash 订阅，可改用自带转换能力的第三方客户端，或通过本地/私有转换工具输出适配新版内核的 JSON。"
  - name: "在客户端中创建远程配置文件（Remote Profile）"
    text: "进入 Profiles 页面新建配置，类型选 Remote，粘贴纯 sing-box 订阅 URL 并开启自动更新，点击创建等待客户端下载并完成 JSON 语法校验。"
  - name: "检查内核大版本与 `.srs` 规则集下载链路"
    text: "确认配置使用新版 `rule_set`（`.srs` 二进制规则集）与 `action` 路由动作，避免旧版 `geoip/geosite` 废弃字段报错；确认规则集下载地址可达或正确配置 `download_detour`。"
  - name: "启动 TUN 虚拟网卡并验证分组测速与路由日志"
    text: "在 Dashboard 开启服务并授予 VPN/TUN 权限，前往 Groups 测试节点延迟选定出口，再打开 Logs 核对国内域名走 `direct`、海外域名走代理出口。"
faq:
  - q: "sing-box 官方客户端和 Clash Verge / V2RayN 有什么本质区别？"
    a: "sing-box 首先是一个用 Go 编写的底层通用代理内核，主打极低内存占用、现代协议原生支持和统一 JSON 配置；官方推出的 SFI/SFM/SFA 极度克制轻量、紧贴系统原生框架，但只认标准 sing-box JSON 配置，不像 Clash Verge 那样直接吃 Clash YAML。"
  - q: "为什么把机场的通用订阅或 Clash 订阅直接粘贴进 sing-box 官方客户端会报错？"
    a: "官方客户端（SFA/SFI/SFM）不内置 Base64 通用订阅或 Clash YAML 解析器，喂进去就会直接报 `invalid json`。要么向机场获取专门的 sing-box JSON 订阅链接，要么改用内置自动转换能力的第三方 sing-box 图形客户端（如 Hiddify、Karing、V2RayN）。"
  - q: "sing-box 更新到 1.11 / 1.12 以上版本后，旧配置文件提示 geoip 或 legacy outbound 报错怎么办？"
    a: "sing-box 迭代节奏非常激进，新版移除了早期内嵌 `geoip.db/geosite.db` 以及 `dns/block` 特殊出站写法，统一迁移为远程 `.srs` 规则集（`rule_set`）和路由 `action` 动作。解决办法是让机场升级订阅模板，或换用适配新版内核的转换模板。"
  - q: "Linux 服务器上开启 sing-box TUN 模式会不会导致 SSH 断连失联？"
    a: "如果配置了 `auto_route: true` 却没有把 SSH 入站段或服务器内网路由排除干净，确实有可能把远程 SSH 回包路由搅乱导致失联。服务器环境建议先在 screen/tmux 里配合定时自动回滚命令测试，或者只开本地 SOCKS5/HTTP 混合入站按需代理，不要盲目开全局 TUN。"
  - q: "iOS 端用官方 SFI 相比 Stash、Shadowrocket 有什么优缺点？"
    a: "最大优点是完全免费（外区 App Store 免费下载）且内存控制极佳，配合 `.srs` 二进制规则集极少触发 iOS 50MB 后台内存强杀；缺点是界面极简、没有花哨的规则覆写和可视化请求抓包面板，而且对机场 JSON 模板的版本兼容性要求很严。"
references:
  - label: "sing-box 官方技术文档与配置规范"
    url: "https://sing-box.sagernet.org/"
  - label: "sing-box 官方开源仓库（含 SFI/SFM/SFA）"
    url: "https://github.com/SagerNet/sing-box"
  - label: "sing-box 1.11/1.12 迁移与废弃字段变更说明"
    url: "https://sing-box.sagernet.org/migration/"
relatedSlugs:
  - "sing-box-complete-guide"
  - "linux-airport-clients-guide"
  - "v2rayn-tutorial"
  - "airport-subscription-import-tutorial"
  - "airport-connection-failed-troubleshooting"
---

这两年新开的机场和升级过架构的老牌服务商，底层协议基本都在往 Hysteria2、TUIC v5、VLESS Reality 甚至 AnyTLS 上靠。传统 V2Ray/Xray 内核和老 Clash 内核在多协议统一调度、移动端内存控制上开始显得吃力，于是 **sing-box** 成了目前跨平台最受开发者和机场运维欢迎的新一代通用内核。

如果你想先搞明白 sing-box 的底层架构和协议优势，可以先看本站的 [sing-box 架构完全指南](/articles/sing-box-complete-guide/)。这篇教程完全从**实战落地和排错**出发：帮你选对各个系统的客户端、迈过新手 90% 会栽跟头的“JSON 订阅格式门槛”、把 TUN 虚拟网卡和规则集跑稳，同时把 sing-box 每次大版本升级最容易炸配置的地方提前给你拆清楚。

---

## 一、全平台 sing-box 客户端选型：官方端 vs 第三方外壳

上手 sing-box 之前，先搞清楚一个概念：**sing-box 本身是底层内核**，围绕这个内核长出了两套截然不同的客户端阵营：
1. **官方原生客户端（SFI / SFM / SFA）**：作者团队直接维护，紧贴 iOS、macOS、Android 原生界面，体积小、省电、内存占用极低，**但极其“挑食”——只认严格符合当前内核版本的标准 JSON 配置文件**，绝不帮你做订阅转换。
2. **第三方图形外壳（Hiddify、Karing、V2RayN、GUI.for.SingBox、NekoBox 等）**：底层调用 sing-box 内核跑流量，但前端加上了订阅格式自动转换、节点列表管理、测速面板和开关按钮，对习惯传统订阅链接的普通用户友好得多。

直接对照下表选，别装错：

| 操作系统 | 官方原生客户端 | 常见第三方图形外壳 | 真实使用选型建议 |
| :--- | :--- | :--- | :--- |
| **Windows** | 仅命令行内核（无官方桌面 GUI） | **V2RayN**（切换 sing-box 内核）、**Hiddify**、**GUI.for.SingBox** | 新手直接装 [V2RayN](/articles/v2rayn-tutorial/) 或 Hiddify；习惯自己管配置模板的进阶用户选 GUI.for.SingBox |
| **macOS** | **SFM**（sing-box for macOS） | Hiddify、Karing、GUI.for.SingBox | 机场原生给 sing-box 链接的直接用官方 SFM，原生系统扩展稳且省电；否则用 Hiddify 或 [Stash](/articles/stash-tutorial/) |
| **iOS / iPadOS / tvOS** | **SFI**（sing-box for iOS） | Hiddify、Karing | 想免费、极致轻量不杀后台，首选外区官方 SFI；机场没适配 JSON 模板则选 Karing 或小火箭 |
| **Android** | **SFA**（sing-box for Android） | **NekoBox**、Hiddify、Karing | 有原生 sing-box 订阅装官方 SFA（分应用代理很干净）；只有通用 Base64 订阅用 NekoBox 或 [v2rayNG](/articles/v2rayng-tutorial/) |
| **Linux** | **官方二进制 + systemd** | GUI.for.SingBox、Hiddify | 无头服务器和开发者主力机首选官方二进制守护进程，桌面端对比可看 [Linux 客户端指南](/articles/linux-airport-clients-guide/) |

一句实在话：**别为了“追新”硬啃官方端**。如果你的主力机场压根没维护 sing-box 订阅模板，你硬要在 iPhone 上装官方 SFI，每次版本一更新都要自己改 JSON 规则集，会非常折磨人。先看机场支不支持，再定客户端。

为了方便你直接对号入座，我把平时工单里最常见的四类用户画像拆出来，对应给出最省心的组合方案：

- **画像一：Windows 办公 + 安卓/苹果手机日常混合使用，懒得研究 JSON**
  这种场景最怕折腾格式转换。Windows 端直接装 [V2RayN](/articles/v2rayn-tutorial/) 并把默认核心切到 `sing-box`，或者直接用 Hiddify；安卓用 NekoBox 或 Karing，苹果用 Karing 或 [Shadowrocket](/articles/shadowrocket-tutorial/)。这样所有设备都能直接吃机场原本的通用订阅或 Clash 订阅，享受 sing-box 内核对新协议的兼容性，又完全不用碰一行代码。
- **画像二：苹果全家桶（iPhone + iPad + Mac + Apple TV）重度用户，主力机场原生支持 sing-box**
  直接全套官方 **SFI + SFM**，外区 App Store 免费下载，开启 iCloud 同步配置文件。这一套在内存占用和续航表现上是苹果生态里的天花板，尤其在 iPhone 和 Apple TV 上，比跑重型脚本和庞大正则规则稳定得多。
- **画像三：程序员 / 运维（macOS / Linux 桌面 + 远程开发机）**
  本机用官方 SFM 或 Linux 官方二进制跑 systemd 守护进程，配合精准的 `route_exclude_address` 避开 Docker、Kubernetes 和公司内网段。命令行 `git`、`docker pull`、`pip`、`npm` 全部由 TUN 无感接管，开发体验极其干净。
- **画像四：家里折腾 OpenWrt 软路由 / 旁路由做全家透明代理**
  老式路由插件跑旧内核动辄吃掉两三百兆内存，在 256MB/512MB 内存的硬路由上很容易直接 OOM 重启。改用基于 sing-box 内核的 OpenWrt 插件（如 HomeProxy 等），配合精简 `.srs` 二进制规则集，能把路由器内存稳稳压在百兆以内，全家电视、游戏机、手机连上 Wi-Fi 自动分流。

---

## 二、迈过最大门槛：搞定 sing-box 订阅格式与安全边界

在我们接到的 sing-box 排错工单里，十个里面有八个连第一步都没跑起来——原因几乎清一色是**把 Base64 通用订阅或 Clash YAML 链接直接塞进了官方 SFI/SFM/SFA 里**。关于各家机场订阅格式的辨析，也可以配合查阅 [机场订阅导入教程](/articles/airport-subscription-import-tutorial/)。

### 情况 A：机场后台原生提供 sing-box 订阅（最省心）
现在维护勤快的机场（选购时可在 [机场品牌库](/airports/) 留意各家对新协议和客户端的适配情况），后台面板里通常已经内置了 sing-box 模板，表现为两种形式：
1. 仪表盘直接有 **“复制 sing-box 订阅”** 或 **“一键导入 SFI / SFA / SFM”** 按钮。
2. 面板只给了一条“统一订阅链接”，但后端开启了 User-Agent 自动识别——当 SFI/SFA/SFM 带着 `SFI/x.x.x`、`SFA/x.x.x` 或 `sing-box` 的请求头去拉取时，后端自动吐出完整的 JSON 配置文件（包含 `dns`、`inbounds`、`outbounds`、`route` 全部模块）。如果自动识别没生效，有些 V2Board/Xboard 面板支持在订阅链接末尾手工拼接 `&flag=sing-box` 强制指定返回格式。

如果你拿不准手里的统一链接到底支不支持 sing-box，在电脑终端里敲一行命令十秒就能验明正身（把尖括号换成你自己的订阅地址）：
```bash
curl -s -A "sing-box 1.11.0" "https://你的订阅链接" | head -n 20
```
如果屏幕上吐出来的是 `{` 开头、里面能看到 `"outbounds"`、`"route"`、`"inbounds"` 的标准 JSON 文本，说明机场原生适配好了，直接导入官方端就能用；如果吐出来的是 `proxies:`（Clash YAML）或者一整段没有空格的字母乱码（Base64），那就说明这条链接后端没给 sing-box 做专门模板，别硬往官方客户端里塞。

### 情况 B：机场只有通用（Base64）或 Clash YAML 订阅
如果你的机场只给通用链接或 Clash 链接，有两条路可以走，千万别走第三条歪路：
1. **路子一（最稳妥）：换用自带解析器的第三方 sing-box 客户端**。比如在手机/电脑上装 **Hiddify**、**Karing** 或在 Windows 上用 **V2RayN** 把默认核心设为 sing-box。你直接把机场的通用订阅或 Clash 订阅贴进去，软件在**本地设备内存里**自动把它翻译成 sing-box JSON 交给内核运行，既不用折腾模板，又绝对安全。
2. **路子二（极客向）：本地运行 Sub-Store 或自建私有转换服务**。如果你既想用官方 SFI/SFM/SFA，又手里捏着两三家只给通用订阅的机场，最规范的做法是在自己电脑、NAS 或个人 VPS 上用 Docker 跑一套私有的 **Sub-Store**（或者搭配开源转换模板），把多条机场订阅聚合过滤后，输出一个仅限你自己访问（带随机长路径密钥）的 sing-box JSON 订阅地址。这样既能随时根据 sing-box 新版本自己改模板字段，又能把多机场节点合并到同一套策略组里切换。

**必须避开的歪路——公开网页在线订阅转换站**：
网上随便一搜就能找到几十个“免费在线 Clash 转 sing-box 网站”。千万记住：**机场订阅链接相当于你账号的明文密码**！把你的个人订阅链接填进别人搭的公开网页里，对方服务器后台日志能完整记录下你的原始链接和 Token。轻则有人白嫖盗刷你的流量，重则连带暴露你的邮箱和消费习惯，更离谱的是有些恶意转换站还会在输出的 JSON 里悄悄塞入自己的劫持规则或 DNS。宁可换用本地转换的客户端，也绝不要把主力付费机场链接交到陌生公开转换站手里。

---

## 三、花三分钟看懂现代 sing-box `config.json` 结构

就算你平时只用机场现成的远程订阅，也强烈建议花三分钟看一眼 sing-box 配置文件长什么样。一旦哪天更新后报 `unknown field` 或 `dns exchange failed`，你看懂这五个模块，五秒就能知道错在哪一行。

下面是一份符合 **sing-box 1.11 / 1.12+ 现代规范** 的极简结构示意（重点看注释里的关键变化）：

```json
{
  "log": {
    "level": "info",
    "timestamp": true
  },
  "dns": {
    "servers": [
      {
        "tag": "dns_direct",
        "address": "https://223.5.5.5/dns-query",
        "detour": "direct"
      },
      {
        "tag": "dns_proxy",
        "address": "https://1.1.1.1/dns-query",
        "detour": "proxy"
      }
    ],
    "rules": [
      {
        "rule_set": "geosite-cn",
        "server": "dns_direct"
      }
    ],
    "final": "dns_proxy",
    "strategy": "prefer_ipv4"
  },
  "inbounds": [
    {
      "type": "tun",
      "tag": "tun-in",
      "address": ["172.19.0.1/30"],
      "auto_route": true,
      "strict_route": true
    }
  ],
  "outbounds": [
    {
      "type": "selector",
      "tag": "proxy",
      "outbounds": ["auto", "HK-01", "JP-01"]
    },
    {
      "type": "urltest",
      "tag": "auto",
      "outbounds": ["HK-01", "JP-01"],
      "url": "https://www.gstatic.com/generate_204",
      "interval": "10m"
    },
    {
      "type": "direct",
      "tag": "direct"
    }
  ],
  "route": {
    "rules": [
      { "action": "sniff" },
      { "protocol": "dns", "action": "hijack-dns" },
      { "ip_is_private": true, "outbound": "direct" },
      { "rule_set": ["geosite-cn", "geoip-cn"], "outbound": "direct" }
    ],
    "rule_set": [
      {
        "tag": "geosite-cn",
        "type": "remote",
        "format": "binary",
        "url": "https://raw.githubusercontent.com/SagerNet/sing-geosite/rule-set/geosite-cn.srs",
        "download_detour": "proxy"
      }
    ],
    "final": "proxy",
    "auto_detect_interface": true
  }
}
```

盯住这三个直接决定生死的核心机制：
1. **`.srs` 二进制规则集（`rule_set`）**：老版本以前靠把几十 MB 的完整 `geosite.db` 和 `geoip.db` 塞进内存，iOS 上动不动就内存爆掉闪退。新版 sing-box 彻底砍掉了老数据库，改成按需拉取几十 KB 到几百 KB 的 `.srs` 二进制规则集，加载极快且省内存。
2. **`download_detour` 的“鸡生蛋”陷阱**：上面例子里 `geosite-cn.srs` 托管在 GitHub 上，如果把 `download_detour` 设为 `direct`（直连），国内宽带连不上 `raw.githubusercontent.com`，启动直接报规则集下载失败；如果设为 `proxy`（走代理下载），前提是代理节点本身能连上，或者机场把 `.srs` 文件镜像到了国内直连可访问的 CDN。这是新手排错最高频的卡点之一。
3. **新版路由动作（`action`）**：从 1.11 开始，流量嗅探（`sniff`）、DNS 劫持（`hijack-dns`）和拦截（`reject`）不再写成老式的 `outbound` 或 `inbound` 字段，而是统一收口到了 `route.rules` 里的 `action`。所以你在网上翻到两年前的教程配置，直接复制进新版 sing-box 一定会报语法废弃错误。

### 额外拆解：为什么 sing-box 的 DNS 配不好最容易“连上没网”？
很多新手照着网上抄了一份 JSON，节点测速全是绿的，但打开国内视频网站卡得像幻灯片，或者海外网页死活刷不出来，根源九成出在 `dns` 模块里的三个细节：
- **国内域名必须走国内 DNS（`dns_direct`）**：如果你把所有 DNS 请求一股脑全发给 `1.1.1.1` 或 `8.8.8.8`（经由海外代理出去），那么像淘宝、B 站、网易云音乐这类国内网站就会把你当成海外用户，给你分配绕到美国或新加坡的海外 CDN IP，看个国内视频延迟飙到 300ms 甚至直接提示版权受限。所以 `dns.rules` 里必须把 `geosite-cn` 指向 `dns_direct`（国内阿里/腾讯 DoH，且 `detour` 设为 `direct`）。
- **海外域名必须走代理 DNS（`dns_proxy`）**：反过来，如果你让海外域名走本地宽带 DNS 解析，国内宽带直接给你吐回一个被污染的假 IP，后面哪怕路由规则再正确，客户端拿着假 IP 也会连进黑洞。`dns_proxy` 的 `detour` 必须指向代理组（如 `proxy`），确保 DNS 查询本身是加密穿过隧道到海外去查的。
- **Fake-IP 模式与真 IP 解析的取舍**：在移动端和桌面端 TUN 模式下，开启 `fakeip`（默认给域名先秒回一个 `198.18.x.x` 虚拟地址，等数据包真正进入路由后再由远端节点解析真实 IP）可以大幅加快海外网页首屏打开速度，并彻底杜绝本地 DNS 泄露。但缺点是部分极少数老旧软件、游戏反作弊程序或局域网服务不认 `198.18.x.x` 这种虚拟地址，遇到这类软件时，在 `dns.rules` 里把对应域名排除在 Fake-IP 之外，改走真实解析即可。
- **IPv6 泄露防坑**：在 `dns` 里写上 `"strategy": "prefer_ipv4"`（或者如果你的机场节点根本不支持 IPv6 落地，直接写 `"ipv4_only"`），能避免本机拿到一个 IPv6 地址后绕过只配了 IPv4 的分流规则，导致流媒体或 AI 服务误判你的真实地区。

---

## 四、官方图形端（SFI / SFM / SFA）全流程实操

官方三兄弟——iOS/tvOS 的 **SFI**、macOS 的 **SFM**、Android 的 **SFA**——界面极其干净，逻辑几乎一模一样。下面按标准操作流走一遍，再补充各系统独有的细节。

### 1. 正版获取渠道（别下错山寨包）
- **iOS / iPadOS / tvOS（SFI）**：在 App Store 切换外区 Apple ID（同样严守“只登商店、不登系统 iCloud”红线），搜索 `sing-box VT`，认准开发者为 `nekohasekai` 的免费正版应用。
- **macOS（SFM）**：同样在外区 Mac App Store 免费下载 `sing-box VT`，或者在 GitHub 官方 Releases 页面下载独立版 `.pkg / .dmg`（注意：App Store 版走系统 Network Extension 沙盒，独立版功能更全但需要手动放行系统扩展权限）。
- **Android（SFA）**：优先从 GitHub 官方 Releases 页面下载对应架构的 `.apk`（主流手机选 `arm64-v8a`），或通过 Google Play / F-Droid 安装。

### 2. 添加远程配置文件（Remote Profile）
1. 打开客户端，切到 **Profiles（配置）** 标签页。
2. 点击右上角 **+** 号或 **New Profile（新建配置）**。
3. 逐项填写：
   - **Name**：起个好记的名字，比如 `MainAirport-SB`。
   - **Type**：选择 **Remote（远程）**。
   - **URL**：粘贴机场提供的 sing-box JSON 订阅链接（确保没有首尾空格、换行符或多余中文）。
   - **Auto Update**：建议开启，**Auto Update Interval** 设为 `720` 分钟（12 小时）或 `1440` 分钟（24 小时）。
4. 点击 **Create（创建）**。客户端会立刻去远端拉取 JSON 并做一次完整的语法校验。如果顺利通过，列表中就会出现这份配置并默认勾选；如果弹窗报红字，直接跳到本文第七章对照报错关键词排查。

### 3. 启动 TUN 接管与验证分流
1. 切回 **Dashboard（仪表盘）**，点击顶部的 **Enable（启动）** 开关。
2. 首次启动会弹出系统权限框：
   - iOS / Android 会请求创建 VPN 配置，点“允许”。
   - macOS（SFM）首次启用系统扩展时，可能会提示“系统扩展已被阻止”，需要打开 macOS **系统设置 -> 隐私与安全性**，滑到下面点击允许 `sing-box` 系统扩展并输入开机密码，然后再回到 SFM 重新点一次启动。
3. 切换到 **Groups（分组）** 标签页：你会看到配置里定义好的策略组（如 `proxy`、`auto`、`流媒体`、`AI`）。点右上角测速按钮（闪电或刷新图标），看到节点右侧出现毫秒数字，点选你需要的节点或自动测速组。
4. 切换到 **Logs（日志）** 标签页做最后验收：
   - 浏览器打开一个国内网站（如百度或淘宝），看日志里是不是出现 `outbound/direct: outbound connection to ...`。
   - 再打开一个海外网站（如 Google 或 GitHub），看日志里是不是出现 `outbound/vless`（或 `hysteria2`/`trojan`）以及对应节点的连接记录。
   - 两条都对得上，才算真正配置成功。

### 4. 三大平台的专属调优细节
- **Android（SFA）分应用代理与保活**：
  - 在安卓上用 SFA，最爽的功能是直接在配置或设置里配置 **Per-App Proxy（分应用代理）**——选“排除模式（Exclude）”，把微信、支付宝、手机银行、高德地图、外卖和网购 App 勾选排除掉，这些国产软件彻底不经过 TUN 虚拟网卡，直连速度拉满，也不会再触发银行风控。
  - 别忘了去安卓系统“电池优化”里把 SFA 设为**无限制 / 允许后台运行**，国产 ROM（小米、华为、OPPO、vivo）的后台杀手极其凶猛，不加白名单锁屏十分钟必断网。
- **iOS / tvOS（SFI）极简省电与跨端同步**：
  - SFI 支持通过 iCloud 在 iPhone、iPad、Apple TV 和 Mac 之间同步配置文件，你在 Mac 上调通的远程订阅，在 Apple TV 上打开 SFI 就能直接用，非常适合客厅看 4K 流媒体。
  - 记得去 App Store 设置里**关掉自动更新 App**（或者至少心里有数），因为 SFI 只要跟进 sing-box 大版本升级，偶尔会直接让机场还没来得及适配的旧 JSON 模板报废。
- **macOS（SFM）与开发工具共存**：
  - SFM 开启 TUN 之后，终端里的 `git`、`curl`、`brew`、`pip`、`npm` 会自动走分流，不用再手动 `export http_proxy`。
  - 但如果你在 Mac 上跑 Docker、OrbStack、Parallels 虚拟机，或者连公司内网 VPN，务必确认你的 JSON 配置里 `inbounds.tun` 配置了 `route_exclude_address`（排除 `192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12` 等私有网段），否则 TUN 可能会把本机虚拟机网桥流量吸进去导致容器断网。

---

## 五、Windows 与 Linux 实战部署：桌面端与无头服务器

官方没有给 Windows 出独立图形界面，很多 Windows 和 Linux 用户第一次接触 sing-box 不知道从哪下手，其实按下面两种姿势配起来非常顺手。

### 1. Windows 端最稳的两种玩法
- **玩法 A（推荐绝大多数人）：用 V2RayN 调用 sing-box 内核**
  - 如果你本来就装了 [V2RayN](/articles/v2rayn-tutorial/)，新版 V2RayN 已经深度集成了 sing-box 核心。你照常导入机场的通用订阅链接，在核心类型设置里把对应协议或全局默认核心切换为 `sing-box`，再勾选底部 **开启 TUN 模式**（需要以管理员身份运行 V2RayN，它会自动加载 `wintun.dll` 虚拟网卡）。这样既享受了 sing-box 对 Hysteria2 / TUIC / Reality 的优秀性能，又完全不用操心手动写 JSON。
- **玩法 B（原生 JSON 党与新手通吃）：用 Hiddify 或 GUI.for.SingBox**
  - **Hiddify** 界面非常直观，支持直接导入通用订阅、Clash YAML 订阅和 sing-box JSON，一键在“系统代理”和“VPN（TUN）”之间切换。用 Hiddify 有一个新手几乎必踩的坑：**首次打开在配置选项里一定要把“地区（Region）”选成 `China`（中国）**！默认选 `Other` 时软件不会加载国内直连规则，连上之后访问微信、百度全绕海外，慢得怀疑人生。另外 Hiddify 里如果导入了多家机场，记得在配置文件列表里看清当前勾选激活的是哪一家。
  - **GUI.for.SingBox** 更贴近原生配置逻辑，适合手里有现成 sing-box 订阅、想精细管理多套 `.srs` 规则集、自定义 DNS 和分流插件的进阶玩家。它在桌面端提供了完整的可视化配置编辑器，改完保存前会自动做结构检查，比纯手敲 JSON 稳得多。
- **Windows 开 TUN 必避的坑**：
  - 必须**右键“以管理员身份运行”**客户端，否则无权创建 Wintun 虚拟网卡，日志会直接报 `Access is denied`。
  - 开启 TUN 之前，顺手把软件里的“系统代理（System Proxy）”关掉，也别同时开着 Clash Verge 或雷神/UU 等游戏加速器，避免系统代理端口和双虚拟网卡互相抢路由。
  - Windows 防火墙首次弹窗询问是否允许 `sing-box.exe` 访问专用/公用网络时，**务必全部勾选允许**。很多人随手点了取消，结果本地端口被防火墙拦死，怎么测速都是超时。

### 2. Linux 桌面与无头服务器部署（命令行标准流程）
在 Ubuntu / Debian / Arch / Rocky Linux 桌面机或家用软路由、开发机上，直接跑官方 `sing-box` 二进制配 `systemd` 是资源占用最低的方案（常驻内存经常只有 20–40 MB）。

标准部署四步走：

1. **安装官方二进制并核对版本号**
   可以通过官方软件源（Debian/Ubuntu/Fedora/Arch 均有官方仓库）或直接从 GitHub Releases 下载对应架构的压缩包解压到 `/usr/local/bin/sing-box`。装完第一件事先看版本：
   ```bash
   sing-box version
   ```
   记住这个版本号（例如 `1.11.4` 或 `1.12.0`），确保你的 `config.json` 语法和它对齐。

2. **放入配置文件并执行强制语法预检**
   把机场导出的 sing-box JSON 放到 `/etc/sing-box/config.json`。**千万不要直接启动服务，先跑预检命令**：
   ```bash
   sing-box check -c /etc/sing-box/config.json
   ```
   如果命令行安静退出且返回码为 `0`，说明 JSON 结构、字段名和当前内核版本 100% 兼容；如果有任何废弃字段或拼写错误，它会把精确的错误原因打在屏幕上，比启动后翻日志快得多。

3. **托管给 systemd 开机自启与实时看日志**
   如果通过官方包管理器安装，通常已自带 `/usr/lib/systemd/system/sing-box.service`。直接启用并观察实时日志：
   ```bash
   sudo systemctl enable --now sing-box
   sudo journalctl -u sing-box -f
   ```

4. **远程 Linux 服务器防失联铁律（极重要！）**
   如果你是在一台只有 SSH 远程连接的云主机或内网 Linux 服务器上折腾 sing-box，**绝对不要直接把带 `auto_route: true` 的 TUN 配置一把 `systemctl start` 上去**！一旦路由表把 SSH 回包拐进了 TUN 网卡，你的终端瞬间卡死失联，只能去机房或控制台重启机器。
   - **安全姿势 1**：服务器环境优先只开 `mixed` 入站（比如监听 `127.0.0.1:7890`），需要拉代码或下镜像时给命令行配 `http_proxy` / `all_proxy`，完全不动系统路由表。
   - **安全姿势 2**：如果确实要在 Linux 上跑 TUN，先在配置里把管理网段写进 `route_exclude_address`，并用临时自杀定时器测试（例如 `sudo systemd-run --on-active=120s systemctl stop sing-box`），确认 SSH 不断流后再取消定时停止。

### 3. OpenWrt 软路由 / 旁路由部署 sing-box 的核心注意点
很多家庭用户喜欢在 NanoPi R2S/R4S、J4125 工控机或硬路由刷 OpenWrt 跑透明代理，这几年基于 sing-box 内核的插件（如 HomeProxy 等）普及很快。路由器环境比单机复杂，踩坑往往导致全家断网，动手前务必盯紧这四点：
1. **核对固件防火墙底座（nftables vs iptables）**：新版 OpenWrt（22.03 及以后）全面转向了 `fw4`（nftables），sing-box 透明代理的 TProxy/Redirect 规则依赖完整的 nftables 内核模块。老旧固件强装新版 sing-box 插件经常出现规则注入失败、流媒体走不通。
2. **理顺 53 端口与 `dnsmasq` 的关系**：路由器上原本由 `dnsmasq` 占着 53 端口给全家设备做 DHCP 和 DNS。不要让 sing-box 直接去抢 53 端口，标准做法是让 sing-box 监听一个高端口（例如 `5353` 或 `1053`），再由 `dnsmasq` 把上游 DNS 转发给 sing-box，或者由插件自动接管上游转发链。一旦两个进程抢同一个端口，全家所有设备连上 Wi-Fi 都会提示“已连接但无互联网”。
3. **规则集缓存路径别全放 `/tmp`**：OpenWrt 的 `/tmp` 在内存里，重启路由器就会清空。如果把 `.srs` 规则集缓存放在 `/tmp`，每次断电重启路由器都要重新去 GitHub 拉规则集，一旦拉取失败就会陷入启动死锁。闪存空间够用的软路由（x86 或带 eMMC/TF 卡的 ARM 设备），建议把规则集持久化存放在非易失分区中。
4. **先当旁路由测试，跑稳一周再切主路由**：新手在家里折腾软路由透明代理，切忌一上来就把光猫后面的主路由换掉。先把 OpenWrt 接在主路由 LAN 口下面当旁路由，只把你自己那台手机或电脑的网关手动指向旁路由 IP，实测刷微信、打游戏、看 4K、访问网银全都稳稳当当一周不掉链子，再考虑让全家设备切过去。

---

## 六、sing-box 版本升级避坑指南：为什么老配置突然报错？

用过 V2Ray 和 Clash 的老用户转到 sing-box 后，最不适应的一点就是：**sing-box 开发者清理历史包袱极其果断**。隔一两个大版本（比如 1.10 -> 1.11 -> 1.12），以前只是打个黄色 `deprecated` 警告的写法，升完级直接变成红色 `FATAL` 拒绝启动。

把这两年最常炸配置的三处破坏性变更记下来，遇到报错心里就有底了：

1. **彻底移除旧版 `geoip` / `geosite` 数据库字段**
   - **报错特征**：`legacy geoip/geosite is removed in sing-box 1.12.0`
   - **原因**：老模板还在 `route.rules` 里写 `"geosite": ["cn"]` 或 `"geoip": ["cn"]`。
   - **解法**：全部换成远程 `.srs` 规则集（`"rule_set": ["geosite-cn", "geoip-cn"]`），并在机场后台重新拉取适配新版内核的订阅模板。

2. **移除 `dns` / `block` 特殊出站，改用路由 `action`**
   - **报错特征**：`legacy special outbounds are deprecated / removed` 或 `inbound sniff fields are deprecated`
   - **原因**：老配置喜欢在 `outbounds` 里声明 `"type": "dns"` 和 `"type": "block"`，再在 `inbounds` 里写 `"sniff": true`。新版把这些全部统一搬到了 `route.rules` 的 `action` 字段（`"action": "sniff"`、`"action": "hijack-dns"`、`"action": "reject"`）。
   - **解法**：不要把旧版模板硬留着用，要么联系机场更新后端 sing-box 模板，要么在官方端升级前先观望一周，等机场跟进适配后再升级客户端。

3. **DNS 服务器配置格式收紧与 Fake-IP 调整**
   - **报错特征**：`dns: unknown server type` 或解析回环超时。
   - **原因**：新版对 DNS 服务器的协议声明和 `address_resolver`（解析 DoH 域名本身所用的纯 IP DNS）校验更严格。如果机场模板把 DoH 域名写成 `https://dns.alidns.com/dns-query` 却没配 `address_resolver` 解析 `dns.alidns.com`，在部分环境下就会直接卡死。直接改成纯 IP 形式的 DoH（如 `https://223.5.5.5/dns-query`）最省心，连域名解析前置步骤都省了。

### 从 Clash / V2RayN 平滑迁移到 sing-box 的概念映射表
如果你以前一直用 [Clash Verge](/articles/clash-verge-tutorial/) 或 [V2RayN](/articles/v2rayn-tutorial/)，刚切到 sing-box 看配置文件会觉得字段名全变了。其实底层逻辑完全相通，记住下面这张对照表，看报错日志和改配置就能立刻上手：

| Clash / Mihomo YAML 概念 | sing-box JSON 对应模块 | 实操迁移注意点 |
| :--- | :--- | :--- |
| `proxies`（节点列表） | `outbounds` 中的协议节点对象 | sing-box 把节点、策略组、直连、DNS 全放在同一个 `outbounds` 数组里，靠 `tag` 互相引用 |
| `proxy-groups`（策略组） | `outbounds` 中 `type: selector / urltest` 对象 | `url-test` 在 sing-box 里不带横杠，叫 `urltest`，`interval` 写字符串如 `"10m"` |
| `rule-providers`（外部规则集） | `route.rule_set`（`.srs` 二进制文件） | 不再加载大体积明文 `.yaml` 或 `.db`，统一用编译好的 `.srs`，内存省一大半 |
| `rules`（自上而下分流规则） | `route.rules` | 规则同样是从上往下匹配，命中第一条即生效，最后靠 `route.final` 兜底 |
| `mixed-port` + `tun` | `inbounds` 数组里的 `mixed` / `tun` 对象 | 可以同时留一个 `mixed` 本地端口给特定命令行用，再开一个 `tun` 接管全机流量 |
| `fake-ip-filter` | `dns.rules` 中不指向 `fakeip` 的规则 | 想让某个域名不走虚假 IP，在 `dns.rules` 里把它排在 `fakeip` 规则之前并指向真实 DNS 即可 |

---

## 七、现代协议在 sing-box 里的真实表现与选线细节

很多人换 sing-box 就是冲着它对新协议的原生支持去的。但实际跑起来，经常有人问：“为什么同一个机场的 Hysteria2 节点别人跑满 500M，我才跑 20M？”或者“VLESS Reality 和 TUIC 到底日常该挂哪一个？”

把这几种协议在 sing-box 里的真实脾气摸透，日常切节点就不再瞎蒙：

1. **Hysteria2（高丢包救星，但特别挑带宽参数与本地 UDP 环境）**
   - Hysteria2 基于 UDP 拥塞控制，在晚高峰丢包率 10%–20% 的普通直连线路上表现极强，经常能把一条原本连网页都刷不开的慢节点拉回 4K 秒开。
   - **排错隐藏细节**：点开 sing-box 配置里的 Hysteria2 节点对象，留意 `up_mbps` 和 `down_mbps` 两个参数。如果机场模板把 `down_mbps` 写死成了 `50`，就算你家是千兆宽带，节点速度也会被死死卡在 50Mbps 左右；反过来如果写得远超你家实际宽带上限（比如百兆宽带硬填 1000），反而会引发剧烈发包重传和卡顿。
   - 遇到校园网、酒店 Wi-Fi 或部分地区宽带对 UDP 严厉限速时，别死磕 Hysteria2，立刻切 TCP 类协议。

2. **VLESS + Reality（目前综合最稳的穿透主力）**
   - 走标准 TCP 443 端口，伪装成正常海外大站 TLS 握手，没有 UDP 限速困扰，且不需要自备域名证书，在公司内网、校园网和三大运营商晚高峰里的存活率最高。
   - sing-box 原生实现了完整的 Reality 与 Vision 流控，日常办公、写代码、跑 AI 接口、长时间挂 SSH 终端，优先把主分组挂在 VLESS Reality 或专线 Trojan 节点上，断流概率最低。

3. **TUIC v5（移动端切网体验极佳）**
   - 同样基于 QUIC/UDP，优势是 0-RTT 快速重连和优秀的连接复用能力。在手机端频繁锁屏亮屏、刷短视频、刷推文图片流时响应非常跟手。但它和 Hysteria2 一样怕运营商 UDP 封锁，如果发现在某个 Wi-Fi 下图片加载一半卡死，切回 TCP 节点即可。

4. **多协议混搭的务实策略**
   - 不要迷信某一种协议能打遍天下。最稳的用法是：手里主力订阅里同时备好 **TCP 类（VLESS Reality / Trojan / SS 专线）** 和 **UDP 类（Hysteria2 / TUIC）** 两组节点。平时在办公室、学校或需要长连接稳定（打游戏语音、远程桌面、SSH）时用 TCP 专线；回到家晚高峰如果普通直连发抖，切到 Hysteria2 顶上去。

---

## 八、真实工单式排错树：8 类高频故障一网打尽

遇到 sing-box 跑不起来，先别盲目重装，打开 **Logs（日志）** 抓出那一行报错红字，对照下面六个真实工单案例逐一排查。

### 案例 1：导入订阅直接报 `invalid json` 或 `unexpected character '<'`
- **工单现场**：用户在 iPhone 上装好官方 SFI，把机场后台的订阅链接粘进去点 Create，直接弹出 `invalid character '<' looking for beginning of value`（或者 `invalid character 'd'`）。
- **根因拆解**：
  - 报错里出现 `'<'`，说明服务器返回的是 `<html>...</html>` 网页代码——可能是你复制成了机场登录网址，也可能是订阅域名触发了 Cloudflare 五秒盾拦截或返回了 403/404 报错页。
  - 报错里出现随机字母或 `'p'`（`proxies:` 的首字母），说明你复制的是 Base64 通用订阅或 Clash YAML 订阅，而官方 SFI 只认 `{` 开头的标准 JSON。
- **处理动作**：把链接贴进浏览器地址栏看一眼原始返回内容。如果返回 HTML 报错页，按 [机场订阅失效排查](/articles/airport-subscription-failed-troubleshooting/) 换网络或找最新订阅域名；如果返回的是 Base64 或 YAML，去机场后台换 **sing-box 专属链接**，或者改用 Hiddify / Karing / V2RayN。

### 案例 2：首次启动卡死在 `failed to download rule-set`
- **工单现场**：配置导入成功了，但一点 Enable 就红字报错 `initialize rule-set[geosite-cn]: Get "https://raw.githubusercontent.com/...": dial tcp: i/o timeout`。
- **根因拆解**：典型的“鸡生蛋”死锁。配置文件引用了托管在 GitHub 上的 `.srs` 规则集，且 `download_detour` 写成了 `direct`（直连），但用户所在宽带直连 GitHub 根本打不开，结果规则集下不来、整个服务启动失败。
- **处理动作**：
  1. 检查机场模板是否提供国内 CDN 镜像版的 sing-box 订阅（很多国内机场会把 `.srs` 托管在自有 CDN 或加速镜像上）。
  2. 如果是自建模板，把 `rule_set` 里的 `download_detour` 改成指向可用代理组（如 `"download_detour": "proxy"`），或者干脆把 GitHub 链接换成可直连的镜像源。
  3. 临时切手机 5G 热点拉通第一次启动——只要 `.srs` 规则集成功下载并缓存进本地数据库，后续重启就能直接命中本地缓存，不再依赖每次启动重下。

### 案例 3：TUN 显示已连接、节点测速全绿，但浏览器打不开任何网页
- **工单现场**：Windows 端用 GUI.for.SingBox 或 Mac 端用 SFM，分组里节点测速全是 60ms 绿色，但一开 Chrome 访问任何网页都转圈报 `ERR_CONNECTION_TIMED_OUT` 或 `DNS_PROBE_FINISHED_NXDOMAIN`。
- **排查动作**：
  1. 立刻看 Logs，发现满屏刷着 `dns: exchange failed: context deadline exceeded`——代理链路通了，但 DNS 请求发不出去或者回不来。
  2. 检查是否同时开着浏览器里的“安全 DNS（DoH）”、安卓的“私人 DNS”，或者电脑之前装过其他代理软件残留了失效的“系统代理 127.0.0.1:7890”。
  3. 核对系统时间是否准确（误差超过 90 秒会让 TLS/VMess 全部握手失败）。
- **处理动作**：彻底关闭浏览器自定义安全 DNS，关闭系统代理残留（TUN 模式不需要开系统代理），同步操作系统时间。如果是更复杂的本地宽带与端口干扰，直接按 [机场连接失败排查](/articles/airport-connection-failed-troubleshooting/) 的 6 步流程逐层排除。

### 案例 4：开了 TUN 后，公司内网 OA、本地开发服务或 Docker 容器全断了
- **工单现场**：程序员在 Mac/Windows 上切到 sing-box TUN 模式后，外网飞快，但访问公司内网 `10.20.x.x`、家里路由器 `192.168.1.1` 或者本地 Docker 容器通信全挂了。
- **根因拆解**：TUN 默认接管了本机所有三层路由流量，如果配置里漏写了 `ip_is_private: true -> direct`，或者没有在 `inbounds.tun` 中把私有网段加进 `route_exclude_address`，原本应该走物理网卡或 Docker 虚拟网桥的包全被吸进了 TUN 虚拟网卡。
- **处理动作**：
  - 在 `route.rules` 最靠前的位置确认存在 `{"ip_is_private": true, "outbound": "direct"}`。
  - 在 `inbounds` 的 `tun` 对象中显式加上 `route_exclude_address`，把公司内网段、家庭局域网段和 Docker 网段（如 `172.17.0.0/16`）直接排除在 TUN 接管之外。

### 案例 5：Hysteria2 / TUIC 节点在家里 Wi-Fi 跑满千兆，到公司或学校就彻底失联
- **工单现场**：用户在宿舍/公司连 Wi-Fi，sing-box 里的 Hysteria2 节点全部超时无流量，但一换手机 5G 热点立刻秒连。
- **根因拆解**：Hysteria2 和 TUIC 底层走的是 **UDP / QUIC**。国内不少校园网、企业防火墙、甚至部分地区宽带在晚高峰会对非标准 UDP 端口做严格限速（QoS）甚至直接丢包封锁。
- **处理动作**：不需要折腾 sing-box 内核设置，直接去 **Groups** 里把出口切回基于 **TCP + TLS** 的 **VLESS Reality**、**Trojan** 或 **Shadowsocks** 443 端口节点，通常一秒恢复畅通。

### 案例 6：手改 JSON 后启动直接报错 `outbound not found` 或 `invalid json`
- **工单现场**：用户想自己加一条直连规则，顺手用记事本改了配置，保存后客户端直接起不来。
- **根因拆解**：JSON 语法比 YAML 严格得多，多了一个末尾逗号（trailing comma）、少了一对花括号、用了中文双引号 `“`，或者在 `route.rules` 里写了个 `"outbound": "DIRECT"`（大写），但 `outbounds` 里定义的标签叫 `"tag": "direct"`（小写，sing-box 严格区分大小写）。
- **处理动作**：
  - 改完任何本地 JSON 配置，先用 VS Code 或命令行 `sing-box check -c config.json` 跑一遍校验，别凭肉眼硬找逗号。
  - 确认 `route.rules` 和 `dns.servers` 里引用的每一个 `outbound` / `detour` / `server` 名字，都能在对应数组里找到大小写完全一致的 `tag`。

### 案例 7：节点明明选了美国/日本，打开 ChatGPT 或 Netflix 却提示地区不可用
- **工单现场**：用户在 SFI / SFM 里把 `proxy` 分组切到了美国节点，打开 Google 搜索显示地区也是美国，但打开 ChatGPT 网页版或 Netflix 依然报地区受限或 `Something went wrong`。
- **排查动作**：
  1. 打开 Logs 刷新一次目标页面，先看这个域名到底命中了哪条出站——很多机场模板里专门拆了一个 `AI` 或 `Streaming` 独立分组，而用户只改了主 `proxy` 分组，忘了改那个独立分组（它还停在默认香港节点上）。
  2. 如果确认命中的就是美国节点，再看日志里请求目标端口是不是 `UDP 443`（QUIC/HTTP3）或者走了 IPv6 出口。部分流媒体和 AI 平台在 IPv6 出口上极易触发风控，或者因为节点的 UDP 转发不稳定导致握手中断。
  3. 用浏览器访问 IP 纯净度检测页看一眼当前落地 IP：如果显示是高风险机房广播 IP，说明这条节点本身已经被目标平台拉黑，不是客户端配置的问题。
- **处理动作**：
  - 在 Groups 里核对并修改专门的 `AI` / `流媒体` 分组出口。
  - 在配置中将 DNS 解析策略设为 `ipv4_only`（或在对应规则里禁掉目标域名的 UDP 443 QUIC 流量迫使其走 TCP），换机场标注解锁的原生/干净落地节点，彻底杀掉 App 后台重开即可。

### 案例 8：安卓 SFA 锁屏十分钟就断流，或者出门从 Wi-Fi 切到 5G 后彻底卡死没网
- **工单现场**：安卓手机用户反馈在家连 Wi-Fi 用 SFA 非常稳，但只要锁屏放口袋里十分钟，或者走出家门手机自动从 Wi-Fi 切到 5G 流量，状态栏钥匙图标还在，网页却完全打不开了，必须手动点停止再启动才能恢复。
- **根因拆解**：
  - 锁屏断流九成是国产安卓系统的后台省电机制在作祟（把 SFA 进程冻结或限制了后台网络权限）。
  - 切网卡死通常是因为系统底层网络接口切换时，老的 UDP/TCP 长连接池没有及时重置，或者配置里漏了 `auto_detect_interface: true`。
- **处理动作**：
  1. 在安卓系统设置里找到 SFA，依次开启：**允许后台高耗电 / 电池优化设为无限制**、**允许自启动**，并在最近任务界面给 SFA 加上小锁。
  2. 不要盲目开启安卓系统 VPN 设置里的“阻断未经 VPN 的连接（Block connections without VPN）”——在地铁、电梯等频繁切网的环境里，这个选项极容易和本地网络重连逻辑死锁，导致切完网后连直连流量都被彻底掐死。
  3. 确认 JSON 配置文件的 `route` 模块中包含 `"auto_detect_interface": true`，让内核在 Wi-Fi 与蜂窝网卡切换时自动感知新出口接口。

---

## 九、日常稳用 sing-box 的 3 条实在建议

1. **给客户端更新“留个缓冲期”**：别把 SFI/SFM/SFA 设成后台静默自动大版本更新。当前版本跑得稳、延迟低、不掉线，就先稳着用；等看到机场公告已经适配新内核语法，再动手升客户端，能少踩 80% 的配置报错坑。
2. **手机端别贪大求全，善用轻量 `.srs` 规则集**：sing-box 在 iPhone 和安卓上最大的杀手锏就是省电省内存。别为了“极致拦截”往配置里塞十几个几十兆的巨型广告规则集，保留核心的 `geosite-cn`、`geoip-cn` 和你真用得上的流媒体/AI 规则集，手机续航和后台存活率会好很多。
3. **保留一套不同内核的应急备用方案**：不管 sing-box 多好用，主力工作机和手机上最好顺手留一份备用入口（比如同时在 [客户端中心](/clients/) 备一个轻量工具，或者本地存一份可用的静态配置）。万一遇到上游规则集镜像挂掉或模板升级翻车，切换备用方案先干活，有空再慢慢排错。

如果你想继续研究不同平台的代理工具或排查订阅/连接异常，可以继续查阅 [使用教程专区](/guides/) 和 [故障排查中心](/troubleshooting/)。
