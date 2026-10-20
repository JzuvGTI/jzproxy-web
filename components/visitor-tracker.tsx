"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faChartLine } from "@fortawesome/free-solid-svg-icons";
import type { VisitorStats } from "@/lib/server/visitor-counter";

export function VisitorTracker() {
  const [stats, setStats] = useState<VisitorStats | null>(null);
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  useEffect(() => {
    try {
      const isMobile = window.innerWidth <= 768;
      const storedId = localStorage.getItem("jz_visitor_seen");
      const isNewVisitor = !storedId;

      if (isNewVisitor) {
        localStorage.setItem("jz_visitor_seen", Date.now().toString());
      }

      fetch("/api/telemetry/visit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isMobile, isNewVisitor }),
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data: VisitorStats | null) => {
          if (data) setStats(data);
        })
        .catch(() => {});
    } catch {}
  }, []);

  return (
    <>
      {/* Optional Google Analytics 4 integration */}
      {gaId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}');
            `}
          </Script>
        </>
      ) : null}
    </>
  );
}

export function VisitorBadge() {
  const [stats, setStats] = useState<VisitorStats | null>(null);

  useEffect(() => {
    fetch("/api/telemetry/visit")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: VisitorStats | null) => {
        if (data) setStats(data);
      })
      .catch(() => {});
  }, []);

  if (!stats) return null;

  return (
    <div
      className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
      title={`Total Pengunjung: ${stats.totalVisits.toLocaleString()} | Hari Ini: ${stats.todayVisits.toLocaleString()} | Unik: ${stats.uniqueVisitors.toLocaleString()}`}
    >
      <span className="flex h-2 w-2 relative">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
      </span>
      <FontAwesomeIcon icon={faEye} className="h-3 w-3 text-sky-500 dark:text-sky-400" />
      <span className="font-bold text-zinc-900 dark:text-white">
        {stats.totalVisits.toLocaleString()}
      </span>
      <span className="text-[11px] text-zinc-500 dark:text-zinc-400">Total Views</span>
      <span className="text-zinc-300 dark:text-zinc-700">|</span>
      <FontAwesomeIcon icon={faChartLine} className="h-3 w-3 text-emerald-500" />
      <span className="font-semibold text-emerald-600 dark:text-emerald-400">
        +{stats.todayVisits} Hari Ini
      </span>
    </div>
  );
}
