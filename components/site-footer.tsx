import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDiscord,
  faTelegram,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import Link from "next/link";

import { siteConfig } from "@/data/site";
import { VisitorBadge } from "@/components/visitor-tracker";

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
      <div className="mx-auto flex max-w-7xl flex-col gap-4 rounded-2xl border border-zinc-200 bg-white px-5 py-6 shadow-sm transition-colors sm:flex-row sm:items-center sm:justify-between sm:px-7 dark:border-zinc-800 dark:bg-zinc-900/90">
        <div>
          <p className="text-lg font-bold text-zinc-950 dark:text-white">
            JzProxy
          </p>
          <p className="mt-1 max-w-xl text-sm font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">
            Script Proxy Lua Growtopia CreativePS untuk Bothax Android dan PC. Dibuat dengan presisi tinggi oleh JzProject.
          </p>
          <div className="mt-3">
            <VisitorBadge />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {footerLinks.map((item) =>
            item.href ? (
              <Link
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-100 text-zinc-800 transition hover:bg-zinc-200 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 dark:border-zinc-800 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 dark:hover:text-white"
                aria-label={item.label}
              >
                <FontAwesomeIcon icon={item.icon} className="h-5 w-5" />
              </Link>
            ) : (
              <span
                key={item.id}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-zinc-100 text-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-600"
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
