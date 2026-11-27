# FlyintPro 原订阅与手机覆写的合并逻辑

基于用于验证的 FlyintPro 订阅快照。服务商更新规则后，行号及条数会随之变化。

## 原订阅如何选择出口

| 位置 | 规则行为 |
| --- | --- |
| 1 | 订阅服务域名直连 |
| 2–22 | 广告关键词、部分广告域名命中 REJECT，例如 `adservice` |
| 23–34 | 本地域名、回环和指定网段直连 |
| 35–242 | 海外服务、国内服务、少量进程规则和关键词按订阅原顺序匹配。例如 Google、LINE、AI 服务原本可进入 FlyintPro，`qq.com` 有显式 DIRECT |
| 243–244 | `GEOIP,CN,DIRECT`，其余流量由 `MATCH,FlyintPro` 兜底 |

FlyintPro 是手动选择组，选项包含单节点、自动选择、故障转移和 DIRECT。自动选择是 `url-test`，故障转移是 `fallback`。v1.0.0 隐藏这两个辅助组的独立界面入口，从 FlyintPro 内仍可选择。订阅原 DNS 使用 fake-ip。

## v1.0.3 如何合并

Mihomo 按规则从上到下匹配。脚本先加 AI、日系的包名及对应服务域名，再加社交包名和域名，最后加 Telegram 官方数据中心 IP。Grok 专用域名先于 X 包名规则生效。每条专用规则后有 UDP 拦截保护，避免策略不支持 UDP 时落到后续出口。脚本随后交还给原订阅。原订阅里重叠的 AI、LINE 等规则保持原序，为远程规则调整后的范围提供默认行为。

AI 和日系规则分别引用可见的 `Android-AI-TW` 与 `Android-JP`。每个组只列本地区节点和其 `-Auto` 选项。选中具体节点时，业务路由和绑定该组的 DoH 查询都会跟随它。选中 `-Auto` 时，由本地区隐藏回退组根据健康检查选节点。日本自动组探测 Niconico 视频首页并要求 HTTP 200，空闲时也执行健康检查。台湾自动组沿用通用 HTTP 204 探测。

兼容性规则在 AI 包名和专用域名匹配之后、原订阅之前执行。SCP 中文站的页面与附件主机名分别用精确规则进入 FlyintPro。`scp-cn.wiki` 使用后缀规则，覆盖镜像和 `legacy.scp-cn.wiki` 等资源子域。这些规则优先于原订阅的 `DOMAIN-KEYWORD,-cn,DIRECT`。`app-measurement.com` 也有精确兜底，避免走到原订阅的 IP 判定。已匹配 AI 应用包名的连接走台湾。

桌面登录白名单、回环副本、空拦截列表和桌面式 GPT 地区组已移除。订阅内的 Windows 可执行文件进程规则也被过滤。ChatGPT 原本全局共享的 WorkOS、Cloudflare 域名回到订阅逐连接判定，ChatGPT 应用本身识别到包名时仍走台湾。回环使用原订阅定义。

普通 X 走 FlyintPro。Grok 独立包名、`grok.com`、`x.ai` 和 `grok.x.com` 走台湾。普通 Google 搜索及通用 Google 进程按域名继续走原订阅。`googleadservices.com` 命中原先的广告拦截。QQ 继续命中原订阅的域名直连。

FlClash 需要 VPN 接管应用才能从连接 UID 查 Android 包名。客户端的自定义前置规则、DNS 覆盖和 VPN 应用排除会影响实际结果。地区标签和 HTTP 204 健康检查用于筛选节点，服务登录与账号可用性需要实机验证。

- [Mihomo 路由规则](https://wiki.metacubex.one/config/rules/) · [Mihomo 自动回退](https://wiki.metacubex.one/config/proxy-groups/fallback/)
- [ChatGPT Android](https://play.google.com/store/apps/details?id=com.openai.chatgpt) · [Gemini Android](https://play.google.com/store/apps/details?id=com.google.android.apps.bard) · [Grok Android](https://play.google.com/store/apps/details?id=ai.x.grok) · [xAI 官方接口](https://docs.x.ai/developers/rest-api-reference/inference/responses)
- [Qoo10 日本版 Android](https://play.google.com/store/apps/details?id=net.giosis.shopping.jp) · [LINE Android](https://play.google.com/store/apps/details?id=jp.naver.line.android) · [Telegram 官方网段](https://core.telegram.org/resources/cidr.txt)
