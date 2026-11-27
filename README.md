# Clash-Rules-Android

适用于 Android 版 FlClash 0.9.4 和含 `FlyintPro` 策略组的订阅。仓库提供手机覆写和独立规则源。

## 导入与回退

1. 保留已用的覆写脚本。在当前订阅的「扩展 → 脚本 → 前往配置脚本」点「＋ → 通过 URL 导入」，粘贴下方地址。可将新脚本命名为 `Android 专用` 以便区分。
2. 返回该订阅，选中新脚本并应用。使用规则模式，开启 FlClash VPN。普通流量仍可在 FlyintPro 中选节点。
3. 要回退，在同一个订阅切回旧脚本并重新应用。规则集由 Mihomo 每 3600 秒检查更新，覆写脚本有新版时在脚本管理页点「更新」再应用。上次成功下载的缓存可在更新失败时继续使用，首次离线可使用脚本内置快照。

```text
https://raw.githubusercontent.com/moedream123-code/Clash-Rules-Android/main/override.js
```

## 分流与核对

| 连接 | 优先策略 |
| --- | --- |
| ChatGPT 包名及原有 OpenAI 域名 | GPT-Proxy |
| Instagram、Threads、X、Facebook、Messenger、WhatsApp、Telegram、Gemini 包名 | Clash-Rules-Sensitive |
| Meta、X、Telegram 服务域名，Telegram 公布的数据中心 IPv4 / IPv6，已列入的 Gemini 域名 | Clash-Rules-Sensitive |
| Niconico 手机应用、直播及播放域名 | Clash-Rules-JP |
| QQ 自有服务和其他普通国内服务 | 由原订阅的域名与国内 IP 规则判定 |

优先匹配 ChatGPT 和社交应用包名。Niconico 的包名与播放域名共用日本规则集。规则在订阅的关键词、广告、CN 和 MATCH 前执行。Telegram 的 IP 匹配使用 no-resolve，普通域名不会因此触发查 IP。Google 主应用、小米推送和系统服务继续逐连接匹配，避免把这些进程的所有流量交给一个出口。

Sensitive 组使用订阅中明确支持 UDP 的指定协议节点，JP 组进一步按节点名称筛选日本标记。选一个实际可用的节点。两组无候选时拒绝连接。若内核因策略不支持 UDP 而跳过规则，紧跟的 UDP 拦截会接住该流量。当前订阅缺少 GPT-Proxy 时，脚本按台、日、韩顺序创建同名回退组，使用合格节点，已有 GPT-Proxy 时保留订阅定义。专用域名进入 Mihomo DNS 后通过对应组查询 DoH。

在 FlClash「连接」中查看刚建立的连接，核对包名、规则、策略链和网络类型。先看 Instagram、ChatGPT、Gemini 和 Niconico，再用 QQ 自有服务检查 DIRECT。应用内打开的第三方网页可能命中其自己的域名规则。

Android 按连接 UID 反查包名。FlClash 对共享 UID 取第一个包名。若使用白名单，目标应用须在 VPN 接管列表内。自定义前置规则、客户端 DNS 覆盖或替换整份规则可能改变结果。FlClash 的「始终查找进程」关闭时使用 strict 按需识别。HyperOS 应用双开、第二空间、锁屏后的 VPN 持续运行，以及 Wi-Fi 与移动网络切换，需要在对应空间实际观察。系统私人 DNS、应用内置 DoH、VPN 未捕获的流量也需要在设备上核验。

## 数据来源

- [FlClash 0.9.4 Android VPN 与包名识别](https://github.com/chen08209/FlClash/blob/v0.9.4/android/service/src/main/java/com/follow/clash/service/VpnService.kt) · [客户端最终配置生成逻辑](https://github.com/chen08209/FlClash/blob/v0.9.4/lib/common/task.dart)
- [Android VPN 与按应用接管](https://developer.android.com/develop/connectivity/vpn) · [小米应用双开说明](https://www.mi.com/global/support/faq/details/KA-484739/)
- [Telegram 官方 IP 清单](https://core.telegram.org/resources/cidr.txt) · [V2Fly Google DeepMind 域名表](https://github.com/v2fly/domain-list-community/blob/master/data/google-deepmind) · [MetaCubeX 域名分类](https://github.com/MetaCubeX/meta-rules-dat/tree/ebdf916c315bb0411a7ce323a7a6c002e15146a7/geo/geosite)
- [Threads 官方包名](https://play.google.com/store/apps/details?id=com.instagram.barcelona) · [ChatGPT 官方包名](https://play.google.com/store/apps/details?id=com.openai.chatgpt) · [Gemini 官方包名](https://play.google.com/store/apps/details?id=com.google.android.apps.bard)
