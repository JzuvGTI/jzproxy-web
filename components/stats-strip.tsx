import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircle,
  faLayerGroup,
  faSignal,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";

import { paymentMethods } from "@/data/payments";
import { formatCount } from "@/lib/format";
import type { DiscordStatsResponse } from "@/data/types";

type StatsStripProps = {
  allowedCount: number | null;
  discordStats: DiscordStatsResponse;
};

export function StatsStrip({ allowedCount, discordStats }: StatsStripProps) {
  const readyPaymentCount = paymentMethods.filter(
    (payment) => payment.status === "ready",
  ).length;

  return (
    <section className="grid gap-4 md:grid-cols-3">
      <article className="stat-card">
        <div className="flex items-center gap-4">
          <div className="stat-icon">
            <FontAwesomeIcon icon={faUsers} className="h-5 w-5" />
          </div>
        </div>
        <p className="mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">
          Total User Proxy
        </p>
        <p className="mt-3 text-4xl font-semibold tracking-tight text-zinc-100">
          {formatCount(allowedCount)}
        </p>
        <p className="mt-3 max-w-sm text-sm leading-7 text-zinc-400">
          Jumlah user proxy aktif yang sudah terdaftar pada allow list JzProxy.
        </p>
      </article>

      <article className="stat-card">
        <div className="flex items-center justify-between gap-4">
          <div className="stat-icon">
            <FontAwesomeIcon icon={faSignal} className="h-5 w-5" />
          </div>
          <div className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-300">
            <FontAwesomeIcon
              icon={faCircle}
              className={`h-2.5 w-2.5 ${
                discordStats.status === "ok"
                  ? "text-emerald-300"
                  : discordStats.status === "error"
                    ? "text-rose-300"
                    : "text-amber-300"
              }`}
            />
            {discordStats.status}
          </div>
        </div>
        <p className="mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">
          Total Discord Member
        </p>
        <p className="mt-3 text-4xl font-semibold tracking-tight text-zinc-100">
          {formatCount(discordStats.memberCount)}
        </p>
        <p className="mt-3 max-w-sm text-sm leading-7 text-zinc-400">
          Panel live count sudah siap dan akan otomatis aktif begitu endpoint
          API final dipasang.
        </p>
      </article>

      <article className="stat-card">
        <div className="flex items-center justify-between gap-4">
          <div className="stat-icon">
            <FontAwesomeIcon icon={faLayerGroup} className="h-5 w-5" />
          </div>
          <div className="inline-flex rounded-lg border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-100">
            Static Config
          </div>
        </div>
        <p className="mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">
          Ready Payment
        </p>
        <p className="mt-3 text-4xl font-semibold tracking-tight text-zinc-100">
          {readyPaymentCount}/{paymentMethods.length}
        </p>
        <p className="mt-3 max-w-sm text-sm leading-7 text-zinc-400">
          Indicator hijau-merah memudahkan cek metode yang aktif sebelum user
          melakukan pembayaran.
        </p>
      </article>
    </section>
  );
}
