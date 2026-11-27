# Clash-Rules-Android v1.0.3

适用于 FlClash Android 0.9.4 与 FlyintPro 订阅。规则模式下可手动调整 `FlyintPro`、台湾组 `Android-AI-TW` 和日本组 `Android-JP`。

| 匹配范围 | 出口 |
| --- | --- |
| ChatGPT、Gemini、Grok 的独立应用及服务域名，NotebookLM 域名 | 台湾节点 |
| Niconico、Qoo10 日本版、LINE 的应用及服务域名 | 日本节点 |
| SCP 中文站页面、附件及 `scp-cn.wiki` 镜像和子域，未匹配 AI 应用的 `app-measurement.com` | FlyintPro 当前选择 |
| Instagram、Threads、X、Facebook、Messenger、WhatsApp、Telegram | FlyintPro 当前选择 |
| QQ 自有域名及普通国内服务 | FlyintPro 原订阅的直连规则 |
| 其他连接 | 依次检查原订阅规则，最后进入 FlyintPro |

先匹配 AI 和日系应用的包名及专用域名，再匹配普通社交服务。普通 X 流量走 FlyintPro，访问 Grok 专用域名走台湾。X 应用内嵌功能使用的通用 X 连接随 X 应用分流。Google 主应用的流量按域名判断。区域组默认选中本地区的 `-Auto`，也可直接点击一个具体节点固定出口。手选遇到故障时可换节点，或选回 `-Auto` 恢复自动回退。节点范围根据订阅名称标签判断，每组仅接受明确支持 UDP 的合格节点。没有候选时拒绝，候选全故障时连接可能失败。社交规则使用 FlyintPro 的手动选择，选择 DIRECT 时也会直连。专用域名进入 Mihomo DNS 后按相同策略经 DoH 查询。

## 导入与回退

在当前订阅的「扩展 → 脚本 → 前往配置脚本 → ＋ → 通过 URL 导入」粘贴地址，返回订阅选择 v1.0.3 脚本并应用。

```text
https://raw.githubusercontent.com/moedream123-code/Clash-Rules-Android/v1.0.3/override.js
```

保留旧脚本以便回退。需要回退时，在同一个订阅选回旧脚本再应用。八个 YAML 每小时检查更新，首次离线可使用脚本内置快照。

日本组的 `Android-JP-Auto` 使用 Niconico 视频首页进行健康检查，期望 HTTP 200，并在空闲时继续检查。这个检查衡量首页 HTTPS 连通性。手机 App 的推荐列表和登录状态仍可通过实机刷新验证。

## 规则分析

详见 [FlyintPro 原订阅与手机覆写的合并逻辑](FlyintPro-分析.md)。
