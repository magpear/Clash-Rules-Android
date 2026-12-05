// 小米平板 · 澎湃 OS 4（基于 Clash-Rules-Android v1.0.3）
function main(config) {
  const source = "https://raw.githubusercontent.com/magpear/Clash-Rules-Android/v1.0.3/rules/";
  const tabletSource = "https://raw.githubusercontent.com/magpear/Clash-Rules-Android/hyperos4-xiaomi-pad/rules/";
  const tabletDirect = "hyperos4-xiaomi-pad-direct";
  const googleTaiwan = "hyperos4-google-tw";
  const snapshots = {
  "ai-apps": [
    "PROCESS-NAME,com.openai.chatgpt",
    "PROCESS-NAME,com.google.android.apps.bard",
    "PROCESS-NAME,ai.x.grok"
  ],
  "compatibility": [
    "DOMAIN,scp-wiki-cn.wikidot.com",
    "DOMAIN,scp-wiki-cn.wdfiles.com",
    "DOMAIN,app-measurement.com",
    "DOMAIN-SUFFIX,scp-cn.wiki"
  ],
  "ai-domains": [
    "DOMAIN-SUFFIX,openai.com",
    "DOMAIN-SUFFIX,chatgpt.com",
    "DOMAIN-SUFFIX,oaistatic.com",
    "DOMAIN-SUFFIX,oaiusercontent.com",
    "DOMAIN-SUFFIX,oaistatsig.com",
    "DOMAIN,cdn.openaimerge.com",
    "DOMAIN-SUFFIX,gemini.google.com",
    "DOMAIN-SUFFIX,gemini.google",
    "DOMAIN,aistudio.google.com",
    "DOMAIN,ai.google.dev",
    "DOMAIN,generativelanguage.googleapis.com",
    "DOMAIN,robinfrontend-pa.googleapis.com",
    "DOMAIN,geminiweb-pa.clients.google.com",
    "DOMAIN,geminiweb-pa.clients6.google.com",
    "DOMAIN,gemini.gstatic.com",
    "DOMAIN-SUFFIX,grok.com",
    "DOMAIN-SUFFIX,x.ai",
    "DOMAIN-SUFFIX,notebooklm.google",
    "DOMAIN-SUFFIX,notebooklm.google.com",
    "DOMAIN,grok.x.com"
  ],
  "japan-apps": [
    "PROCESS-NAME,jp.nicovideo.android",
    "PROCESS-NAME,jp.co.dwango.nicocas",
    "PROCESS-NAME,net.giosis.shopping.jp",
    "PROCESS-NAME,jp.naver.line.android"
  ],
  "japan-domains": [
    "DOMAIN-SUFFIX,nicovideo.jp",
    "DOMAIN-SUFFIX,nimg.jp",
    "DOMAIN-SUFFIX,nico.ms",
    "DOMAIN-SUFFIX,nicochannel.jp",
    "DOMAIN-SUFFIX,dmc.nico",
    "DOMAIN-SUFFIX,qoo10.jp",
    "DOMAIN-SUFFIX,image-qoo10.jp",
    "DOMAIN-SUFFIX,line.me",
    "DOMAIN-SUFFIX,line-apps.com",
    "DOMAIN-SUFFIX,line-scdn.net"
  ],
  "social-apps": [
    "PROCESS-NAME,com.instagram.android",
    "PROCESS-NAME,com.instagram.lite",
    "PROCESS-NAME,com.twitter.android",
    "PROCESS-NAME,com.facebook.katana",
    "PROCESS-NAME,com.facebook.lite",
    "PROCESS-NAME,com.facebook.orca",
    "PROCESS-NAME,com.whatsapp",
    "PROCESS-NAME,com.whatsapp.w4b",
    "PROCESS-NAME,org.telegram.messenger",
    "PROCESS-NAME,org.telegram.messenger.web",
    "PROCESS-NAME,com.instagram.barcelona"
  ],
  "social-domains": [
    "DOMAIN-SUFFIX,threads.net",
    "DOMAIN-SUFFIX,threads.com",
    "DOMAIN-SUFFIX,meta.com",
    "DOMAIN-SUFFIX,meta.ai",
    "DOMAIN-SUFFIX,messenger.com",
    "DOMAIN-SUFFIX,m.me",
    "DOMAIN-SUFFIX,x.com",
    "DOMAIN-SUFFIX,twitter.com",
    "DOMAIN-SUFFIX,twimg.com",
    "DOMAIN-SUFFIX,t.co",
    "DOMAIN-SUFFIX,telegram.org",
    "DOMAIN-SUFFIX,t.me",
    "DOMAIN-SUFFIX,telegram.me",
    "DOMAIN-SUFFIX,telegra.ph",
    "DOMAIN-SUFFIX,telesco.pe",
    "DOMAIN-SUFFIX,cdn-telegram.org",
    "DOMAIN-SUFFIX,telegram-cdn.org",
    "DOMAIN-SUFFIX,twvid.com",
    "DOMAIN-SUFFIX,instagram.com",
    "DOMAIN-SUFFIX,cdninstagram.com",
    "DOMAIN-SUFFIX,ig.me",
    "DOMAIN-SUFFIX,facebook.com",
    "DOMAIN-SUFFIX,facebook.net",
    "DOMAIN-SUFFIX,fb.com",
    "DOMAIN-SUFFIX,fb.me",
    "DOMAIN-SUFFIX,fbcdn.net",
    "DOMAIN-SUFFIX,fbsbx.com",
    "DOMAIN,fbcdn-a.akamaihd.net",
    "DOMAIN-SUFFIX,whatsapp.com",
    "DOMAIN-SUFFIX,whatsapp.net",
    "DOMAIN-SUFFIX,wa.me",
    "DOMAIN-SUFFIX,whatsappbrand.com",
    "DOMAIN-SUFFIX,igcdn.com",
    "DOMAIN-SUFFIX,igsonar.com"
  ],
  "telegram-ip": [
    "IP-CIDR,91.108.56.0/22,no-resolve",
    "IP-CIDR,91.108.4.0/22,no-resolve",
    "IP-CIDR,91.108.8.0/22,no-resolve",
    "IP-CIDR,91.108.16.0/22,no-resolve",
    "IP-CIDR,91.108.12.0/22,no-resolve",
    "IP-CIDR,149.154.160.0/20,no-resolve",
    "IP-CIDR,91.105.192.0/23,no-resolve",
    "IP-CIDR,91.108.20.0/22,no-resolve",
    "IP-CIDR,185.76.151.0/24,no-resolve",
    "IP-CIDR6,2001:b28:f23d::/48,no-resolve",
    "IP-CIDR6,2001:b28:f23f::/48,no-resolve",
    "IP-CIDR6,2001:67c:4e8::/48,no-resolve",
    "IP-CIDR6,2001:b28:f23c::/48,no-resolve",
    "IP-CIDR6,2a0a:f280::/32,no-resolve"
  ]
};
  snapshots[tabletDirect] = [
    "DOMAIN-SUFFIX,account.xiaomi.com",
    "DOMAIN-SUFFIX,id.mi.com",
    "DOMAIN,i.mi.com",
    "DOMAIN,i.xiaomi.com",
    "DOMAIN-SUFFIX,micloud.xiaomi.net",
    "DOMAIN,update.miui.com",
    "DOMAIN,file.update.miui.com",
    "DOMAIN,bigota.d.miui.com",
    "DOMAIN,hugeota.d.miui.com",
    "DOMAIN,ultimateota.d.miui.com",
    "DOMAIN,app.mi.com",
    "DOMAIN,app.market.xiaomi.com",
    "DOMAIN,file.market.xiaomi.com",
    "DOMAIN-SUFFIX,xmpush.xiaomi.com",
    "DOMAIN-SUFFIX,app.chat.xiaomi.net",
    "DOMAIN,resolver.msg.xiaomi.net",
    "DOMAIN,connect.rom.miui.com"
  ];
  snapshots[googleTaiwan] = [
    "DOMAIN-SUFFIX,google.com",
    "DOMAIN-SUFFIX,google.com.tw",
    "DOMAIN-SUFFIX,google.com.hk",
    "DOMAIN-SUFFIX,google.cn",
    "DOMAIN-SUFFIX,googleapis.com",
    "DOMAIN-SUFFIX,googleapis.cn",
    "DOMAIN-SUFFIX,gstatic.com",
    "DOMAIN-SUFFIX,gstatic.cn",
    "DOMAIN-SUFFIX,googleusercontent.com",
    "DOMAIN-SUFFIX,ggpht.com",
    "DOMAIN-SUFFIX,gvt1.com",
    "DOMAIN-SUFFIX,gvt2.com",
    "DOMAIN-SUFFIX,gvt3.com",
    "DOMAIN,dns.google"
  ];
  const taiwan = "Android-AI-TW";
  const japan = "Android-JP";
  const flyint = "FlyintPro";
  const groups = config["proxy-groups"] || [];
  const outbounds = config.proxies || [];
  if (!Array.isArray(config.rules) || !groups.some(group => group.name === flyint)) {
    throw new Error("This override requires a FlyintPro rule subscription.");
  }

  const policy = [
    ["ai-apps", taiwan],
    ["japan-apps", japan],
    ["ai-domains", taiwan],
    ["compatibility", flyint],
    ["japan-domains", japan],
    ["social-apps", flyint],
    ["social-domains", flyint],
    ["telegram-ip", flyint],
    [tabletDirect, "DIRECT"],
  ];
  const providerId = file => "android-v1-" + file;
  const route = ([file, group]) => {
    const id = providerId(file);
    const rule = "RULE-SET," + id + "," + group;
    if (group === "DIRECT") return [rule];
    return [rule, "AND,((NETWORK,UDP),(RULE-SET," + id + ")),REJECT"];
  };
  const previousPrefix = policy.flatMap(route);
  const prefix = [...previousPrefix, ...route([googleTaiwan, taiwan])];
  const appliedPrefix = [prefix, previousPrefix]
    .find(candidate => candidate.every((rule, i) => rule === config.rules[i]));
  const original = appliedPrefix ? config.rules.slice(appliedPrefix.length) : config.rules;
  if (original.some(rule => /RULE-SET,(?:clash-rules-sync-|clash-android-|android-v1-)/.test(rule))) {
    throw new Error("Apply only the v1 script to the original subscription.");
  }
  const regional = [
    [taiwan, /^(Taiwan\b|台湾|台灣|🇹🇼|TW(?:[ _-]|$))/i, {
      url: "https://www.gstatic.com/generate_204", "expected-status": "204", lazy: true,
    }],
    [japan, /^(Japan\b|日本|🇯🇵|JP(?:[ _-]|$)|Tokyo\b|Osaka\b)/i, {
      url: "https://www.nicovideo.jp/video_top", "expected-status": "200", lazy: false,
    }],
  ];
  const eligibleTypes = new Set(["vless", "vmess", "trojan", "ss", "hysteria2", "tuic", "wireguard"]);
  const eligible = outbounds.filter(node => node.udp === true && !node["dialer-proxy"] && eligibleTypes.has(node.type));
  const regionalNames = new Set(regional.flatMap(([name]) => [name, name + "-Auto"]));
  for (const name of regionalNames) {
    if (outbounds.some(node => node.name === name) || (!appliedPrefix && groups.some(group => group.name === name))) {
      throw new Error("Regional policy name already in use: " + name);
    }
  }
  const regionalGroups = regional.flatMap(([name, region, healthCheck]) => {
    const automatic = name + "-Auto";
    const candidates = [...new Set(eligible.map(node => node.name).filter(node => region.test(node)))];
    const selector = {
      name, type: "select", hidden: false,
      proxies: candidates.length ? [automatic, ...candidates] : ["REJECT"],
      "empty-fallback": "REJECT",
    };
    if (!candidates.length) return [selector];
    return [selector, {
      name: automatic, type: "fallback", hidden: true, proxies: candidates,
      "empty-fallback": "REJECT", interval: 300, timeout: 5000, ...healthCheck,
    }];
  });

  const providers = { ...config["rule-providers"] };
  for (const [file, payload] of Object.entries(snapshots)) {
    const id = providerId(file);
    const base = file === tabletDirect || file === googleTaiwan ? tabletSource : source;
    const url = base + file + ".yaml";
    const existing = providers[id];
    if (existing && (!appliedPrefix || existing.url !== url)) throw new Error("Rule provider name already in use: " + id);
    providers[id] = {
      type: "http", behavior: "classical", format: "yaml", url, proxy: flyint,
      path: existing?.path || "./rules/android-v1/" + file + ".yaml", interval: 3600, payload,
    };
  }

  config.rules = [...prefix, ...original.filter(rule => !/^PROCESS-NAME,[^,]+\.exe,/i.test(rule))];
  config["proxy-groups"] = [
    ...groups.filter(group => !regionalNames.has(group.name))
      .map(group => ({...group, hidden: group.name !== flyint})),
    ...regionalGroups,
  ];
  config["rule-providers"] = providers;
  if (config["find-process-mode"] === "off") config["find-process-mode"] = "strict";
  if (config.dns?.enable !== false) {
    const dns = { ...config.dns };
    const googleResolver = "https://1.1.1.1/dns-query#" + taiwan;
    const googleDns = {};
    for (const rule of snapshots[googleTaiwan]) {
      const [kind, host] = rule.split(",");
      googleDns[kind === "DOMAIN" ? host : "+." + host] = googleResolver;
    }
    googleDns["rule-set:" + providerId(googleTaiwan)] = googleResolver;
    // Mihomo checks policy entries in order. Put Google before subscription rule sets.
    const nameserverPolicy = { ...googleDns, ...dns["nameserver-policy"], ...googleDns };
    for (const [file, group] of [["ai-domains", taiwan], ["japan-domains", japan], ["social-domains", flyint]]) {
      const resolver = "https://1.1.1.1/dns-query#" + group;
      nameserverPolicy["rule-set:" + providerId(file)] = resolver;
      for (const rule of snapshots[file]) {
        const [kind, host] = rule.split(",");
        nameserverPolicy[kind === "DOMAIN" ? host : "+." + host] = resolver;
      }
    }
    dns["nameserver-policy"] = nameserverPolicy;
    config.dns = dns;
    // Capture plain DNS inside TUN so nameserver-policy can route it by query name.
    const tun = { ...config.tun };
    tun["dns-hijack"] = [...new Set([...(tun["dns-hijack"] || []), "any:53", "tcp://any:53"])];
    config.tun = tun;
  }
  return config;
}
