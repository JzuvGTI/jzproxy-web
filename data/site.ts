export const siteConfig = {
  name: "JzProxy Lua Script Bothax",
  shortName: "JzProxy",
  description:
    "Proxy Lua Script Bothax khusus Growtopia server CreativePS.eu dengan command utility, casino, automation, wrench, dan settings yang rapi untuk Bothax Android serta Bothax PC.",
  productLabel: "CreativePS-only Lua Proxy",
  creativePsUrl: "https://play.creativeps.eu",
  priceLabel: "35",
  priceText: "Rp 35.000",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://jzproxy.site",
  discordInviteUrl: process.env.DISCORD_INVITE_URL ?? "https://discord.gg/CkbC6gyeZK",
  discordWidgetUrl:
    process.env.NEXT_PUBLIC_DISCORD_WIDGET_URL ??
    "https://discord.com/widget?id=1138567572699230421&theme=dark",
  socialLinks: {
    discord: process.env.NEXT_PUBLIC_DISCORD_URL ?? "https://discord.gg/CkbC6gyeZK",
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_URL ?? null,
    telegram: process.env.NEXT_PUBLIC_TELEGRAM_URL ?? null,
  },
  supportPlatforms: ["Bothax Android", "Bothax PC"],
  screenshotPlaceholders: [
    {
      title: "JzProxy Main Dialog",
      description:
        "Halaman utama JzProxy dengan dialog modern dan elegant sebagai tampilan utama proxy.",
    },
    {
      title: "Rainbow Text Settings",
      description:
        "Command /setrbt untuk mengatur warna text setiap kali mengetik pesan di dalam game.",
    },
    {
      title: "Teleport Settings",
      description:
        "Teleport setting untuk pindah ke lokasi yang di-click tanpa harus berjalan manual.",
    },
  ],
} as const;
