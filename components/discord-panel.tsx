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
    <section id="discord" className="section-shell px-5 py-7 sm:px-8 sm:py-8">
      <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <p className="section-kicker">Discord Server</p>
          <h2 className="mt-4 text-pretty text-3xl font-semibold text-zinc-100 sm:text-4xl">
            Join server resmi JzProxy untuk update, bantuan, dan info terbaru.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-zinc-400">
            Semua pengumuman, bantuan pembelian, dan info affiliasi diarahkan ke
            Discord resmi agar lebih cepat dan tetap rapi.
          </p>
        </div>

        <article className="rounded-2xl border border-zinc-800 bg-zinc-950/78 p-6">
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-3">
                <div className="rounded-xl border border-zinc-700 bg-zinc-900 p-3 text-indigo-300">
                  <FontAwesomeIcon icon={faDiscord} className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">
                    Community Hub
                  </p>
                  <p className="mt-1 text-xl font-semibold text-zinc-100">
                    Official JzProxy Discord
                  </p>
                </div>
              </div>
            </div>

            {widgetUrl ? (
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-3">
                <p className="font-mono-custom px-2 pb-3 text-xs uppercase tracking-[0.18em] text-zinc-500">
                  Discord Widget
                </p>
                <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
                  <iframe
                    src={widgetUrl}
                    title="Discord server widget"
                    width="100%"
                    height="360"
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
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-blue-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  Join Discord
                  <FontAwesomeIcon
                    icon={faArrowUpRightFromSquare}
                    className="h-4 w-4"
                  />
                </Link>
              ) : (
                <div className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg border border-dashed border-zinc-700 bg-zinc-900 px-5 py-3 text-sm font-semibold text-zinc-500">
                  Invite link pending
                </div>
              )}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
