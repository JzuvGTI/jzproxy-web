"use client";

import type { ReactNode } from "react";

import type { NewsItem } from "@/data/types";

import { NewsModal } from "@/components/news-modal";
import { SiteHeader } from "@/components/site-header";

type LandingShellProps = {
  children: ReactNode;
  newsItems: NewsItem[];
};

export function LandingShell({ children, newsItems }: LandingShellProps) {
  return (
    <div className="site-shell">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-lg focus:bg-blue-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to Main Content
      </a>
      <NewsModal items={newsItems}>
        {({ openModal }) => (
          <>
            <SiteHeader onOpenNews={openModal} />
            <main id="main-content">{children}</main>
          </>
        )}
      </NewsModal>
    </div>
  );
}
