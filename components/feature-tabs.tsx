"use client";

import { useEffect, useRef, useState, useMemo, type ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass, faCheck, faCopy } from "@fortawesome/free-solid-svg-icons";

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
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | "all">("all");
  const [copiedCommand, setCopiedCommand] = useState<string | null>(null);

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

  const copyToClipboard = (text: string) => {
    const rawCmd = text.split(" ")[0].replace(/[()]/g, "");

    const fallbackCopy = (content: string) => {
      try {
        const textArea = document.createElement("textarea");
        textArea.value = content;
        textArea.style.position = "fixed";
        textArea.style.top = "0";
        textArea.style.left = "0";
        textArea.style.width = "2em";
        textArea.style.height = "2em";
        textArea.style.padding = "0";
        textArea.style.border = "none";
        textArea.style.outline = "none";
        textArea.style.boxShadow = "none";
        textArea.style.background = "transparent";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        const successful = document.execCommand("copy");
        document.body.removeChild(textArea);
        if (successful) {
          setCopiedCommand(text);
          setTimeout(() => setCopiedCommand(null), 1800);
        }
      } catch (err) {
        console.warn("Clipboard copy fallback error:", err);
      }
    };

    if (
      typeof navigator !== "undefined" &&
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === "function"
    ) {
      navigator.clipboard
        .writeText(rawCmd)
        .then(() => {
          setCopiedCommand(text);
          setTimeout(() => setCopiedCommand(null), 1800);
        })
        .catch(() => {
          fallbackCopy(rawCmd);
        });
    } else {
      fallbackCopy(rawCmd);
    }
  };

  const totalCommands = categories.reduce(
    (count, category) => count + category.items.length,
    0,
  );

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return categories
      .filter((cat) => (selectedCategory === "all" ? true : cat.id === selectedCategory))
      .map((cat) => {
        if (!query) return cat;

        const filteredItems = cat.items.filter(
          (item) =>
            item.command.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query),
        );

        return {
          ...cat,
          items: filteredItems,
        };
      })
      .filter((cat) => cat.items.length > 0);
  }, [categories, searchQuery, selectedCategory]);

  const motionState = reducedMotion
    ? "reduced"
    : hasRevealed
      ? "visible"
      : "hidden";

  return (
    <motion.section
      id="features"
      ref={sectionRef}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
      className="w-full"
    >
      <div className="flex flex-col gap-6">
        <div className="max-w-4xl">
          <h2 className="text-pretty text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            Daftar Perintah & Fitur JzProxy
          </h2>
          <p className="mt-3 text-base font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">
            Seluruh fitur dan shortcut JzProxy dirangkum dalam satu dialog in-game Growtopia interaktif.
            Gunakan kotak pencarian atau filter kategori di bawah untuk menemukan command secara cepat.
          </p>
        </div>

        <div data-motion={motionState} className="command-dialog-reveal">
          <div
            data-ui="gt-dialog"
            className="font-dialog-custom rounded-[1rem] border-[4px] border-[#6da2ad] bg-[#305b75] text-white shadow-[4px_4px_0_#000]"
          >
            {/* Dialog Header */}
            <div className="border-b border-[#6da2ad]/40 px-4 pb-3 pt-4 sm:px-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex min-w-0 items-center gap-2">
                    <Image
                      src="/cblack.png"
                      alt=""
                      width={18}
                      height={18}
                      className="pixelated h-[1.15rem] w-[1.15rem] shrink-0 self-center object-contain drop-shadow-[2px_2px_0_#000]"
                    />
                    <h3
                      className="truncate text-lg font-semibold leading-none drop-shadow-[2px_2px_0_#000] sm:text-xl"
                      style={{ color: gtColors.e }}
                    >
                      JzProxy Commands Menu
                    </h3>
                  </div>

                  {/* In-Dialog Official Banner */}
                  <div className="mt-3 overflow-hidden rounded-lg border-[3px] border-[#6da2ad] bg-[#223f51] shadow-[2px_2px_0_#000]">
                    <Image
                      src="/banner/JzProxy_Banner.png"
                      alt="JzProxy Commands Menu Banner"
                      width={1200}
                      height={514}
                      sizes="(max-width: 1280px) 100vw, 1100px"
                      className="h-auto w-full object-contain"
                      priority
                    />
                  </div>

                  <p className="mt-3 text-sm sm:text-base">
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
                    className="mt-2 max-w-3xl text-xs leading-5 drop-shadow-[1px_1px_0_#000] sm:text-sm"
                    style={{ color: gtColors["7"] }}
                  >
                    This menu is auto-generated from command map. Any command update will be shown here automatically.
                  </p>
                </div>

                <div className="shrink-0 rounded-md border-[3px] border-[#6da2ad] bg-[#274b61] px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#d7edf4] shadow-[2px_2px_0_#000]">
                  {totalCommands} Commands
                </div>
              </div>

              {/* In-Game Balance Overview */}
              <div className="mt-3 rounded-xl border-[3px] border-[#6da2ad] bg-[#274b61] px-3 py-2.5 shadow-[2px_2px_0_#000] sm:px-4">
                <div className="flex items-center gap-2">
                  <Image
                    src="/cwl.png"
                    alt=""
                    width={18}
                    height={18}
                    className="pixelated h-[1.1rem] w-[1.1rem] object-contain drop-shadow-[2px_2px_0_#000]"
                  />
                  <p
                    className="text-sm font-semibold drop-shadow-[2px_2px_0_#000]"
                    style={{ color: gtColors["3"] }}
                  >
                    Balance Overview:
                  </p>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed sm:text-base">
                  <span className="drop-shadow-[2px_2px_0_#000]" style={{ color: gtColors.b }}>BLACK: </span>
                  <span className="drop-shadow-[2px_2px_0_#000]" style={{ color: gtColors.b }}>100 </span>
                  <span className="drop-shadow-[2px_2px_0_#000]" style={{ color: gtColors.e }}>BGL: </span>
                  <span className="drop-shadow-[2px_2px_0_#000]" style={{ color: gtColors.e }}>50 </span>
                  <span className="drop-shadow-[2px_2px_0_#000]" style={{ color: gtColors["1"] }}>DL: </span>
                  <span className="drop-shadow-[2px_2px_0_#000]" style={{ color: gtColors["1"] }}>50 </span>
                  <span className="drop-shadow-[2px_2px_0_#000]" style={{ color: gtColors["9"] }}>WL: </span>
                  <span className="drop-shadow-[2px_2px_0_#000]" style={{ color: gtColors["9"] }}>0</span>
                </p>
              </div>

              {/* Interactive In-Game Search Bar */}
              <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <FontAwesomeIcon
                    icon={faMagnifyingGlass}
                    className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#adf4ff] drop-shadow-[1px_1px_0_#000]"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search command or keyword (contoh: /tp, drop, bgl, casino)..."
                    className="w-full rounded-lg border-[3px] border-[#6da2ad] bg-[#223f51] py-1.5 pl-9 pr-3 text-sm text-white placeholder-[#8dc1cb] shadow-[2px_2px_0_#000] focus:border-[#adf4ff] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                  <button
                    type="button"
                    onClick={() => setSelectedCategory("all")}
                    className={`rounded-md border-[2px] px-2.5 py-1 text-xs font-semibold shadow-[1px_1px_0_#000] transition ${
                      selectedCategory === "all"
                        ? "border-[#adf4ff] bg-[#274b61] text-[#adf4ff]"
                        : "border-[#6da2ad] bg-[#223f51] text-[#d7edf4] hover:bg-[#274b61]"
                    }`}
                  >
                    All
                  </button>
                  {categories.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedCategory(c.id)}
                      className={`rounded-md border-[2px] px-2.5 py-1 text-xs font-semibold shadow-[1px_1px_0_#000] transition ${
                        selectedCategory === c.id
                          ? "border-[#adf4ff] bg-[#274b61] text-[#adf4ff]"
                          : "border-[#6da2ad] bg-[#223f51] text-[#d7edf4] hover:bg-[#274b61]"
                      }`}
                      style={{
                        color: selectedCategory === c.id ? categoryColors[c.id] : undefined,
                      }}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Scrollable Command List */}
            <div className="command-dialog-scroll max-h-[30rem] overflow-y-auto px-4 py-4 sm:max-h-[36rem] sm:px-6 sm:py-5">
              {filteredCategories.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-base font-semibold drop-shadow-[2px_2px_0_#000]" style={{ color: gtColors["4"] }}>
                    Perintah tidak ditemukan
                  </p>
                  <p className="mt-1 text-xs text-[#d7edf4] drop-shadow-[1px_1px_0_#000]">
                    Coba kata kunci lain atau pilih kategori &quot;All&quot;.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {filteredCategories.map((category) => (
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
                            className="pixelated h-[1.15rem] w-[1.15rem] object-contain drop-shadow-[2px_2px_0_#000]"
                          />
                          <h4
                            className="text-base font-semibold sm:text-lg"
                            style={{
                              color: categoryColors[category.id] ?? gtColors["7"],
                            }}
                          >
                            {category.label}
                          </h4>
                        </div>
                        <span className="rounded-md border-[3px] border-[#6da2ad] bg-[#274b61] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#d7edf4] shadow-[2px_2px_0_#000] sm:text-[11px]">
                          {category.items.length} items
                        </span>
                      </div>

                      <ul className="mt-3 space-y-2 text-sm leading-relaxed sm:text-[15px]">
                        {category.items.map((item) => (
                          <li
                            key={`${category.id}-${item.command}`}
                            className="group flex flex-wrap items-center justify-between gap-2 rounded px-1.5 py-1 text-[#f5fbff] transition hover:bg-[#274b61]/60"
                          >
                            <div className="min-w-0 flex-1">
                              <span className="font-semibold">
                                {renderCommandText(item.command)}
                              </span>{" "}
                              <span style={{ color: gtColors["7"] }}>
                                {item.description}
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => copyToClipboard(item.command)}
                              className="inline-flex items-center gap-1.5 rounded border border-[#6da2ad] bg-[#223f51] px-2 py-0.5 text-[11px] font-medium text-[#d7edf4] opacity-80 shadow-[1px_1px_0_#000] transition group-hover:opacity-100 hover:bg-[#274b61]"
                              title="Copy command"
                            >
                              <FontAwesomeIcon
                                icon={copiedCommand === item.command ? faCheck : faCopy}
                                className={`h-2.5 w-2.5 ${
                                  copiedCommand === item.command ? "text-emerald-300" : "text-[#adf4ff]"
                                }`}
                              />
                              <span>
                                {copiedCommand === item.command ? "Copied" : "Copy"}
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
