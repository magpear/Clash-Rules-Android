# 小米平板 · 澎湃 OS 4 专用分流

面向中国大陆版小米平板的澎湃 OS 4，基于 [Android v1.0.3](https://github.com/magpear/Clash-Rules-Android/tree/v1.0.3)，适用于 FlClash Android 0.9.4 与含 `FlyintPro` 策略组的订阅。规则模式下可手动调整 `FlyintPro`、台湾组 `Android-AI-TW` 和日本组 `Android-JP`。

| 匹配范围 | 出口 |
| --- | --- |
| ChatGPT、Gemini、Grok 的独立应用及服务域名，NotebookLM 域名 | 台湾节点 |
| [Google 搜索、登录、Play 和常用服务域名](rules/hyperos4-google-tw.yaml) | Android-AI-TW |
| Niconico、Qoo10 日本版、LINE 的应用及服务域名 | 日本节点 |
| SCP 中文站页面、附件及 `scp-cn.wiki` 镜像和子域，未匹配 AI 应用的 `app-measurement.com` | FlyintPro 当前选择 |
| Instagram、Threads、X、Facebook、Messenger、WhatsApp、Telegram | FlyintPro 当前选择 |
| [小米账号、云服务、系统更新、应用商店、推送与联网检测的指定域名](rules/hyperos4-xiaomi-pad-direct.yaml) | DIRECT |
| QQ 自有域名及普通国内服务 | FlyintPro 原订阅的直连规则 |
| 其他连接 | 依次检查原订阅规则，最后进入 FlyintPro |

先匹配 AI 和日系应用的包名及专用域名，再匹配普通社交服务。普通 X 流量走 FlyintPro，访问 Grok 专用域名走台湾。X 应用内嵌功能使用的通用 X 连接随 X 应用分流。Google 常用服务按目标域名匹配，在现有 Android 专用规则之后、订阅规则之前执行，DNS 也经 `Android-AI-TW` 查询。区域组默认选中本地区的 `-Auto`，也可直接点击一个具体节点固定出口。手选遇到故障时可换节点，或选回 `-Auto` 恢复自动回退。节点范围根据订阅名称标签判断，每组仅接受明确支持 UDP 的合格节点。没有候选时拒绝，候选全故障时连接可能失败。社交规则使用 FlyintPro 的手动选择，选择 DIRECT 时也会直连。专用域名进入 Mihomo DNS 后按相同策略经 DoH 查询。

小米服务按域名匹配，在 Android 专用规则之后、原订阅规则之前执行。能否匹配取决于该连接是否进入 FlClash VPN，以及 Mihomo 是否获得目标域名。小米及其他国内域名沿用订阅的解析策略。Mihomo DNS 启用时，脚本为 TUN 增加 UDP 和 TCP 53 端口的 DNS 接管，让进入 VPN 的普通 DNS 查询可以按域名选解析器。客户端设置、Android 私人 DNS 和应用内加密 DNS 会影响实际接管范围。

## 导入与回退

在当前订阅的「扩展 → 脚本 → 前往配置脚本 → ＋ → 通过 URL 导入」粘贴地址，可将它命名为「澎湃 OS 4 小米平板」，返回订阅选中该脚本并应用。

```text
https://raw.githubusercontent.com/magpear/Clash-Rules-Android/hyperos4-xiaomi-pad/override.js
```

保留旧脚本以便回退。需要回退时，在同一个订阅选回旧脚本再应用。原版八个规则集继续从 `v1.0.3` 更新，小米直连和 Google 台湾规则从本分支更新。每小时检查一次，首次离线可使用脚本内置快照。

日本组的 `Android-JP-Auto` 使用 Niconico 视频首页进行健康检查，期望 HTTP 200，并在空闲时继续检查。这个检查衡量首页 HTTPS 连通性。手机 App 的推荐列表和登录状态仍可通过实机刷新验证。

## 规则分析

详见 [FlyintPro 原订阅与手机覆写的合并逻辑](FlyintPro-分析.md)。

## 平板上核对

在脚本管理页更新已导入的脚本，然后重新应用。如果请求列表仍有 `DIRECT` 的普通 `:53` 请求，核对该查询的域名、客户端的 DNS 接管及 Android 私人 DNS 设置。用无痕窗口拒绝 Google 网站的位置权限，搜索后查看页面底部的位置来源，再比对「连接」里的 `www.google.com` 与 `clients3.google.com` 是否命中 `android-v1-hyperos4-google-tw`、最终节点是否为台湾。若页面采用设备位置，检查系统给浏览器及 Google 应用的定位权限。节点名称只参与筛选，IP 地区仍以 Google 判定为准。 [Google 搜索的位置来源](https://support.google.com/websearch/answer/179386?co=GENIE.Platform%3DAndroid) · [Mihomo TUN DNS 接管](https://wiki.metacubex.one/en/config/inbound/tun/)

在 FlClash 开启规则模式和 VPN，然后打开小米云服务、检查系统更新或刷新应用商店。在「连接」中查看相应记录是否命中 `android-v1-hyperos4-xiaomi-pad-direct`，策略是否为 `DIRECT`。再打开 X，查看是否继续跟随 `FlyintPro` 当前选中的节点。

[小米澎湃 OS 4](https://os.mi.com/) · [小米账号与云服务](https://privacy.mi.com/XiaomiCloud-Global/en_US) · [小米应用商店](https://app.mi.com/) · [小米推送文档](https://dev.mi.com/xiaomihyperos/documentation/detail?pId=1529)
