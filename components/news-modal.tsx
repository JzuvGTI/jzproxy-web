"use client";

import {
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type MutableRefObject,
  type ReactNode,
  type SetStateAction,
} from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

import { siteConfig } from "@/data/site";
import { formatDate } from "@/lib/format";
import type { NewsItem } from "@/data/types";

const STORAGE_KEY = "jzproxy-news-seen";

type ModalState = "hidden" | "opening" | "open" | "closing";

type NewsModalProps = {
  items: NewsItem[];
  children: (controls: { openModal: () => void }) => ReactNode;
};

type DetailRow = {
  label: string;
  value: string;
  tone?: "action";
};

function clearCloseTimer(closeTimerRef: MutableRefObject<number | null>) {
  if (closeTimerRef.current !== null) {
    window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = null;
  }
}

function openSheet(setModalState: Dispatch<SetStateAction<ModalState>>) {
  setModalState("opening");
  requestAnimationFrame(() => {
    setModalState("open");
  });
}

function closeSheet(
  closeTimerRef: MutableRefObject<number | null>,
  setModalState: Dispatch<SetStateAction<ModalState>>,
  reducedMotion: boolean,
) {
  clearCloseTimer(closeTimerRef);
  window.sessionStorage.setItem(STORAGE_KEY, "true");
  setModalState("closing");
  closeTimerRef.current = window.setTimeout(() => {
    setModalState("hidden");
  }, reducedMotion ? 80 : 430);
}

export function NewsModal({ items, children }: NewsModalProps) {
  const [modalState, setModalState] = useState<ModalState>("hidden");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const closeTimerRef = useRef<number | null>(null);

  const openModal = () => openSheet(setModalState);

  const closeModal = () => {
    closeSheet(closeTimerRef, setModalState, reducedMotion);
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(mediaQuery.matches);

    syncMotion();
    mediaQuery.addEventListener("change", syncMotion);

    if (!window.sessionStorage.getItem(STORAGE_KEY)) {
      window.sessionStorage.setItem(STORAGE_KEY, "true");
      const timer = window.setTimeout(() => {
        clearCloseTimer(closeTimerRef);
        openSheet(setModalState);
      }, 280);

      return () => {
        mediaQuery.removeEventListener("change", syncMotion);
        window.clearTimeout(timer);
        clearCloseTimer(closeTimerRef);
      };
    }

    return () => {
      mediaQuery.removeEventListener("change", syncMotion);
      clearCloseTimer(closeTimerRef);
    };
  }, []);

  useEffect(() => {
    if (modalState === "hidden") {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [modalState]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && modalState !== "hidden") {
        closeSheet(closeTimerRef, setModalState, reducedMotion);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalState, reducedMotion]);

  if (!items.length) {
    return <>{children({ openModal })}</>;
  }

  const activeItem = items[currentIndex];
  const visible = modalState !== "hidden";
  const activeStep = currentIndex + 1;
  const detailRows: DetailRow[] = [
    { label: "Title", value: activeItem.title || "No Title" },
    { label: "Category", value: activeItem.tag },
    { label: "Published", value: formatDate(activeItem.publishedAt) },
    { label: "Scope", value: "CreativePS.eu only" },
    {
      label: "Platforms",
      value: siteConfig.supportPlatforms.join(" / "),
    },
    {
      label: "Status",
      value: `${activeStep} dari ${items.length}`,
      tone: "action",
    },
  ];

  const handleOk = () => {
    if (currentIndex < items.length - 1) {
      setCurrentIndex((current) => current + 1);
      return;
    }

    closeModal();
  };

  return (
    <>
      {children({ openModal })}
      {visible ? (
        <div
          data-state={modalState}
          className="news-overlay fixed inset-0 z-[110] flex items-center justify-center bg-black/60 px-4 py-6 sm:px-6"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeModal();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="news-modal-title"
            data-state={modalState}
            className="news-sheet font-dialog-custom w-full max-w-[36rem]"
          >
            <div className="news-sheet-clip">
              <div
                data-ui="gt-dialog"
                className="news-sheet-surface flex max-h-[calc(100dvh-3rem)] flex-col overflow-hidden rounded-[1rem] border-[4px] border-[#6da2ad] bg-[#305b75] text-white shadow-[4px_4px_0_#000]"
              >
                <div className="flex items-center justify-between gap-3 border-b border-[#6da2ad]/40 px-4 pb-3 pt-4 sm:px-6">
                  <div className="min-w-0">
                    <h2
                      id="news-modal-title"
                      className="truncate text-lg font-semibold drop-shadow-[2px_2px_0_#000]"
                    >
                      News Update
                    </h2>
                    <p className="mt-1 text-xs uppercase tracking-[0.24em] text-[#d7edf4] drop-shadow-[1px_1px_0_#000]">
                      {siteConfig.shortName}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md border-[3px] border-[#6da2ad] bg-[#274b61] px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d7edf4] shadow-[2px_2px_0_#000]">
                      {activeStep} / {items.length}
                    </span>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md border-2 border-[#6da2ad] bg-[#2b526a] text-white transition hover:bg-[#274b61] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                      aria-label="Close news dialog"
                    >
                      <FontAwesomeIcon icon={faXmark} className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="news-scroll-area min-h-0 flex-1 overflow-y-auto px-4 pb-4 pt-4 sm:px-6 sm:pb-5">
                  <div className="rounded-xl border-[3px] border-[#6da2ad] bg-[#274b61] px-3 py-3 shadow-[2px_2px_0_#000]">
                    <div className="space-y-2 text-sm">
                      {detailRows.map((row) => (
                        <div
                          key={row.label}
                          className="flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-[#6da2ad]/35 pb-2 last:border-b-0 last:pb-0"
                        >
                          <span className="font-semibold drop-shadow-[2px_2px_0_#000]">
                            {row.label}:
                          </span>
                          {row.tone === "action" ? (
                            <span className="inline-flex min-h-8 items-center rounded-md border-[3px] border-[#6da2ad] bg-[#305b75] px-3 text-xs font-semibold text-[#e8f6fb] shadow-[2px_2px_0_#000]">
                              {row.value}
                            </span>
                          ) : (
                            <span className="drop-shadow-[2px_2px_0_#000]">
                              {row.value}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 rounded-lg border-[3px] border-[#6da2ad] bg-[#274b61] p-3 shadow-[2px_2px_0_#000]">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#d7edf4] drop-shadow-[2px_2px_0_#000]">
                      Ringkasan
                    </h3>
                    <p className="mt-2 text-sm leading-6 drop-shadow-[2px_2px_0_#000]">
                      {activeItem.body}
                    </p>
                  </div>

                  <div className="mt-4 rounded-lg border-[3px] border-[#6da2ad] bg-[#274b61] p-3 shadow-[2px_2px_0_#000]">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#d7edf4] drop-shadow-[2px_2px_0_#000]">
                      Catatan
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#f2fbff] drop-shadow-[2px_2px_0_#000]">
                      Popup ini muncul sebagai update singkat saat user pertama kali masuk. Jika isi news lebih panjang, area tengah akan otomatis bisa discroll tanpa merusak layout mobile maupun desktop.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap justify-start gap-3 border-t border-[#6da2ad]/40 px-4 py-4 sm:px-6">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="min-h-11 min-w-[7rem] rounded-lg border-[4px] border-yellow-600 bg-yellow-500 px-4 py-2 text-sm font-semibold text-white shadow-[2px_2px_0_#000] transition hover:bg-yellow-600"
                  >
                    <span className="drop-shadow-[2px_2px_0_#000]">Close</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleOk}
                    className="min-h-11 min-w-[7rem] rounded-lg border-[4px] border-[#6da2ad] bg-[#305b75] px-4 py-2 text-sm font-semibold text-white shadow-[2px_2px_0_#000] transition hover:bg-[#2a4f67]"
                  >
                    <span className="drop-shadow-[2px_2px_0_#000]">Okey</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
