---
title: "Clash Verge Rev 使用教程：安装下载、订阅导入、TUN 服务模式与覆写分流实战"
seoTitle: "Clash Verge使用教程｜Rev版订阅导入、TUN服务模式与规则分流详解｜梯子快选"
description: "手把手教你配置当前桌面端主力代理工具 Clash Verge Rev：覆盖 Windows/macOS/Linux 安装排雷、机场订阅导入与自动更新、节点测速与策略组、系统代理与 Service Mode TUN 切换、YAML/JS 本地覆写实战及高频断网排错。"
category: "guides"
primaryKeyword: "Clash Verge使用教程"
secondaryKeywords:
  - "Clash Verge机场"
  - "Clash Verge订阅"
  - "Clash订阅导入"
  - "Clash Verge Rev"
  - "Clash Verge TUN模式"
publishedAt: "2026-12-15"
updatedAt: "2026-12-15"
readingMinutes: 30
featured: false
pillar: false
schemaType: "HowTo"
summaryAnswer: "Clash Verge Rev 是当前接替 Clash for Windows 的主流跨平台桌面客户端，内置 mihomo 内核，完整支持 VLESS Reality、Hysteria2 等现代协议。上手只需五步：从官方仓库下载对应架构安装包、导入机场 Clash 订阅并设自动更新、切到规则模式测速选点、开启系统代理验证分流，以及按需安装服务模式启用 TUN 与本地覆写。"
howToSteps:
  - name: "下载并安装官方 Clash Verge Rev 客户端"
    text: "前往 Clash Verge Rev 的 GitHub Releases 页面，根据操作系统与处理器架构（Windows x64/arm64、macOS aarch64/x64 或 Linux deb/rpm）下载最新稳定版并完成安装。"
  - name: "导入机场 Clash 托管订阅并配置自动更新"
    text: "在机场用户中心复制 Clash 专属订阅链接，打开客户端左侧“订阅（Profiles）”栏粘贴链接点击导入，随后右键配置打开编辑信息，将自动更新间隔设为 720 或 1440 分钟。"
  - name: "切换规则模式并测试节点可用性"
    text: "进入左侧“代理（Proxies）”页面，确认顶部模式为“规则（Rule）”，点击策略组右侧的延迟测试图标，筛选出延迟稳定且符合地区解锁需求的节点。"
  - name: "启用系统代理验证基础连通性"
    text: "前往左侧“设置（Settings）”页面打开“系统代理”开关，随后打开浏览器访问海外测试页面与国内常见站点，并在“连接”面板验证国内外分流是否正常工作。"
  - name: "安装服务模式（Service Mode）并按需开启 TUN"
    text: "若需要让终端命令行、桌面游戏、Docker 或 UWP 应用走代理，先在设置中点击安装“服务模式”并授予管理员权限，安装成功后即可随时稳定开关“虚拟网卡模式（TUN）”。"
faq:
  - q: "Clash Verge 和 Clash Verge Rev 是同一个软件吗？该下载哪个？"
    a: "原版 Clash Verge 仓库早已归档停止维护，目前由社区持续迭代的活跃分支是 Clash Verge Rev。新手务必从官方 GitHub 仓库下载 Clash Verge Rev 最新发行版，才能获得最新的 mihomo 内核、安全修复和操作系统兼容支持。"
  - q: "在 Clash Verge Rev 里导入订阅提示“invalid url”或拉取超时怎么办？"
    a: "先核对粘贴的链接前后是否误带了空格或中文说明文字，并确认链接是 Clash 格式而非单节点链接。若确认链接无误仍拉取超时，可能是本地宽带屏蔽了机场默认订阅域名，可联系机场获取备用订阅地址，或在导入选项中尝试更换请求 User-Agent 或通过临时代理拉取。"
  - q: "为什么打开 TUN 模式开关后会自动弹回关闭状态？"
    a: "这是因为没有安装服务模式（Service Mode）或缺乏管理员权限，客户端无法在操作系统中创建虚拟网卡。进入“设置 > 系统设置 > 服务模式”点击安装并确认授权，图标变绿后再开启 TUN 即可。"
  - q: "开启 Clash Verge Rev 后，如何自定义某一个网站强制直连或强制走指定节点？"
    a: "不要直接修改下载下来的原始订阅文件，因为下次订阅更新会被覆盖。正确做法是在“订阅”页右键目标配置，选择“编辑规则”“编辑扩展覆写配置（Merge）”或“编辑扩展脚本（Script）”，在 `prepend-rules` 中追加规则，更新订阅后自定义规则依然永久保留。"
references:
  - label: "Clash Verge Rev 官方 GitHub 仓库与发行版"
    url: "https://github.com/clash-verge-rev/clash-verge-rev"
  - label: "mihomo 内核配置语法与规则集文档"
    url: "https://wiki.metacubex.one/"
  - label: "梯子快选客户端中心与故障排查专栏"
relatedSlugs:
  - "clash-airport-guide"
  - "clash-meta-tutorial"
  - "clash-for-windows-legacy-guide"
  - "windows-airport-clients-guide"
  - "mac-airport-clients-guide"
  - "airport-subscription-import-tutorial"
---

自从原版 Clash 内核和曾经一统桌面的 Clash for Windows 归档停更以后，**Clash Verge Rev** 几乎以压倒性的装机量接过了桌面端的大旗。它用 Rust 和 Tauri 写出来，比当年动辄吞掉几百兆内存的 Electron 老壳子轻快得多，原生自带中文界面，底层紧跟开源社区的 **mihomo（Clash Meta）** 内核，不管是 Windows、macOS 还是 Linux，装上去操作逻辑几乎一模一样。

不过，我在帮身边的朋友、同事和读者远程排查问题时发现，大家上手 Clash Verge Rev 时栽跟头的地方出奇地一致：有人在搜索引擎误下了停更多年的原版 Clash Verge 甚至带后门的李鬼包；有人点开 TUN 模式开关啪一下自动弹回；有人直接去改机场下载下来的原始 YAML 文件，第二天订阅一自动更新，辛辛苦苦写的公司内网直连规则全被清空；还有人在任务管理器里直接强杀进程，结果关掉软件后整个浏览器连百度都打不开了。

这篇教程不绕弯子，完全按老手手把手带路的节奏，从怎么认准官方安装包、五步跑通订阅与分流、怎么优雅地安装服务模式开 TUN，一路讲到全局 YAML 覆写、JavaScript 省电脚本、终端/WSL2/ZeroOmega 办公协同，以及八个最高频的急救排错方案，让你照着做一遍就能把 Clash Verge Rev 调教得极其顺手。

## 一、动手前先理清两件事：认准 Rev 版与三种核心开关

在点下载链接之前，先花两分钟把最容易把新手绕晕的两个基础概念捋顺，后面操作就完全不会手忙脚乱。

### 1. 千万别下错：认准 Clash Verge Rev 官方仓库
原版 `zzzgydi/clash-verge` 早在 2023 年底就已经归档停更了，里面的内核版本极其老旧，压根不认识如今主流机场标配的 [VLESS Reality](/articles/vless-protocol-guide/)、Hysteria2 和 TUIC v5 协议。现在社区真正持续维护的继任者叫 **Clash Verge Rev**，官方开源地址是 `github.com/clash-verge-rev/clash-verge-rev`。

**安全红线一定要记牢**：千万不要在百度或其他搜索引擎里去点那些标题写着“Clash Verge 中文官网高速下载”的第三方下载站！这些李鬼站常年拿过期安装包二次打包甚至捆绑木马，轻则弹广告，重则偷你的剪贴板和机场订阅链接。只认官方 GitHub Releases 页面下载。

### 2. 系统代理、TUN 模式和服务模式到底什么关系？
打开 Clash Verge Rev 的“设置”页面，最醒目的就是这三个开关。新手最容易把它们混为一谈，其实分工极其清楚：

| 对比维度 | 系统代理（System Proxy） | 虚拟网卡模式（TUN Mode） | 服务模式（Service Mode） |
| :--- | :--- | :--- | :--- |
| **本质与作用** | 修改操作系统的 HTTP/SOCKS 代理开关 | 在底层创建虚拟网卡，接管整机 TCP/UDP/ICMP 流量 | 本身不是代理模式，而是给 TUN 提供系统提权的后台守护服务 |
| **生效范围** | 仅对遵循系统代理的浏览器（Chrome/Edge/Safari）及常见软件生效 | 全机几乎所有软件通吃，含终端、Git、Docker、UWP、桌面游戏 | 负责让主程序以普通用户权限也能免密创建和销毁虚拟网卡 |
| **系统权限要求** | 普通用户权限随时秒开秒关 | 需要较高系统权限 | 仅首次安装时输一次密码/点一次 UAC，之后永久免密 |
| **干扰与兼容性** | 开销极低，几乎不干扰网银、内网客户端和国服游戏 | 不能和 UU/雷神加速器或公司 SSL VPN 同时开启 | 后台极轻量守护进程，几乎不占 CPU 和内存 |
| **推荐用法** | 日常浏览网页、看油管、轻度办公首选 | 写代码跑命令行、拉 Docker 镜像、用桌面 AI 客户端时开启 | 只要打算在桌面端用 TUN 模式，就必须先装它 |

如果你还没彻底决定桌面端到底选 Clash Verge Rev、v2rayN、FlClash 还是 Stash，可以先去对比看看 [Windows 机场客户端指南](/articles/windows-airport-clients-guide/)、[Mac 机场客户端指南](/articles/mac-airport-clients-guide/) 或 [Linux 机场客户端指南](/articles/linux-airport-clients-guide/)。

## 二、手把手五步跑通 Clash Verge Rev（全平台实操）

### 步骤 1：按系统和芯片架构下载并安装（三平台排雷）
进入 Clash Verge Rev 官方 GitHub Releases 页面，展开最新稳定版的 `Assets` 列表，按你的电脑选对应的安装包：

- **Windows 用户**：
  - 99% 的 Intel / AMD 台式机和笔记本选带 **`x64-setup.exe`** 的安装版；如果你用的是微软 Surface Pro X 或骁龙 ARM 处理器笔记本，务必选 **`arm64-setup.exe`**，装错架构后面 TUN 驱动会直接罢工。
  - **白屏排雷**：Clash Verge Rev 界面依赖微软的 Edge WebView2 运行时。正版 Windows 11 默认自带，极少数精简版/LTSC 版 Windows 10 如果安装完打开是一片白屏，去微软官网补装一个 WebView2 Runtime 立刻解决。
  - **杀软误报排雷**：内置的 `mihomo.exe` 是 Go 语言编译的，偶尔会被 Windows Defender 或国产安全软件抽风隔离导致弹窗找不到核心。确认是从官方仓库下载后，把 Clash Verge 安装目录加入 Defender 排除项最省心。
- **macOS 用户**：
  - 点左上角苹果图标 >“关于本机”核对芯片：Apple M1/M2/M3/M4 芯片务必选 **`aarch64.dmg`**（原生运行极省电，别下 `x64` 靠 Rosetta 转译）；老款 Intel Mac 选 **`x64.dmg`**。
  - **Gatekeeper 放行**：拖进“应用程序”后首次双击，macOS 几乎必弹“已损坏，无法打开”或“无法验证开发者”。别慌，这是未交苹果公证费的开源软件常规拦截。打开“终端”，敲下面这行命令输入开机密码回车（密码不回显，输完直接回车）即可放行：
    ```bash
    sudo xattr -r -d com.apple.quarantine "/Applications/Clash Verge.app"
    ```
- **Linux 用户**：
  - Debian / Ubuntu 系直接下载 `.deb` 包用 `sudo apt install ./文件名.deb` 安装；Fedora / RHEL 系选 `.rpm`；Arch Linux 直接从 AUR 安装。如果部分 Wayland 桌面环境出现界面渲染闪烁，启动时加环境变量 `WEBKIT_DISABLE_DMABUF_RENDERER=1` 通常立刻丝滑。

### 步骤 2：导入机场 Clash 托管订阅并设好自动更新
装好软件打开，先在左侧最底下点“设置（Settings）”，顺手把界面语言切成简体中文（如果默认还没切过来）。接着导入你的机场订阅：

1. 登录你购买的机场用户中心，在首页找到 **“复制 Clash 订阅”** 按钮（很多面板也支持“一键导入 Clash Verge”，点一下允许浏览器唤起客户端就行）。
2. 回到 Clash Verge Rev，点左侧导航栏的 **“订阅（Profiles）”**。
3. 在顶部输入框粘贴你复制好的订阅链接，点右侧的 **“导入（Import）”**。正常几秒钟内下方就会多出一张写着机场名称和流量剩余进度的配置卡片。
4. **单击一下这张配置卡片**，看到边框高亮变色才算真正激活生效。
5. **右键点击这张卡片 -> 选择“编辑信息（Edit Info）”**：
   - 把 **更新间隔（Update Interval）** 设为 `720`（12 小时）或 `1440`（24 小时），这样机场半夜维护更换中转入口 IP 时，你的电脑会自动无感同步，不用每次手忙脚乱重新复制链接。
   - 下面有一个 **“使用代理更新（Use System Proxy / Proxy）”** 的开关：如果你的宽带偶尔会屏蔽机场的默认订阅域名，勾上它就能在已有代理连通的情况下顺畅拉取更新。
   - **老手进阶项：User-Agent 与证书开关**：极少数老机场的面板后端只认特定的请求头，如果你发现同一条链接在手机上能拉出几十个节点，在 Clash Verge Rev 里却拉出一堆空节点或老协议，可以在“编辑信息”里把请求头（User-Agent）手动指定为 `clash.meta` 或 `clash-verge` 再点一次刷新；另外，普通正规机场都有合法 HTTPS 证书，不要随便勾选忽略证书校验，只有在明确排查自建内网订阅服务时才临时使用。
   - **顺手看懂卡片上的流量进度条**：导入成功后，规范的机场会在卡片下方回传已用流量、总流量配额和套餐到期日。平时偶尔瞄一眼卡片进度条，就能第一时间发现有没有什么下载软件在后台偷偷把你的月套餐刷爆。

如果你刚入门还没选好支持 Clash 托管订阅的机场，可以去本站 [机场对比中心](/compare/) 横向核对一下当前收录的六家主流品牌——按最新综合排序依次是 **光年梯**（优惠码 `GNT80`）、**极连云**（优惠码 `JLY888`）、**边缘节点**（优惠码 `xk808`）、**快狸**（优惠码 `kl888`）、**速界**（优惠码 `sujie888`）和 **可信云**（优惠码 `kxy80`）。挑的时候重点看对方是不是原生支持 mihomo 现代协议、策略组有没有把 AI 和流媒体独立拆出来，先买月付小套餐测一周最稳妥。

这里必须插一句安全铁律：**千万别把你的机场订阅链接粘进网上随便搜来的免费“在线订阅转换”网页！** 订阅链接就等于你的账号密码，交出去既可能被对方后台截留白嫖流量，还有被暗插恶意规则劫持域名的风险。想改分流规则，直接看后面第三节的本地覆写，数据永远不出你自己的电脑。

如果导入订阅时一直提示报错或超时，可以直接对照 [机场订阅导入教程](/articles/airport-subscription-import-tutorial/) 和 [机场订阅失效排查](/articles/airport-subscription-failed-troubleshooting/) 逐项定位。

### 步骤 3：锁死规则模式（Rule）、测速与科学选点
点左侧导航栏的 **“代理（Proxies）”**，先看页面顶部的三个模式标签：
- **规则（Rule）**：**日常 99% 的时间请死死锁在这个模式**。国内网站、微信、网银自动直连不绕路，海外站点和 AI 工具自动按机场策略组走代理。
- **全局（Global）**：所有国内外流量全走你选定的那一条节点。只用来临时排查“某个海外小众网站打不开，到底是不是被规则误判成了直连”。平时千万别开着全局，否则刷个 B 站、下个国内大文件全在狂烧机场流量，网速还变慢。
- **直连（Direct）**：全部流量绕过节点直接本地上网，相当于临时暂停科学上网但保留客户端运行。

确认停在 `Rule` 模式后，展开你的主策略组（一般叫“节点选择”“Proxy”或机场自定义名字），点右上角的**小闪电（测速图标）**批量测一遍延迟：
- 显示绿色或黄色数字代表握手通畅，显示 `Timeout` 说明这条节点当前不可用或维护中。
- **老手避坑提醒**：延迟数字（HTTP 204）只代表敲门握手快，不代表实际看 4K 视频或拉代码的带宽高。更重要的是，选节点时一定要瞄一眼节点名称里的**倍率标签**（比如 `0.5x`、`1x`、`2x`、`3x`），平时刷视频、下大文件尽量选 `1x` 常规节点，别一不小心选了高倍率专线把流量烧干。
- **AI 与流媒体单独锁点**：如果机场拆出了独立的“AI 服务 / OpenAI / Claude”或“Netflix / 流媒体”策略组，手动把它们锁死在支持解锁的**美国、日本或新加坡原生节点**上（关于出口 IP 区别可看 [原生 IP 与住宅 IP 区别](/articles/native-ip-vs-residential-ip/)），别挂在“自动选择”里任由它切到香港节点导致 ChatGPT 或 Claude 弹窗报地区不可用。
- **善用代理页顶部的四个隐藏小图标**：很多用户用了半年都没注意每个策略组展开后右上角那一排小按钮。从左到右分别是**定位当前选中节点**（节点多达几十个时一键滚到当前节点）、**按延迟排序 / 默认排序**（测完速点一下把最低延迟节点排到最前面）、**关键词过滤搜索**（直接输入 `日本`、`美国` 或 `0.5x` 秒筛出目标节点）以及**隐藏超时不可用节点**。把这几个小按钮用顺手，找节点效率能快好几倍。
- **顺便认清四种策略组的脾气**：除了最常见的手选组（`select`）和自动测速组（`url-test`），机场配置里还常出现故障转移组（`fallback`，平时死锁第一条主力专线，断了才顺延切第二条，最适合连 SSH 和开跨国视频会议）以及负载均衡组（`load-balance`）。记住一条避坑经验：**千万不要把日常网页浏览、网银、PayPal 或 AI 账号挂在负载均衡组上**，因为轮询分发会让你的出口 IP 几秒钟在几个国家之间横跳，极易直接触发网站风控锁号。

### 步骤 4：开启系统代理、调好托盘习惯并验证分流
点左侧 **“设置（Settings）”**，做完这四项小配置：
1. 在“系统设置”里打开 **“系统代理（System Proxy）”** 开关。
2. 往下滑到“Clash Verge 设置”，按自己习惯打开 **“开机自启”** 和 **“静默启动”**（开机直接缩进右下角托盘或 Mac 顶部菜单栏，不弹大窗口打扰工作）。还可以顺手设一组“快捷键”，平时敲键盘就能一键开关系统代理或切换规则/直连模式。
3. 核对“系统代理绕过（System Proxy Bypass）”里默认保留了 `localhost`、`127.0.0.1`、`192.168.*`、`10.*` 等局域网地址；如果你在公司上班，可以把公司内网后缀（如 `*.company.local`）顺手补进去。
4. 打开浏览器测试：访问国内站点（如百度、B 站）应该秒开且走本地直连，访问 Google、GitHub 或 YouTube 流畅加载。此时切回 Clash Verge Rev 左侧的 **“连接（Connections）”** 页面，在搜索框里输一下你刚访问的域名，能清清楚楚看到国内域名走的是 `DIRECT`，海外域名走的是你选的节点，这就说明分流已经彻底跑通了！
5. **顺手关掉浏览器内置的“安全 DNS（DoH）”与苹果专用代理**：如果你测试时发现国内网站变慢、或者明明选了美国节点却打不开某些地区限定站点，先别怀疑节点坏了。打开 Chrome / Edge 的“设置 > 隐私和安全 > 安全”，把浏览器自带的“使用安全 DNS”关掉，把域名解析权统一交回给 Clash Verge Rev；用 macOS Safari 的朋友，顺手去“系统设置 > Apple ID > iCloud > 专用代理”把 iCloud 专用代理也关掉。这两个系统/浏览器内置开关会绕开代理客户端的域名嗅探和 Fake-IP 映射，是新手最常撞上的隐形分流杀手。另外，如果在晚高峰看 YouTube 发现测速很快但进度条死活卡住，很可能是当地宽带对 UDP/QUIC 限速了，可以在浏览器实验项里临时关掉 QUIC，或者在覆写里屏蔽 443 端口的 UDP 流量让浏览器回退到更稳的 TCP 通道。

### 步骤 5：安装服务模式（Service Mode）并按需开启 TUN
如果你发现浏览器已经畅通无阻，但终端里的 `git clone`、`npm`、`brew`、`curl`，或者微软商店（UWP 应用）、Steam、Discord、桌面版 ChatGPT/Claude App 依然连不上，那就该请出 **TUN 虚拟网卡模式** 了。

**千万不要在 Windows 上右键主程序“以管理员身份运行”来强开 TUN**（那样会导致开机自启被 UAC 拦截、窗口无法拖拽文件且权限过大）。正确安装步骤只需 30 秒：
1. 在“设置 > 系统设置”里找到 **“服务模式（Service Mode）”**，点击右侧的盾牌或管理图标。
2. 点击 **“安装（Install）”**，Windows 会弹出一次 UAC 管理员确认框，macOS 会让你输一次开机密码，点允许授权。
3. 稍等两三秒，服务模式旁边的状态图标变成**绿色（Active）**，代表后台提权守护服务已就位。
4. 此时直接拨开上面的 **“虚拟网卡模式（TUN Mode）”** 开关，全机底层流量立刻无感接管！

**两个实操小细节**：
- 开启 TUN 模式后，建议把上面的 **“系统代理”开关关掉**。因为 TUN 已经把浏览器流量一并接管了，只留一个入口链路更干净，排查问题也不绕弯子。
- 如果你是 Windows 用户，平时不想开 TUN，但又想让微软商店、Xbox 这类 UWP 应用吃上系统代理，只要在 Clash Verge Rev 设置里找到 **“UWP 工具（UWP Loopback Exemption）”**，点开后勾选对应应用（或点 Exempt All）保存，就能解除微软沙箱对 `127.0.0.1` 的封锁。

## 三、核心进阶：本地覆写（Merge / Script）实战，更新订阅绝不丢配置

很多新手在用了一周之后，都会产生个性化需求：比如“公司 OA 域名老是被误送去外网怎么强制直连？”“迅雷和 qBittorrent 下载把机场流量烧光了怎么屏蔽？”“笔记本挂着 Clash 后台掉电太快怎么调？”

记住 Clash Verge Rev 的头号铁律：**绝对不要去直接编辑机场下载下来的原始配置文件！** 因为只要明天机场订阅一自动更新，原始文件就会被整份覆盖，你的所有心血瞬间清零。

Clash Verge Rev 提供了三层渐进式的本地覆写机制，更新订阅一百次，你的个人定制都纹丝不动：

### 1. 纯新手零代码玩法：右键“编辑规则（Edit Rules）”
如果你只是想加两三条网站直连或走指定节点，连 YAML 缩进都懒得看，直接进“订阅（Profiles）”页，右键你的机场配置卡片 -> 选择 **“编辑规则”**。在弹窗里用鼠标下拉选择规则类型（最常用 `DOMAIN-SUFFIX` 域名后缀，比如填 `company-oa.com`）、策略选 `DIRECT`（直连）或某个代理组、点“前置添加（Prepend）”再保存，立刻热重载生效，零门槛。

### 2. 老手标配：全局扩展覆写配置（Global Extend Config / Merge）
如果你想一次搞定 **DNS 防泄漏、解决 Windows“无 Internet 小地球”、保住 Mac AirDrop 和酒店认证弹窗、把下载工具进程直连、再把内网网段安全放行**，而且希望不管以后切换哪家机场都自动生效，在“订阅”页右键 **“全局扩展覆写配置（Global Extend Config）”**，把下面这份精简打磨过的 YAML 粘进去保存：

```yaml
# 1. 优化 DNS 与 Fake-IP，兼顾国内外速度与内网/系统探针兼容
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
    - "captive.apple.com"
    - "time.*.com"
    - "time.*.apple.com"
    - "ntp.*.com"
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
    - "localhost.ptlogin2.qq.com"
    - "+.stun.*.*"
    - "+.stun.*.*.*"

# 2. TUN 网卡防断流参数
tun:
  enable: true
  stack: mixed
  auto-route: true
  auto-detect-interface: true
  dns-hijack:
    - any:53

# 3. 置顶个人高频规则（优先级高于机场原始规则）
prepend-rules:
  # 局域网与私有内网段直连（务必加 no-resolve 防止触发多余 DNS 解析和泄漏）
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,172.16.0.0/12,DIRECT,no-resolve
  # 常见大流量下载器与网盘进程强制直连（Windows 带 .exe，macOS 不带 .exe）
  - PROCESS-NAME,qbittorrent.exe,DIRECT
  - PROCESS-NAME,Thunder.exe,DIRECT
  - PROCESS-NAME,baidunetdisk.exe,DIRECT
  - PROCESS-NAME,Transmission,DIRECT
  - PROCESS-NAME,qbittorrent,DIRECT
  # 系统更新 CDN 直连，避免十几个 GB 系统补丁烧光机场流量
  - DOMAIN-SUFFIX,windowsupdate.com,DIRECT
  - DOMAIN-SUFFIX,updates-http.cdn-apple.com,DIRECT
  - DOMAIN-SUFFIX,swcdn.apple.com,DIRECT
```

这段覆写里有三个最值钱的细节值得你记牢：
- **`IP-CIDR` 结尾的 `no-resolve`**：千万不能省！如果不加它，mihomo 每遇到一条域名流量，都要先发一次真实 DNS 查询去算它的 IP 在不在内网段里，既拖慢速度又可能把海外域名泄露给国内 DNS。加上 `no-resolve`，规则只匹配纯 IP 连接，干净利落。
- **`fake-ip-filter` 里的系统探针**：`msftconnecttest.com` 和 `msftncsi.com` 治好了 Windows 任务栏动不动变“无 Internet 小地球”的毛病；`*.local` 和 `captive.apple.com` 保住了 Mac 的 AirDrop、局域网 NAS 和酒店/校园网认证弹窗。
- **`ipv6: false`**：很多国内家庭和校园双栈宽带对海外 IPv6 支持极差，关闭 DNS 的 IPv6 解析往往能直接治好某些网页每次都要卡顿五六秒才突然打开的怪病。

如果想进一步了解 mihomo 底层还有哪些高级字段（比如域名嗅探 `sniffer`、自定义 `rule-providers` 规则集），可以顺手收藏 [Clash Meta 配置教程](/articles/clash-meta-tutorial/)。

### 3. 极客必抄：用全局扩展脚本（JavaScript）给笔记本省电并自动整理 AI 分组
有些机场托管配置里把自动测速组（`url-test`）的间隔设成了极度激进的 60 秒，导致笔记本后台每分钟都在狂发几十次测速握手、电池肉眼可见掉电；或者机场没有单独拆出 `AI专用` 策略组。在“订阅”页右键 **“全局扩展脚本（Global Extend Script）”**，粘进下面这段 JS，不管你以后导入哪家机场订阅，都会自动完成省电优化和 AI 分组整理：

```javascript
function main(config) {
  // 1. 统一把所有自动测速与故障转移组间隔拉长至 600 秒，容差 80ms，省电且防 SSH 断线
  if (Array.isArray(config["proxy-groups"])) {
    config["proxy-groups"].forEach((group) => {
      if (group.type === "url-test" || group.type === "fallback") {
        group.interval = 600;
        group.tolerance = 80;
      }
    });
  }

  // 2. 自动筛选美国/日本/新加坡且不含高倍率标识的节点，生成独立的 AI 专用手选组
  const proxies = config.proxies || [];
  const aiNodes = proxies
    .map((p) => p.name)
    .filter((name) => /(美国|日本|新加坡|US|JP|SG)/i.test(name) && !/(3x|5x|倍率)/i.test(name));

  if (aiNodes.length > 0 && Array.isArray(config["proxy-groups"])) {
    const hasAiGroup = config["proxy-groups"].some((g) => g.name === "AI专用");
    if (!hasAiGroup) {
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

保存后在“订阅”页点一下激活或刷新，切回“代理”页就能看到顶部多出了一个清爽的 `AI专用` 组，点进去锁死一条你最稳的美国或日本节点就行。

### 4. 内核版本切换：老老实实留在 Mihomo 稳定版
在“设置 > Clash 设置 > Clash 内核”里，Clash Verge Rev 提供了 `Mihomo`（稳定版）和 `Mihomo Alpha`（预览测试版）两个选项。**日常使用请牢牢停留在 Mihomo 正式稳定版**，不要为了追版本号盲目切到 Alpha 测试版，除非你明确需要尝鲜某个刚合入测试分支的新协议特性，否则预览版偶发的语法微调或内存波动只会平白给你添堵。

### 5. 学会用好“连接”“规则”“日志”三大排错神器
很多新手装完 Clash Verge Rev，一辈子只点左侧栏的“订阅”“代理”“设置”三个页面，其实下面藏着的 **连接（Connections）**、**规则（Rules）** 和 **日志（Logs）** 才是让你从入门进阶到老手的核心武器：
- **连接（Connections）面板**：页面里实时滚动着你电脑当前正在建立的每一条网络连接。遇到某个海外网站打不开、或者某个国内软件突然变慢，别急着瞎猜，直接在顶部搜索框输入域名或进程名。你能一眼看到这条请求到底命中了哪一条规则（比如 `DOMAIN-SUFFIX` 还是兜底的 `MATCH`）、最终走了 `DIRECT` 还是哪条具体节点，以及实时上下行网速。更实用的是右上角的 **“关闭所有连接（Close All）”** 按钮——每次你切换了新地区节点、改完了分流规则，或者笔记本来回切 Wi-Fi 后网页假死，顺手点一下它把旧的长连接全部掐断重建，新策略瞬间生效。
- **规则（Rules）面板**：这里按自上而下的匹配顺序展示当前内核实际加载的所有规则。写完 `prepend-rules` 本地覆写后，来这里看一眼最顶部几行，就能百分百确认自己的个人规则已经排在机场规则之前；也可以用顶部搜索框查某个域名，确认机场自带规则里到底把它分给了哪个策略组。
- **日志（Logs）面板**：平时默认停在 `info` 级别即可。当你改完 YAML 覆写或 JS 脚本发现配置重载失败，或者某个节点死活握手不上时，点进日志页把级别切到 `warning` 或 `error`，红色的报错行会清清楚楚告诉你哪一行缩进错了一个空格、哪个策略组名字拼错了，或者底层到底是 `DNS resolve failed` 还是 `i/o timeout`，完全不用盲人摸象。

### 6. 进阶拓展：用原生 `proxy-providers` 本地合并两家机场
如果你手里同时买了一家主力专线机场和一家备用大流量机场，不想每次都在卡片之间手动点来点去，又不想冒险把订阅交给网上的公开转换器，可以在 Clash Verge Rev 的“订阅”页点右上角“新建（New）”建一个纯本地（Local）配置文件，利用 mihomo 原生的 `proxy-providers` 字段把两家订阅直接拉进同一个策略面板：

```yaml
proxy-providers:
  main-airport:
    type: http
    url: "这里填主力机场Clash订阅链接"
    interval: 86400
    path: ./providers/main.yaml
    health-check:
      enable: true
      interval: 600
      url: https://www.gstatic.com/generate_204
  backup-airport:
    type: http
    url: "这里填备用机场Clash订阅链接"
    interval: 86400
    path: ./providers/backup.yaml
    health-check:
      enable: true
      interval: 600
      url: https://www.gstatic.com/generate_204
```

写好之后，在下面的 `proxy-groups` 里通过 `use: [main-airport, backup-airport]` 引用，甚至还能加上正则过滤（`filter`），把 A 机场的低延迟香港专线和 B 机场的美国原生落地节点自由混编进同一个策略组。全程由你本机客户端直接向各家机场拉取更新，不经过任何第三方服务器中转，既把隐私捏在自己手里，又能把多机场的线路优势叠加在一起。

如果你平时做跨境电商、海外金融或者对出口 IP 纯净度要求极高，还可以进一步了解 mihomo 的 **链式代理（`dialer-proxy`）** 玩法：在本地覆写里添加一台自己独享的干净住宅 IP 或 VPS 落地节点，并把它的 `dialer-proxy` 指给机场的高速中转组，这样既吃到了机场中转的抗晚高峰和低丢包，又拿到了完全独享不被万人骑的出口 IP。

## 四、高手工作流：多机场热切换、局域网共享与开发终端协同

把基础配置跑稳后，这四个进阶玩法能把 Clash Verge Rev 的桌面效率彻底榨干。

### 1. 多机场热切换：主备订阅一秒切
很多重度办公或开发者手里会同时备着两家不同定位的机场（比如主力日常跑低延迟专线，备用机场专攻大流量下载或冷门地区落地）。你完全可以在“订阅”页同时导入多条链接，每家机场各自一张独立卡片。平时点一下另一张卡片就能秒级热切换，而且刚才写好的“全局扩展覆写”和“全局扩展脚本”会自动对所有机场卡片通用，根本不用每家都重复配一遍。

### 2. 办公室零冲突神装：后台混合端口 + 浏览器 ZeroOmega 插件
如果你在公司上班，电脑必须常年连着公司内网 SSL VPN（如深信服 EasyConnect、Cisco AnyConnect）或者需要跑大量内网 OA 和本地微服务，最怕开了系统代理或 TUN 把公司内网搞崩。

这时候祭出老程序员用了十年的防翻车方案：
- Clash Verge Rev 照常启动并选中机场配置，但**把“系统代理”和“TUN 模式”两个开关统统关掉**，只让它在后台安静监听本地混合端口（默认 `127.0.0.1:7897`，可在“设置 > Clash 设置 > 端口设置”查看或修改）；
- 在 Chrome / Edge 里装上开源扩展 **ZeroOmega**（原 SwitchyOmega 的现代 Manifest V3 继任者），新建一个情景模式指向 `127.0.0.1:7897`，再配好自动切换规则；
- 最终效果：只有浏览器里需要出境的标签页才走 Clash，你电脑上的微信、钉钉、公司内网客户端、企业 VPN、国服游戏加速器和本地调试端口完全不受半点影响，稳到离谱。

### 3. 终端命令行、Git SSH、Docker 与 WSL2 协同
不开 TUN 时，怎么让终端里的开发工具随时走 Clash Verge Rev 的 `7897` 端口？
- **Windows PowerShell**：在 `$PROFILE` 里加快捷函数 `proxy_on` / `proxy_off`，把 `$env:HTTP_PROXY`、`$env:HTTPS_PROXY` 设为 `http://127.0.0.1:7897`，并且务必加上 `$env:NO_PROXY="localhost,127.0.0.1,::1,10.0.0.0/8,192.168.0.0/16"`，防止本地联调接口报 502。
- **macOS / Linux Zsh**：在 `~/.zshrc` 里导出大小写 `http_proxy`、`https_proxy`、`all_proxy` 及 `NO_PROXY`，需要跑 `brew`、`pip`、`npm`、`go get` 时敲一句 `proxy_on` 立刻满速。
- **Git SSH 443 穿透**：在 `~/.ssh/config` 里把 `github.com` 指向 `ssh.github.com` 的 `443` 端口，并用 `ProxyCommand`（Mac/Linux 用 `nc -X 5 -x 127.0.0.1:7897 %h %p`，Windows 用 Git 自带的 `connect.exe -S 127.0.0.1:7897 %h %p`）挂上本地 SOCKS5 代理，从此 `git push` 再也不卡死。
- **Windows 11 WSL2**：在 `C:\Users\你的用户名\.wslconfig` 里写上 `networkingMode=mirrored` 和 `autoProxy=true`，执行 `wsl --shutdown` 重启后，WSL2 子系统直接和宿主机共享代理与 TUN 路由。
- **Docker Desktop / OrbStack**：如果没开 TUN，去 Docker Desktop 的 `Settings > Resources > Proxies` 填入 `http://127.0.0.1:7897` 即可流畅拉取海外镜像。

### 4. 局域网共享代理给客厅 Switch、PS5 与测试手机
家里没配软路由，但想让任天堂 Switch、PS5、Apple TV 或者手边的开发测试机临时蹭一下电脑的高速分流线路？打开 Clash Verge Rev 的“设置 > Clash 设置”，勾上 **“允许局域网连接（Allow LAN）”**，在电脑防火墙放行客户端传入连接。接着查一下本机局域网 IP（比如 `192.168.1.88`），在另一台设备的 Wi-Fi 手动代理里填上这个 IP 和混合端口 `7897` 即可共享。**安全提醒**：带笔记本去咖啡馆、酒店、机场连公共 Wi-Fi 时，务必把“允许局域网连接”关掉，别让同网段陌生人扫到端口盗刷你的机场流量。

### 5. 游戏加速器、企业 VPN 与笔记本休眠唤醒的避坑法则
桌面端长期挂着 Clash Verge Rev，最容易跟其他网络工具撞车的就是下面三个场景，提前记好规矩能少踩九成坑：
- **玩国服游戏或开 UU / 雷神 / 奇游加速器**：这些游戏加速器同样会在底层装虚拟网卡改路由表，**绝对不能和 Clash Verge Rev 的 TUN 模式同时开启**。开加速器之前先顺手把 TUN 关掉；如果只是副屏浏览器查攻略，留一个纯“系统代理”一般相安无事，碰到霸道的全局进程加速模式干脆先退出代理客户端最稳妥。
- **连公司内网 SSL VPN（EasyConnect / AnyConnect / WireGuard）**：同样关掉 TUN 模式，改用上面讲的“后台监听 `7897` 端口 + 浏览器 ZeroOmega 插件”，或者把公司内网域名后缀和内网 IP 段置顶写进 `DIRECT` 与 `fake-ip-filter`，确保公司内网和外网查资料互不干扰。
- **笔记本合盖休眠、切 Wi-Fi 后的假死**：带着笔记本从公司合盖回家，连上家里 Wi-Fi 后看到图标还是绿的但网页一直转圈，是因为底层物理网卡网关变了、旧连接没释放。先确认全局覆写里已经开了 `auto-detect-interface: true`，遇到偶发假死时点一下托盘菜单的“关闭所有连接”，或者把系统代理/TUN 关一下再打开，三秒恢复满血。

### 6. 内置 WebDAV 备份与自定义监听端口
很多用户不知道，新版 Clash Verge Rev 在“设置 > 备份设置”里已经贴心地内置了 **本地一键备份与 WebDAV 云同步**（比如搭配坚果云或自建私有 NAS 的 WebDAV 服务）。家里台式机、公司笔记本和 MacBook 三台电脑之间，再也不用每次拿 U 盘来回拷覆写规则和 JS 脚本了。不过这里还是要提醒一句安全意识：**如果你打算把配置同步到第三方云盘 WebDAV，务必确认账号开启了独立应用密码，且不要把包含个人机场订阅链接的备份文件放到任何公开共享目录里**。此外，如果本机有其他开发工具占用了默认的 `7897` 混合端口，随时可以在“设置 > Clash 设置 > 端口设置”里把它改成一个冷门端口（例如 `17897`），再同步更新终端环境变量即可，彻底告别端口冲突。

## 五、八大高频故障排错清单与换机备份习惯

日常使用 Clash Verge Rev 遇到突然断网或报错，千万别急着卸载重装，对照下面这八条真实踩坑记录，九成问题三分钟就能自己修好：

1. **导入订阅提示 `invalid url` 或拉取超时**：先检查粘贴的链接前后是不是误带了空格、换行或中文备注；其次确认复制的是 Clash 订阅而非单节点链接；如果链接无误但依然超时，往往是当前宽带屏蔽了机场默认订阅域名，去机场后台换备用订阅链接，或者先连手机热点拉下来，之后在卡片编辑信息里勾上“使用代理更新”。
2. **TUN 模式开关点一下就自动弹回关闭**：九成是没安装“服务模式（Service Mode）”，或者刚升级完 macOS 大版本导致后台辅助权限被系统重置。去“设置 > 系统设置 > 服务模式”里点安装（如果已安装就先点卸载再重装一次），看到图标变绿后重启客户端再开 TUN 即可。Windows 用户还要顺手查一下 Windows Defender 保护历史记录，看看是不是把核心文件误隔离了。
3. **所有节点延迟测试全红（Timeout），换哪个都连不上**：按顺序查三件事——第一，核对电脑系统时间是不是和标准时间一致（差超过 90 秒会导致 TLS/VMess 握手全灭）；第二，点一下订阅卡片右侧的刷新图标，排除机场临时换入口的可能；第三，确认电脑没有同时开着 UU/雷神游戏加速器、公司 SSL VPN，或者另一款旧版代理软件在抢占端口。详细排错链路可参考 [机场连接失败排查](/articles/airport-connection-failed-troubleshooting/)。
4. **关掉 Clash Verge Rev 后，浏览器彻底打不开任何网页**：这是系统代理残留！通常发生在任务管理器强杀进程或电脑异常断电之后。以后退出软件务必从托盘图标右键点“退出”。已经中招也别慌：Windows 去“设置 > 网络和 Internet > 代理”把手动代理开关关掉；macOS 去“系统设置 > 网络 > 当前网卡详细信息 > 代理”把 HTTP/HTTPS/SOCKS 代理全部关掉，一秒恢复上网。
5. **Windows 任务栏变“无 Internet 小地球”，或 Mac AirDrop / 酒店认证页失效**：典型的 Fake-IP 拦截了系统连通性探测域名。把上面第三节全局覆写里的 `fake-ip-filter` 整段加上，立刻药到病除。
6. **明明选了美国/日本节点，ChatGPT 或 Netflix 依然提示地区不可用**：先点左侧“连接（Connections）”面板搜一下目标域名，确认它到底命中了哪个策略组和节点（别是被前面规则漏去了香港节点或直连）；再关掉 Chrome/Edge 设置里的“使用安全 DNS（DoH）”以及 macOS 的“iCloud 专用代理”；最后点击客户端里的 **“关闭所有连接”** 清掉旧的长连接，刷新无痕标签页即可生效。
7. **Windows / Linux 打开窗口一片白屏或界面闪烁**：Windows 精简版系统请补装微软 Edge WebView2 Runtime；部分显卡驱动冲突导致界面闪烁时，可在客户端设置里尝试调整或排查硬件加速选项。
8. **升级新版 Clash Verge Rev 后，原来的全局覆写或脚本报错无法加载**：mihomo 新版本偶尔会淘汰极少数古早废弃字段。直接点左侧的 **“日志（Logs）”** 页面，报错信息会精确指出哪一行 YAML 字段名不合法，或者把全局覆写临时切回空白验证一下，改掉对应键名即可恢复。
9. **明明在规则模式，国内网站却变慢，或者发现机场流量掉得飞快**：打开左侧“连接”页，点一下表头的“下载流量”按从大到小排序，几秒钟就能揪出究竟是哪个进程或域名在偷偷吞带宽。常见真凶要么是迅雷、qBittorrent、百度网盘这类下载器没加进 `PROCESS-NAME` 置顶直连，要么是 Windows Update 或 macOS 系统更新走了代理；如果是国内普通网站变慢，检查一下全局覆写里的 `nameserver` 是不是误填了海外 DNS（比如 `8.8.8.8`），导致国内网站被解析到了绕路海外的 CDN 节点，改回阿里或腾讯的国内 DoH 立刻恢复本地满速。
10. **想看更直观的流量统计与规则命中图表，怎么接外部 Web UI？**：Clash Verge Rev 自带的界面已经足够清爽，但如果你习惯老版 Clash 时代的大屏数据面板，可以在“设置 > Clash 设置 > 外部控制（External Controller）”里查看默认的监听地址（通常是 `127.0.0.1:9097`）和密钥，然后用浏览器打开开源面板 `metacubexd` 或 `yacd`，填入地址和密钥就能看到更细粒度的节点流量排行、实时规则命中率和吞吐曲线。平时不用时建议保持外部控制只监听 `127.0.0.1` 本机地址，别暴露到公网或公共局域网里。

### 老版 Clash for Windows / ClashX 迁移四步收尾
如果你是从旧版软件切过来的，按这四步收尾能避免 99% 的端口打架和代理残留：第一，先打开旧软件，把里面的“开机自启”“系统代理”和“TUN/增强模式”全部关掉，再从托盘右键正常退出；第二，按上面的步骤装好官方新版 Clash Verge Rev，直接去机场后台重新复制一遍 Clash 订阅导入（不要把几年前的老 YAML 缓存文件直接拷进来，免得吃不到新协议）；第三，把你常用的公司内网直连和下载器屏蔽写进全局覆写，实测网页、终端、休眠唤醒都没问题；第四，确认一切顺滑后，再把旧版软件彻底卸载清理干净。

**最后送一个极省心的换机与重装备份习惯**：平时想备份自己的心血配置，点进 Clash Verge Rev 左侧“设置 > 杂项设置 > 打开配置目录”，把里面的全局覆写文件（`Merge`）和全局脚本（`Script`）拷到你的加密 U 盘或私有笔记里就行（**千万不要把包含个人机场订阅链接和 Token 的配置文件上传到公开 GitHub 仓库或公开网盘**）。以后换新电脑或重装系统，装好新版客户端、粘进机场订阅、贴回那两份小文件，两分钟就能把顺手的工作环境百分百原地复活。

### 装完收工前的三分钟体检清单
全部配完之后，别急着关窗口，顺手过一遍下面这五项检查，基本就能保证接下来大半年稳稳当当不闹脾气：第一，确认操作系统时间已经开启自动同步，误差在几秒以内；第二，确认 Clash Verge Rev 顶部停在 `Rule` 规则模式，并且国内常用网站在“连接”面板里显示走的是 `DIRECT`；第三，如果开了 TUN 模式，就把系统代理开关拨回关闭，避免双入口叠罗汉，同时确认电脑里没有残留旧版 Clash for Windows、ClashX 或 v2rayN 的开机自启项在后台偷偷抢端口；第四，检查 AI 和流媒体策略组已经锁死在支持解锁的美国、日本或新加坡常规倍率节点上，没有误选高倍率专线；第五，确认设置里已经勾好“开机自启”和“静默启动”，并且平时养成从托盘图标右键点“退出”的好习惯，绝不去任务管理器里硬杀进程。把这五条习惯养成，以后不管系统怎么升级、机场怎么维护，你的桌面代理环境都能安安静静在后台一直在线。

## 六、Clash Verge Rev 的客观优缺点与迁移建议

用下来客观评价，Clash Verge Rev 能稳坐桌面端头把交椅，靠的是三条硬实力：一是 Rust/Tauri 架构轻巧省内存，Windows、macOS、Linux 三端体验高度统一；二是“可视化编辑规则 + YAML Merge + JS Script”三层本地覆写体系极强，新手老手各取所需；三是内置的服务模式（Service Mode）把桌面端开 TUN 的权限老大难问题治得服服帖帖。

它也并非十全十美：比如在极少数精简版 Windows 或冷门 Linux 桌面上偶尔会撞上 WebView 渲染兼容问题；没有官方移动端 App（手机端需要搭配 [Android 机场客户端指南](/articles/android-airport-clients-guide/) 里的 FlClash / Clash Meta 或 [iOS 机场客户端指南](/articles/ios-airport-clients-guide/) 里的 Stash / Shadowrocket）；另外社区迭代节奏快，跨大版本升级前顺手备份一下自己的本地覆写脚本总是更稳妥。

如果你电脑里现在还躺着几年前停更的旧版 Clash for Windows 或 ClashX，强烈建议立刻按 [Clash for Windows 历史版本与兼容指南](/articles/clash-for-windows-legacy-guide/) 关掉旧版自启、清空残留系统代理，彻底迁到 Clash Verge Rev。花二十分钟按这篇教程把服务模式、全局覆写、节点策略组和终端代理一次性配顺，接下来一两年你几乎再也不用为桌面端科学上网和分流折腾操心，省下来的时间和精力全都能安心花在真正重要的工作与学习上。
