"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "@/i18n/navigation";
import { HeroVideoBackground } from "./HeroVideoBackground";

type HeroParallaxProps = {
  youtubeId: string;
  poster: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaShop: string;
  ctaDealers: string;
  reserveEyebrow: string;
  reserveTitle: string;
  reserveBody: string;
  ctaReserve: string;
  scrollHint: string;
  sectionId?: string;
  ctaDealersHref?: string;
  startSeconds?: number;
  endSeconds?: number;
  titleLevel?: "h1" | "h2";
};

export function HeroParallax({
  youtubeId,
  poster,
  eyebrow,
  title,
  subtitle,
  ctaShop,
  ctaDealers,
  reserveEyebrow,
  reserveTitle,
  reserveBody,
  ctaReserve,
  scrollHint,
  sectionId,
  ctaDealersHref = "#activities",
  startSeconds,
  endSeconds,
  titleLevel = "h1",
}: HeroParallaxProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const TitleTag = titleLevel;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(mediaRef.current, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(contentRef.current, {
        yPercent: 32,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "60% top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id={sectionId}
      ref={sectionRef}
      className="relative min-h-[820px] overflow-hidden bg-stone sm:min-h-[800px] md:h-[calc(var(--vh,1vh)*95)] md:min-h-[680px]"
    >
      <div ref={mediaRef} className="absolute inset-0 will-change-transform scale-110">
        <HeroVideoBackground
          youtubeId={youtubeId}
          poster={poster}
          startSeconds={startSeconds}
          endSeconds={endSeconds}
        />
      </div>

      <div
        ref={contentRef}
        className="absolute inset-0 z-10"
      >
        <div className="mx-auto flex min-h-[820px] max-w-7xl flex-col justify-end px-5 pb-10 pt-24 sm:min-h-[800px] sm:pb-12 md:h-full md:min-h-0 md:px-10 md:pb-18 lg:px-12 lg:pb-20">
          <div className="grid gap-8 md:gap-10 lg:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.7fr)] lg:items-end">
            <div className="max-w-4xl">
              <p className="mb-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-signal md:mb-4 md:text-[0.72rem] md:tracking-[0.34em]">
                {eyebrow}
              </p>
              <TitleTag className="kinetic-heading font-display text-[clamp(2.9rem,12vw,4.25rem)] font-semibold uppercase leading-[0.92] tracking-[-0.03em] text-white [text-wrap:balance] md:text-[clamp(3.5rem,9vw,7.5rem)] md:leading-[0.9]">
                {title}
              </TitleTag>
              <p className="mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-white/82 md:mt-5 md:text-lg">
                {subtitle}
              </p>
              <div className="mt-7 flex flex-wrap gap-3 md:mt-8">
                <Link
                  href="/contacto"
                  className="inline-flex items-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:bg-signal hover:text-white md:px-6"
                  data-cursor="expand"
                  prefetch={false}
                >
                  {ctaShop}
                </Link>
                <a
                  href={ctaDealersHref}
                  className="inline-flex items-center rounded-full border border-white/45 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-ink md:px-6"
                  data-cursor="expand"
                >
                  {ctaDealers}
                </a>
              </div>
            </div>

            <div className="max-w-md border-t border-white/25 pt-6 lg:justify-self-end lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="text-[0.64rem] font-semibold uppercase tracking-[0.24em] text-white/55 md:text-[0.68rem] md:tracking-[0.34em]">
                {reserveEyebrow}
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.55rem,7vw,2.15rem)] font-semibold uppercase leading-[0.95] tracking-[-0.02em] text-white md:text-[clamp(1.8rem,3vw,2.6rem)] md:leading-[0.92]">
                {reserveTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/74 md:mt-4 md:text-base">
                {reserveBody}
              </p>
              <Link
                href="/contacto"
                className="mt-5 inline-flex items-center rounded-full bg-signal px-5 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-ink md:mt-6 md:px-6"
                data-cursor="expand"
                prefetch={false}
              >
                {ctaReserve}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <p className="absolute bottom-4 right-5 z-10 text-[10px] uppercase tracking-widest text-white/50 md:bottom-5 md:right-6 md:text-[11px] md:text-white/55">
        {scrollHint} ↓
      </p>
    </section>
  );
}
