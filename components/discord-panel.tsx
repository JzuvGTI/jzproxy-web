"use client";

import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { faDiscord } from "@fortawesome/free-brands-svg-icons";
import Link from "next/link";

import type { DiscordStatsResponse } from "@/data/types";

type DiscordPanelProps = {
  initialStats: DiscordStatsResponse;
  fallbackInviteUrl: string | null;
  fallbackWidgetUrl: string | null;
};

export function DiscordPanel({
  initialStats,
  fallbackInviteUrl,
  fallbackWidgetUrl,
}: DiscordPanelProps) {
  const inviteUrl = initialStats.inviteUrl ?? fallbackInviteUrl;
  const widgetUrl = fallbackWidgetUrl;

  return (
    <motion.section
      id="discord"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
      className="w-full"
    >
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <h2 className="text-pretty text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            Komunitas Resmi Discord JzProxy
          </h2>
          <p className="mt-4 max-w-2xl text-base font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">
            Dapatkan pembaruan script tercepat, bantuan langsung dari developer, tutorial konfigurasi Bothax,
            serta program affiliasi resmi di server Discord JzProxy.
          </p>
        </div>

        <article className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-colors dark:border-zinc-800 dark:bg-zinc-900/90">
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#5865F2] text-white">
                <FontAwesomeIcon icon={faDiscord} className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-600 dark:text-zinc-400">
                  Community Hub
                </p>
                <p className="text-xl font-bold text-zinc-950 dark:text-white">
                  Official JzProxy Discord
                </p>
              </div>
            </div>

            {widgetUrl ? (
              <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 dark:border-zinc-800 dark:bg-zinc-900/70">
                <p className="px-2 pb-2 text-xs font-medium uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                  Discord Live Widget
                </p>
                <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
                  <iframe
                    src={widgetUrl}
                    title="Discord server widget"
                    width="100%"
                    height="320"
                    sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
                    className="block w-full border-0"
                  />
                </div>
              </div>
            ) : null}

            <div className="flex flex-col gap-3 sm:flex-row">
              {inviteUrl ? (
                <Link
                  href={inviteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#5865F2] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#4752c4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5865F2]"
                >
                  Join Server Discord
                  <FontAwesomeIcon
                    icon={faArrowUpRightFromSquare}
                    className="h-3.5 w-3.5"
                  />
                </Link>
              ) : (
                <div className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-zinc-100 px-5 py-3 text-sm font-medium text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900">
                  Invite link akan segera aktif
                </div>
              )}
            </div>
          </div>
        </article>
      </div>
    </motion.section>
  );
}
