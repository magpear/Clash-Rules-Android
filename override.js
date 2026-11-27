function main(config) {
  const base = "https://raw.githubusercontent.com/moedream123-code/Clash-Rules-Android/main/rules/";
  const snapshots = {
  "apps-gpt": [
    "PROCESS-NAME,com.openai.chatgpt"
  ],
  "apps-sensitive": [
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
    "PROCESS-NAME,com.google.android.apps.bard",
    "PROCESS-NAME,com.instagram.barcelona"
  ],
  "direct-loopback": [
    "IP-CIDR,127.0.0.0/8,no-resolve",
    "IP-CIDR6,::1/128,no-resolve"
  ],
  "direct": [
    "DOMAIN,login.live.com",
    "DOMAIN,login.microsoftonline.com",
    "DOMAIN-SUFFIX,auth.xboxlive.com",
    "DOMAIN,sisu.xboxlive.com",
    "DOMAIN,api.minecraftservices.com",
    "DOMAIN,api.mojang.com",
    "DOMAIN,sessionserver.mojang.com",
    "DOMAIN,textures.minecraft.net"
  ],
  "gpt-proxy": [
    "DOMAIN-SUFFIX,openai.com",
    "DOMAIN-SUFFIX,chatgpt.com",
    "DOMAIN-SUFFIX,oaistatic.com",
    "DOMAIN-SUFFIX,oaiusercontent.com",
    "DOMAIN-SUFFIX,oaistatsig.com",
    "DOMAIN,cdn.openaimerge.com",
    "DOMAIN,cdn.workos.com",
    "DOMAIN,forwarder.workos.com",
    "DOMAIN,frontend-apps-multi-region.workos.com",
    "DOMAIN,images.workoscdn.com",
    "DOMAIN,setup.workos.com",
    "DOMAIN,workos.imgix.net",
    "DOMAIN,challenges.cloudflare.com"
  ],
  "meta-upstream": [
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
  "niconico-jp": [
    "PROCESS-NAME,jp.nicovideo.android",
    "PROCESS-NAME,jp.co.dwango.nicocas",
    "DOMAIN-SUFFIX,nicovideo.jp",
    "DOMAIN-SUFFIX,nimg.jp",
    "DOMAIN-SUFFIX,nico.ms",
    "DOMAIN-SUFFIX,nicochannel.jp",
    "DOMAIN-SUFFIX,dmc.nico"
  ],
  "proxy-scp": [
    "DOMAIN,scp-wiki-cn.wikidot.com",
    "DOMAIN,scp-wiki-cn.wdfiles.com"
  ],
  "proxy": [
    "DOMAIN,app-measurement.com"
  ],
  "reject": [],
  "sensitive-domains": [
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
    "DOMAIN-SUFFIX,gemini.google.com",
    "DOMAIN-SUFFIX,gemini.google",
    "DOMAIN,aistudio.google.com",
    "DOMAIN,ai.google.dev",
    "DOMAIN,generativelanguage.googleapis.com",
    "DOMAIN,robinfrontend-pa.googleapis.com",
    "DOMAIN,geminiweb-pa.clients.google.com",
    "DOMAIN,geminiweb-pa.clients6.google.com",
    "DOMAIN,gemini.gstatic.com",
    "DOMAIN-SUFFIX,cdn-telegram.org",
    "DOMAIN-SUFFIX,telegram-cdn.org",
    "DOMAIN-SUFFIX,twvid.com"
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
  const fly = "FlyintPro";
  const gpt = "GPT-Proxy";
  const safe = "Clash-Rules-Sensitive";
  const jp = "Clash-Rules-JP";
  const groups = config["proxy-groups"] || [];
  const proxies = config.proxies || [];
  const previous = config["rule-providers"] || {};
  if (!Array.isArray(config.rules) || !groups.some(group => group.name === fly)) {
    throw new Error("Android override requires a rule subscription with FlyintPro.");
  }
  const provider = file => "clash-android-" + file;
  const prefix = [];
  function route(file, target, guardUdp) {
    const id = provider(file);
    prefix.push("RULE-SET," + id + "," + target);
    if (guardUdp) prefix.push("AND,((NETWORK,UDP),(RULE-SET," + id + ")),REJECT");
  }
  route("apps-gpt", gpt, true);
  route("apps-sensitive", safe, true);
  route("niconico-jp", jp, true);
  route("sensitive-domains", safe, true);
  route("meta-upstream", safe, true);
  route("gpt-proxy", gpt, true);
  route("telegram-ip", safe, true);
  route("proxy", fly, false);
  route("direct", "DIRECT", false);
  route("proxy-scp", fly, false);
  route("direct-loopback", "DIRECT", false);
  route("reject", "REJECT", false);

  const repeated = prefix.every((rule, i) => config.rules[i] === rule);
  const tail = repeated ? config.rules.slice(prefix.length) : config.rules;
  if (tail.some(rule => /(?:^|[(,])RULE-SET,clash-(?:rules-sync|android)-/.test(rule))) {
    throw new Error("Select only the Android script and reapply the original subscription.");
  }
  const names = new Set([...groups, ...proxies].map(item => item.name));
  if ((!repeated && (names.has(safe) || names.has(jp))) ||
      proxies.some(proxy => [safe, jp, gpt].includes(proxy.name))) {
    throw new Error("Android policy name conflicts with an existing outbound.");
  }
  const providers = {};
  for (const [file, payload] of Object.entries(snapshots)) {
    const id = provider(file);
    const url = base + file + ".yaml";
    if (previous[id] && (!repeated || previous[id].url !== url)) {
      throw new Error("Rule provider name already in use: " + id);
    }
    providers[id] = {
      type: "http", behavior: "classical", format: "yaml", url,
      path: previous[id]?.path || "./rules/clash-android/" + file + ".yaml",
      interval: 3600, proxy: fly, payload,
    };
  }
  const types = new Set(["vless", "vmess", "trojan", "ss", "hysteria2", "tuic", "wireguard"]);
  const eligible = proxies.filter(p => p.udp === true && !p["dialer-proxy"] && types.has(p.type))
    .map(p => p.name);
  const japan = /^(Japan\b|日本|🇯🇵|JP(?:[ _-]|$)|Tokyo\b|Osaka\b)/i;
  const members = nodes => nodes.length ? nodes : ["REJECT"];
  const selector = (name, nodes) => ({
    name, type: "select", proxies: members(nodes), "empty-fallback": "REJECT",
  });
  const extra = [];
  if (!groups.some(group => group.name === gpt)) {
    const regions = [
      ["GPT-TW", /^(Taiwan\b|台湾|台灣|🇹🇼|TW(?:[ _-]|$))/i],
      ["GPT-JP", japan],
      ["GPT-KR", /^(South\s?Korea\b|Korea\b|韩国|韓國|🇰🇷|KR(?:[ _-]|$))/i],
    ];
    const active = [];
    const fallback = (name, nodes) => ({
      name, type: "fallback", proxies: members(nodes), "empty-fallback": "REJECT",
      url: "https://api.openai.com/v1/models", interval: 300, timeout: 6000,
      lazy: true, "expected-status": "401",
    });
    for (const [name, region] of regions) {
      if (names.has(name)) throw new Error("GPT region name already in use: " + name);
      const nodes = eligible.filter(node => region.test(node));
      if (nodes.length) active.push(name);
      extra.push(fallback(name, nodes));
    }
    extra.push(fallback(gpt, active));
  }
  config["proxy-groups"] = [...groups.filter(g => g.name !== safe && g.name !== jp),
    ...extra, selector(safe, eligible), selector(jp, eligible.filter(name => japan.test(name)))];
  config["rule-providers"] = { ...previous, ...providers };
  config.rules = [...prefix, ...tail];
  if (config["find-process-mode"] === "off") config["find-process-mode"] = "strict";
  if (config.dns && config.dns.enable !== false) {
    const policy = { ...config.dns["nameserver-policy"] };
    for (const [file, target] of [["meta-upstream", safe], ["sensitive-domains", safe],
      ["gpt-proxy", gpt], ["niconico-jp", jp]]) {
      const resolver = "https://1.1.1.1/dns-query#" + target;
      policy["rule-set:" + provider(file)] = resolver;
      for (const rule of snapshots[file]) {
        const [kind, host] = rule.split(",");
        if (kind === "DOMAIN") policy[host] = resolver;
        if (kind === "DOMAIN-SUFFIX") policy["+." + host] = resolver;
      }
    }
    config.dns["nameserver-policy"] = policy;
  }
  return config;
}
