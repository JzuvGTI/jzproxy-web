"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import Image from "next/image";

import type { FeatureCategory } from "@/data/types";

type FeatureTabsProps = {
  categories: FeatureCategory[];
};

const gtColors = {
  "1": "#adf4ff",
  "2": "#49fc00",
  "3": "#bfdaff",
  "4": "#ff271d",
  "5": "#ebb7ff",
  "6": "#ffca6f",
  "7": "#e6e6e6",
  "9": "#ffee7d",
  b: "#000000",
  c: "#50ffff",
  e: "#19b9ff",
} as const;

const categoryColors: Record<string, string> = {
  drop: gtColors["2"],
  trade: gtColors["2"],
  conversion: gtColors["4"],
  automation: gtColors["9"],
  casino: gtColors["6"],
  wrench: gtColors.e,
  utility: gtColors["1"],
  chat: gtColors.c,
  teleport: gtColors["5"],
};

function renderCommandText(command: string): ReactNode {
  return command.split(/(\([^()]+\))/g).map((segment, index) => {
    if (!segment) {
      return null;
    }

    const isAlias = /^\([^()]+\)$/.test(segment);
    return (
      <span
        key={`${segment}-${index}`}
        style={{ color: isAlias ? gtColors["6"] : gtColors.e }}
      >
        {segment}
      </span>
    );
  });
}

export function FeatureTabs({ categories }: FeatureTabsProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasRevealed, setHasRevealed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      const prefersReducedMotion = mediaQuery.matches;
      setReducedMotion(prefersReducedMotion);

      if (prefersReducedMotion) {
        setHasRevealed(true);
      }
    };

    syncMotion();
    mediaQuery.addEventListener("change", syncMotion);

    return () => {
      mediaQuery.removeEventListener("change", syncMotion);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion || hasRevealed || !sectionRef.current) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      const frame = window.requestAnimationFrame(() => {
        setHasRevealed(true);
      });

      return () => {
        window.cancelAnimationFrame(frame);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasRevealed(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.18,
      },
    );

    observer.observe(sectionRef.current);

    return () => {
      observer.disconnect();
    };
  }, [hasRevealed, reducedMotion]);

  const totalCommands = categories.reduce(
    (count, category) => count + category.items.length,
    0,
  );

  const motionState = reducedMotion
    ? "reduced"
    : hasRevealed
      ? "visible"
      : "hidden";

  return (
    <section
      id="features"
      ref={sectionRef}
      className="section-shell px-5 py-7 sm:px-8 sm:py-8"
    >
      <div className="flex flex-col gap-8">
        <div className="max-w-4xl">
          <p className="section-kicker">Feature Proxy</p>
          <h2 className="mt-4 text-pretty text-3xl font-semibold text-zinc-100 sm:text-4xl">
            Command list sekarang tampil sebagai satu dialog ingame yang panjang
            ke bawah.
          </h2>
          <p className="mt-4 text-base leading-8 text-zinc-400">
            Semua command tetap dikelompokkan per kategori, tetapi tidak lagi
            memakai card per item atau tab selector. Fokusnya sekarang satu
            panel dialog yang lebih mirip menu ingame JzProxy dan tetap nyaman
            discroll di mobile maupun desktop.
          </p>
        </div>

        <div data-motion={motionState} className="command-dialog-reveal">
          <div className="font-dialog-custom rounded-[1rem] border-[4px] border-[#6da2ad] bg-[#305b75] text-white shadow-[4px_4px_0_#000]">
            <div className="border-b border-[#6da2ad]/40 px-4 pb-3 pt-4 sm:px-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex min-w-0 items-center gap-2">
                    <Image
                      src="/cblack.png"
                      alt=""
                      width={18}
                      height={18}
                      className="h-[1.15rem] w-[1.15rem] shrink-0 self-center object-contain drop-shadow-[2px_2px_0_#000]"
                    />
                    <h2
                      className="truncate text-lg font-semibold leading-none drop-shadow-[2px_2px_0_#000] sm:text-xl"
                      style={{ color: gtColors.e }}
                    >
                      JzProxy Commands Menu
                    </h2>
                  </div>
                  <p className="mt-2 text-sm sm:text-base">
                    <span
                      className="drop-shadow-[2px_2px_0_#000]"
                      style={{ color: gtColors["9"] }}
                    >
                      Welcome,
                    </span>{" "}
                    <span
                      className="font-semibold drop-shadow-[2px_2px_0_#000]"
                      style={{ color: gtColors["2"] }}
                    >
                      ExJZV
                    </span>{" "}
                    <span
                      className="drop-shadow-[2px_2px_0_#000]"
                      style={{ color: gtColors.b }}
                    >
                      UserID: 30274
                    </span>
                  </p>
                  <p
                    className="mt-3 max-w-3xl text-xs leading-6 drop-shadow-[1px_1px_0_#000] sm:text-sm"
                    style={{ color: gtColors["7"] }}
                  >
                    This menu is auto-generated from command map. Any command
                    update will be shown here automatically.
                  </p>
                </div>

                <div className="shrink-0 rounded-md border-[3px] border-[#6da2ad] bg-[#274b61] px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#d7edf4] shadow-[2px_2px_0_#000]">
                  {totalCommands} Commands
                </div>
              </div>

              <div className="mt-4 rounded-xl border-[3px] border-[#6da2ad] bg-[#274b61] px-3 py-3 shadow-[2px_2px_0_#000] sm:px-4">
                <div className="flex items-center gap-2">
                  <Image
                    src="/cwl.png"
                    alt=""
                    width={18}
                    height={18}
                    className="h-[1.1rem] w-[1.1rem] object-contain drop-shadow-[2px_2px_0_#000]"
                  />
                  <p
                    className="text-sm font-semibold drop-shadow-[2px_2px_0_#000]"
                    style={{ color: gtColors["3"] }}
                  >
                    Balance Overview:
                  </p>
                </div>
                <p className="mt-2 text-sm leading-7 sm:text-base">
                  <span
                    className="drop-shadow-[2px_2px_0_#000]"
                    style={{ color: gtColors.b }}
                  >
                    BLACK:
                  </span>{" "}
                  <span
                    className="drop-shadow-[2px_2px_0_#000]"
                    style={{ color: gtColors.b }}
                  >
                    100
                  </span>{" "}
                  <span
                    className="drop-shadow-[2px_2px_0_#000]"
                    style={{ color: gtColors.e }}
                  >
                    BGL:
                  </span>{" "}
                  <span
                    className="drop-shadow-[2px_2px_0_#000]"
                    style={{ color: gtColors.e }}
                  >
                    50
                  </span>{" "}
                  <span
                    className="drop-shadow-[2px_2px_0_#000]"
                    style={{ color: gtColors["1"] }}
                  >
                    DL:
                  </span>{" "}
                  <span
                    className="drop-shadow-[2px_2px_0_#000]"
                    style={{ color: gtColors["1"] }}
                  >
                    50
                  </span>{" "}
                  <span
                    className="drop-shadow-[2px_2px_0_#000]"
                    style={{ color: gtColors["9"] }}
                  >
                    WL:
                  </span>{" "}
                  <span
                    className="drop-shadow-[2px_2px_0_#000]"
                    style={{ color: gtColors["9"] }}
                  >
                    0
                  </span>
                </p>
              </div>
            </div>

            <div className="command-dialog-scroll max-h-[30rem] overflow-y-auto px-4 py-4 sm:max-h-[36rem] sm:px-6 sm:py-5">
              <div className="space-y-6">
                {categories.map((category) => (
                  <section
                    key={category.id}
                    className="border-b border-[#6da2ad]/35 pb-5 last:border-b-0 last:pb-0"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <Image
                          src="/Book.png"
                          alt=""
                          width={18}
                          height={18}
                          className="h-[1.15rem] w-[1.15rem] object-contain drop-shadow-[2px_2px_0_#000]"
                        />
                        <h3
                          className="text-base font-semibold sm:text-lg"
                          style={{
                            color:
                              categoryColors[category.id] ?? gtColors["7"],
                          }}
                        >
                          {category.label}
                        </h3>
                      </div>
                      <span className="rounded-md border-[3px] border-[#6da2ad] bg-[#274b61] px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#d7edf4] shadow-[2px_2px_0_#000] sm:text-[11px]">
                        {category.items.length} items
                      </span>
                    </div>

                    <ul className="mt-3 space-y-2.5 text-sm leading-7 sm:text-[15px]">
                      {category.items.map((item) => (
                        <li
                          key={`${category.id}-${item.command}`}
                          className="break-words text-[#f5fbff]"
                        >
                          <span className="font-semibold">
                            {renderCommandText(item.command)}
                          </span>{" "}
                          <span style={{ color: gtColors["7"] }}>
                            {item.description}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
