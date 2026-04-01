import type { FeatureCategory } from "@/data/types";

export const featureCategories: FeatureCategory[] = [
  {
    id: "drop",
    label: "Drop",
    items: [
      { command: "/da [amount]", description: "Drop Arroz Con Pollo." },
      { command: "/dc [amount]", description: "Drop Lucky Clover." },
      { command: "/ac [amount]", description: "Drop Arroz + Clover." },
      {
        command: "/customcmd (/cmdset)",
        description: "Customize dynamic drop commands.",
      },
      { command: "/drops", description: "Open drop dialog." },
      { command: "/daw", description: "Drop all lock types." },
      { command: "/w [amount]", description: "Drop World Locks." },
      { command: "/d [amount]", description: "Drop Diamond Locks." },
      { command: "/b [amount]", description: "Drop Blue Gem Locks." },
      { command: "/bb [amount]", description: "Drop Black Gem Locks." },
      {
        command: "/w2-10 [amount]",
        description: "Multi-drop World Locks.",
      },
      {
        command: "/d2-10 [amount]",
        description: "Multi-drop Diamond Locks.",
      },
      {
        command: "/b2-10 [amount]",
        description: "Multi-drop Blue Gem Locks.",
      },
      {
        command: "/bb2-10 [amount]",
        description: "Multi-drop Black Gem Locks.",
      },
    ],
  },
  {
    id: "trade",
    label: "Trade",
    items: [
      { command: "/twl [amount]", description: "Trade world locks." },
      { command: "/tdl [amount]", description: "Trade diamond locks." },
      { command: "/tbgl [amount]", description: "Trade blue gem locks." },
      { command: "/tblack [amount]", description: "Trade black gem locks." },
    ],
  },
  {
    id: "conversion",
    label: "Conversion",
    items: [
      { command: "/wdv", description: "Toggle auto withdraw vending." },
      { command: "/evd", description: "Toggle auto empty vending." },
      { command: "/cvdl", description: "Toggle auto convert DL to BGL." },
      { command: "/cmp", description: "Use champagne from inventory." },
      { command: "/cvptu", description: "Toggle convert tax to UWS." },
      { command: "/blue", description: "Convert BLACK to BGL." },
      { command: "/black", description: "Convert BGL to BLACK." },
      {
        command: "/depo [amount] (/dp)",
        description: "Deposit BGL to bank.",
      },
      {
        command: "/wd [amount] (/wt)",
        description: "Withdraw BGL from bank.",
      },
    ],
  },
  {
    id: "automation",
    label: "Automation",
    items: [
      {
        command: "/autogg",
        description: "Open Auto GrowGanoth dialog.",
      },
      {
        command: "/autosurg",
        description: "Open Auto Surgery dialog.",
      },
      { command: "/autofarm", description: "Open Auto Farm dialog." },
      {
        command: "/surgstats",
        description: "Open surgery statistics dialog.",
      },
      {
        command: "/hunting",
        description: "Open hunting world settings.",
      },
      { command: "/starthunt", description: "Start hunting world." },
      { command: "/stophunt", description: "Stop hunting world." },
      { command: "/spam", description: "Open spam dialog." },
      { command: "/sbspam", description: "Open broadcast manager." },
      { command: "/automodage", description: "Toggle auto modage." },
      { command: "/antilag", description: "Toggle anti lag mode." },
      { command: "/ftr", description: "Toggle fast trash." },
    ],
  },
  {
    id: "casino",
    label: "Casino",
    items: [
      { command: "/game", description: "Open fun games menu." },
      { command: "/sspin", description: "Toggle short spin output." },
      { command: "/bsdb", description: "Toggle block SDB." },
      { command: "/acsign", description: "Toggle auto copy sign." },
      { command: "/reme", description: "Toggle REME spin mode." },
      { command: "/leme", description: "Toggle LEME spin mode." },
      {
        command: "/sleme",
        description: "Toggle LEME SUPER spin mode.",
      },
      { command: "/ceme", description: "Toggle CEME spin mode." },
      { command: "/qeme", description: "Toggle QEME spin mode." },
      { command: "/lewa", description: "Toggle LEWA spin mode." },
      { command: "/holr", description: "Reset HOL tracker." },
      { command: "/hol", description: "Toggle HOL spin mode." },
      { command: "/cbgl", description: "Toggle auto convert BGL." },
      { command: "/buydl", description: "Toggle auto buy DL." },
      {
        command: "/buychamp",
        description: "Toggle auto buy champagne.",
      },
      { command: "/cf", description: "Open coinflip quick gamble." },
      { command: "/dice", description: "Open dice quick gamble." },
    ],
  },
  {
    id: "wrench",
    label: "Wrench",
    items: [
      { command: "/wrm", description: "Open wrench mode dialog." },
      { command: "/wrp", description: "Toggle wrench pull." },
      { command: "/wrk", description: "Toggle wrench kick." },
      {
        command: "/showbal (/smodal)",
        description: "Toggle show player balance.",
      },
      { command: "/wrb", description: "Toggle wrench ban." },
    ],
  },
  {
    id: "utility",
    label: "Utility",
    items: [
      { command: "/g", description: "Toggle ghost mode." },
      {
        command: "/detect",
        description: "Open floating detector dialog.",
      },
      { command: "/askai [question]", description: "Open AI dialog." },
      { command: "/calcu <expr>", description: "Quick calculator in chat." },
      { command: "/skin", description: "Open skin picker dialog." },
      {
        command: "/blockspam",
        description: "Toggle block spammer slave.",
      },
      { command: "/blink", description: "Toggle blink skin." },
      { command: "/slave", description: "Toggle anti spammer slave." },
      {
        command: "/tdb",
        description: "Toggle fast take display block.",
      },
      { command: "/vendfilter", description: "Toggle vending filter." },
      {
        command: "/dboxfilter",
        description: "Toggle donation box icon filter.",
      },
      { command: "/gemdetect", description: "Toggle gem detector." },
      { command: "/acdoor", description: "Toggle auto door." },
      { command: "/mf (/modfly)", description: "Toggle modfly." },
      { command: "/rndm", description: "Join random active world." },
      { command: "/log", description: "Open logs dialog." },
      {
        command: "/economy",
        description: "Open global economy report.",
      },
    ],
  },
  {
    id: "chat",
    label: "Chat",
    items: [
      {
        command: "/setrbt",
        description: "Open rainbow text settings dialog.",
      },
      { command: "/rbt", description: "Toggle rainbow text." },
      { command: "/emt", description: "Toggle emoji text." },
    ],
  },
  {
    id: "teleport",
    label: "Teleport",
    items: [
      { command: "/tpset", description: "Open teleport settings." },
      { command: "/tp", description: "Toggle teleport display." },
    ],
  },
  {
    id: "settings",
    label: "Settings",
    items: [
      { command: "/proxy", description: "Open proxy info menu." },
      { command: "/imgui", description: "Toggle ImGui panel." },
      { command: "/bgcolor", description: "Open dialog color menu." },
      {
        command: "/fitur (/feature)",
        description: "Open features overview.",
      },
      {
        command: "/setting",
        description: "Open settings overview.",
      },
      {
        command: "/eventbutton",
        description: "Toggle event button visibility.",
      },
      { command: "/saveconfig", description: "Save config to disk." },
      { command: "/loadconfig", description: "Load config from disk." },
    ],
  },
  {
    id: "info",
    label: "Info",
    items: [
      { command: "/menu", description: "Open command menu." },
      { command: "/exit", description: "Exit current world." },
      { command: "/res", description: "Respawn player." },
      {
        command: "/relog (/rl)",
        description: "Relog to current world.",
      },
    ],
  },
];
