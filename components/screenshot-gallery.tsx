"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";

import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/data/site";

const screenshotEntries = [
  {
    src: "/screenshot/jzproxy-main-dialog.png",
  },
  {
    src: "/screenshot/jzproxy-setrbt.png",
  },
  {
    src: "/screenshot/jzproxy-teleport-settings.png",
  },
] as const;

type RectBounds = {
  height: number;
  left: number;
  top: number;
  width: number;
};

type LightboxState = {
  index: number;
  phase: "opening" | "open" | "closing";
  sourceRect: RectBounds;
  targetRect: RectBounds;
};

type ScreenshotCardProps = {
  description: string;
  index: number;
  onOpen: (index: number) => void;
  registerTrigger: (index: number, node: HTMLButtonElement | null) => void;
  src: string;
  title: string;
};

function toRectBounds(rect: DOMRect): RectBounds {
  return {
    top: rect.top,
    left: rect.left,
    width: rect.width,
    height: rect.height,
  };
}

function computeDialogRect(): RectBounds {
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const margin = viewportWidth < 640 ? 16 : 28;
  const dialogChrome = viewportWidth < 640 ? 148 : 168;
  const screenshotAspect = 1024 / 672;

  const maxWidth = Math.min(viewportWidth - margin * 2, 1080);
  const maxHeight = viewportHeight - margin * 2;
  const maxImageHeight = Math.max(240, maxHeight - dialogChrome);

  let imageWidth = maxWidth;
  let imageHeight = imageWidth / screenshotAspect;

  if (imageHeight > maxImageHeight) {
    imageHeight = maxImageHeight;
    imageWidth = imageHeight * screenshotAspect;
  }

  const dialogWidth = imageWidth;
  const dialogHeight = imageHeight + dialogChrome;

  return {
    width: dialogWidth,
    height: dialogHeight,
    left: (viewportWidth - dialogWidth) / 2,
    top: Math.max(margin, (viewportHeight - dialogHeight) / 2),
  };
}

function getDialogTransform(
  sourceRect: RectBounds,
  targetRect: RectBounds,
): string {
  const sourceCenterX = sourceRect.left + sourceRect.width / 2;
  const sourceCenterY = sourceRect.top + sourceRect.height / 2;
  const targetCenterX = targetRect.left + targetRect.width / 2;
  const targetCenterY = targetRect.top + targetRect.height / 2;

  const translateX = sourceCenterX - targetCenterX;
  const translateY = sourceCenterY - targetCenterY;
  const scaleX = sourceRect.width / targetRect.width;
  const scaleY = sourceRect.height / targetRect.height;

  return `translate(${translateX}px, ${translateY}px) scale(${scaleX}, ${scaleY})`;
}

function ScreenshotCard({
  description,
  index,
  onOpen,
  registerTrigger,
  src,
  title,
}: ScreenshotCardProps) {
  const [hasImageError, setHasImageError] = useState(false);

  return (
    <article className="rounded-2xl border border-zinc-800 bg-zinc-950/78 p-4 sm:p-5">
      <div className="font-dialog-custom rounded-[1rem] border-[4px] border-[#6da2ad] bg-[#305b75] text-white shadow-[4px_4px_0_#000]">
        <div className="flex items-start justify-between gap-3 border-b border-[#6da2ad]/40 px-3 pb-3 pt-3 sm:px-4">
          <div className="flex min-w-0 items-start gap-2">
            <Image
              src="/cblack.png"
              alt=""
              width={18}
              height={18}
              className="mt-0.5 h-[1.15rem] w-[1.15rem] shrink-0 object-contain drop-shadow-[2px_2px_0_#000]"
            />
            <div className="min-w-0">
              <h3 className="truncate text-sm font-semibold leading-none drop-shadow-[2px_2px_0_#000] sm:text-base">
                {title}
              </h3>
              <p className="mt-1.5 text-[10px] uppercase tracking-[0.18em] text-[#d7edf4] drop-shadow-[1px_1px_0_#000] sm:text-[11px]">
                Screenshot {index + 1}
              </p>
            </div>
          </div>
        </div>

        <div className="px-3 py-3 sm:px-4 sm:py-4">
          <div className="rounded-xl border-[3px] border-[#6da2ad] bg-[#274b61] p-3 shadow-[2px_2px_0_#000]">
            <div className="overflow-hidden rounded-lg border-[3px] border-[#7db9c5] bg-[#223f51]">
              {!hasImageError ? (
                <button
                  ref={(node) => registerTrigger(index, node)}
                  type="button"
                  onClick={() => onOpen(index)}
                  className="block w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#adf4ff]"
                  aria-label={`Open screenshot ${index + 1}: ${title}`}
                >
                  <Image
                    src={src}
                    alt={title}
                    width={1024}
                    height={672}
                    sizes="(min-width: 1280px) 360px, (min-width: 768px) 50vw, 100vw"
                    className="h-auto w-full object-cover transition duration-300 hover:scale-[1.01]"
                    onError={() => setHasImageError(true)}
                  />
                </button>
              ) : (
                <div className="aspect-[16/11] px-4 py-5">
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#d7edf4] drop-shadow-[2px_2px_0_#000] sm:text-xs">
                      Screenshot siap dipasang
                    </p>
                    <p className="mt-3 max-w-[18rem] text-xs leading-6 text-[#e6f8ff] drop-shadow-[1px_1px_0_#000] sm:text-sm">
                      Taruh file di
                      <br />
                      <span className="text-[#adf4ff]">{src}</span>
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <p className="mt-4 text-sm leading-7 text-zinc-400">{description}</p>
    </article>
  );
}

export function ScreenshotGallery() {
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      setReducedMotion(mediaQuery.matches);
    };

    syncMotion();
    mediaQuery.addEventListener("change", syncMotion);

    return () => {
      mediaQuery.removeEventListener("change", syncMotion);
    };
  }, []);

  useEffect(() => {
    if (!lightbox) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightbox((current) =>
          current ? { ...current, phase: "closing" } : current,
        );
      }
    };

    const onResize = () => {
      setLightbox((current) =>
        current
          ? {
              ...current,
              targetRect: computeDialogRect(),
            }
          : current,
      );
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [lightbox]);

  useEffect(() => {
    if (!lightbox || lightbox.phase !== "closing") {
      return;
    }

    const timeout = window.setTimeout(() => {
      setLightbox(null);
    }, reducedMotion ? 50 : 340);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [lightbox, reducedMotion]);

  const openLightbox = (index: number) => {
    const trigger = triggerRefs.current[index];

    if (!trigger) {
      return;
    }

    const sourceRect = toRectBounds(trigger.getBoundingClientRect());
    const targetRect = computeDialogRect();

    if (reducedMotion) {
      setLightbox({
        index,
        sourceRect,
        targetRect,
        phase: "open",
      });
      return;
    }

    setLightbox({
      index,
      sourceRect,
      targetRect,
      phase: "opening",
    });

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setLightbox((current) =>
          current && current.index === index
            ? { ...current, phase: "open" }
            : current,
        );
      });
    });
  };

  const closeLightbox = () => {
    setLightbox((current) =>
      current
        ? {
            ...current,
            phase: "closing",
          }
        : current,
    );
  };

  const activeScreenshot =
    lightbox !== null ? screenshotEntries[lightbox.index] : null;
  const activeMeta =
    lightbox !== null ? siteConfig.screenshotPlaceholders[lightbox.index] : null;

  const dialogStyle: CSSProperties | undefined =
    lightbox !== null
      ? {
          top: `${lightbox.targetRect.top}px`,
          left: `${lightbox.targetRect.left}px`,
          width: `${lightbox.targetRect.width}px`,
          height: `${lightbox.targetRect.height}px`,
          transform:
            lightbox.phase === "open" || reducedMotion
              ? "translate(0px, 0px) scale(1, 1)"
              : getDialogTransform(lightbox.sourceRect, lightbox.targetRect),
        }
      : undefined;

  return (
    <section
      id="screenshots"
      className="section-shell px-5 py-7 sm:px-8 sm:py-8"
    >
      <SectionHeading
        eyebrow="Screenshot JzProxy"
        title="Tiga screenshot utama sekarang sudah disiapkan sesuai flow JzProxy."
        description="Section ini dipakai untuk menampilkan halaman utama JzProxy, pengaturan rainbow text, dan teleport settings. Klik screenshot untuk membuka preview besar dengan transisi yang langsung menarik dari posisi card-nya."
      />

      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {siteConfig.screenshotPlaceholders.map((item, index) => (
          <ScreenshotCard
            key={item.title}
            title={item.title}
            description={item.description}
            index={index}
            src={screenshotEntries[index].src}
            onOpen={openLightbox}
            registerTrigger={(entryIndex, node) => {
              triggerRefs.current[entryIndex] = node;
            }}
          />
        ))}
      </div>

      {lightbox && activeScreenshot && activeMeta ? (
        <div
          data-state={lightbox.phase}
          className="screenshot-lightbox fixed inset-0 z-[120] p-4 sm:p-6"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeLightbox();
            }
          }}
        >
          <div className="screenshot-lightbox-backdrop absolute inset-0 bg-black/72" />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="screenshot-lightbox-title"
            className="screenshot-lightbox-dialog font-dialog-custom fixed overflow-hidden rounded-[1rem] border-[4px] border-[#6da2ad] bg-[#305b75] text-white shadow-[4px_4px_0_#000]"
            style={dialogStyle}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#6da2ad]/40 px-4 pb-3 pt-4 sm:px-5">
              <div className="flex min-w-0 items-start gap-2">
                <Image
                  src="/cblack.png"
                  alt=""
                  width={18}
                  height={18}
                  className="mt-0.5 h-[1.15rem] w-[1.15rem] shrink-0 object-contain drop-shadow-[2px_2px_0_#000]"
                />
                <div className="min-w-0">
                  <h3
                    id="screenshot-lightbox-title"
                    className="truncate text-base font-semibold leading-none drop-shadow-[2px_2px_0_#000] sm:text-xl"
                  >
                    {activeMeta.title}
                  </h3>
                  <p className="mt-1.5 text-[10px] uppercase tracking-[0.18em] text-[#d7edf4] drop-shadow-[1px_1px_0_#000] sm:text-[11px]">
                    Full Screenshot Preview
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border-2 border-[#6da2ad] bg-[#2b526a] text-white transition hover:bg-[#274b61] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                aria-label="Close screenshot preview"
              >
                <FontAwesomeIcon icon={faXmark} className="h-4 w-4" />
              </button>
            </div>

            <div className="h-[calc(100%-4.75rem)] overflow-y-auto px-4 pb-4 pt-4 sm:px-5">
              <div className="rounded-xl border-[3px] border-[#6da2ad] bg-[#274b61] p-3 shadow-[2px_2px_0_#000]">
                <div className="overflow-hidden rounded-lg border-[3px] border-[#7db9c5] bg-[#223f51]">
                  <Image
                    src={activeScreenshot.src}
                    alt={activeMeta.title}
                    width={1024}
                    height={672}
                    sizes="(min-width: 1024px) 900px, 92vw"
                    className="h-auto w-full object-contain"
                  />
                </div>
              </div>

              <div className="mt-4 rounded-lg border-[3px] border-[#6da2ad] bg-[#274b61] p-3 shadow-[2px_2px_0_#000]">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#d7edf4] drop-shadow-[2px_2px_0_#000] sm:text-xs">
                  Screenshot Details
                </p>
                <p className="mt-2 text-sm leading-7 drop-shadow-[2px_2px_0_#000]">
                  {activeMeta.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
