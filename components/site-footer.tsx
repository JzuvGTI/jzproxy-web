import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDiscord,
  faTelegram,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import Link from "next/link";

import { siteConfig } from "@/data/site";

const footerLinks = [
  {
    id: "discord",
    label: "Discord",
    href: siteConfig.socialLinks.discord,
    icon: faDiscord,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: siteConfig.socialLinks.whatsapp,
    icon: faWhatsapp,
  },
  {
    id: "telegram",
    label: "Telegram",
    href: siteConfig.socialLinks.telegram,
    icon: faTelegram,
  },
];

export function SiteFooter() {
  return (
    <footer className="px-4 pb-8 pt-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 rounded-2xl border border-zinc-800 bg-zinc-950/78 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div>
          <p className="text-lg font-semibold text-zinc-100">JzProxy</p>
          <p className="mt-2 max-w-xl text-sm leading-7 text-zinc-400">
            JzProxy Lua Script Bothax untuk CreativePS. Crafted with a dark
            graphite interface by JzProject.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {footerLinks.map((item) =>
            item.href ? (
              <Link
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-100 transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                aria-label={item.label}
              >
                <FontAwesomeIcon icon={item.icon} className="h-5 w-5" />
              </Link>
            ) : (
              <span
                key={item.id}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-dashed border-zinc-800 bg-zinc-900 text-zinc-500"
                aria-label={`${item.label} link pending`}
              >
                <FontAwesomeIcon icon={item.icon} className="h-5 w-5" />
              </span>
            ),
          )}
        </div>
      </div>
    </footer>
  );
}
