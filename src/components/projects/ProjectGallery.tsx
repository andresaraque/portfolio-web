"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import type { Project } from "@/content/projects";

type GalleryCopy = {
  alt: string;
  caption: string;
};

type ProjectGalleryProps = {
  project: Project;
};

export function ProjectGallery({ project }: ProjectGalleryProps) {
  const t = useTranslations("project");
  const slides = t.raw(`${project.slug}.gallery`) as GalleryCopy[];
  const items = project.gallery ?? [];
  const trackRef = useRef<HTMLUListElement>(null);
  const programmaticScroll = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const total = items.length;

  const scrollToIndex = useCallback((index: number) => {
    const track = trackRef.current;
    const slide = track?.children[index] as HTMLElement | undefined;
    if (!track || !slide) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    programmaticScroll.current = true;
    setActiveIndex(index);
    track.scrollTo({
      left: slide.offsetLeft - track.offsetLeft,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let frame = 0;
    const syncActiveIndex = () => {
      frame = 0;
      let closest = 0;
      let smallestDistance = Number.POSITIVE_INFINITY;
      Array.from(track.children).forEach((child, index) => {
        const distance = Math.abs(
          (child as HTMLElement).offsetLeft - track.scrollLeft,
        );
        if (distance < smallestDistance) {
          smallestDistance = distance;
          closest = index;
        }
      });
      setActiveIndex((current) => (current === closest ? current : closest));
    };

    const onScroll = () => {
      if (programmaticScroll.current || frame !== 0) return;
      frame = window.requestAnimationFrame(syncActiveIndex);
    };

    const onScrollEnd = () => {
      programmaticScroll.current = false;
      syncActiveIndex();
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("scrollend", onScrollEnd);
    return () => {
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("scrollend", onScrollEnd);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, [total]);

  if (total === 0) return null;

  const status = t("common.slideStatus", {
    current: activeIndex + 1,
    total,
  });

  return (
    <section
      aria-roledescription="carousel"
      aria-label={t("common.gallery")}
      className="mt-12"
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          scrollToIndex(Math.min(activeIndex + 1, total - 1));
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          scrollToIndex(Math.max(activeIndex - 1, 0));
        }
      }}
    >
      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="text-sm font-medium text-muted" aria-live="polite">
          {status}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-fg hover:border-accent hover:text-accent disabled:opacity-40"
            aria-label={t("common.previousSlide")}
            disabled={activeIndex === 0}
            onClick={() => scrollToIndex(activeIndex - 1)}
          >
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </button>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-fg hover:border-accent hover:text-accent disabled:opacity-40"
            aria-label={t("common.nextSlide")}
            disabled={activeIndex === total - 1}
            onClick={() => scrollToIndex(activeIndex + 1)}
          >
            <ChevronRight className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </div>

      <ul
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 motion-reduce:scroll-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, index) => {
          const copy = slides[index];
          const isLandscape = item.width > item.height;
          return (
            <li
              key={item.src}
              data-index={index}
              className={
                isLandscape
                  ? "w-[92%] shrink-0 snap-start lg:w-[72%]"
                  : "w-[82%] shrink-0 snap-start lg:w-[40%]"
              }
              aria-roledescription="slide"
              aria-label={t("common.slideStatus", {
                current: index + 1,
                total,
              })}
            >
              <div className="mx-auto w-fit max-w-full rounded-[1.75rem] border border-border bg-bg-elevated p-2">
                <Image
                  src={item.src}
                  alt={copy?.alt ?? ""}
                  width={item.width}
                  height={item.height}
                  sizes={
                    isLandscape
                      ? "(max-width: 1024px) 90vw, 720px"
                      : "(max-width: 1024px) 80vw, 320px"
                  }
                  fetchPriority={index === 0 ? "high" : undefined}
                  className="h-auto max-h-[70vh] w-auto max-w-full rounded-[1.25rem]"
                />
              </div>
              {copy?.caption ? (
                <p
                  className={`mx-auto mt-3 text-center text-sm leading-relaxed text-muted ${
                    isLandscape ? "max-w-xl" : "max-w-xs"
                  }`}
                >
                  {copy.caption}
                </p>
              ) : null}
            </li>
          );
        })}
      </ul>

      <div className="mt-4 flex justify-center gap-2">
        {items.map((item, index) => (
          <button
            key={item.src}
            type="button"
            aria-label={t("common.slideStatus", {
              current: index + 1,
              total,
            })}
            aria-current={index === activeIndex ? "true" : undefined}
            className={`h-2.5 rounded-full transition-[width] ${
              index === activeIndex ? "w-6 bg-accent" : "w-2.5 bg-border"
            }`}
            onClick={() => scrollToIndex(index)}
          />
        ))}
      </div>
    </section>
  );
}
