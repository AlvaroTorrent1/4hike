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
}: HeroParallaxProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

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
      ref={sectionRef}
      className="relative h-[calc(var(--vh,1vh)*95)] min-h-[680px] overflow-hidden bg-stone"
    >
      <div ref={mediaRef} className="absolute inset-0 will-change-transform scale-110">
        <HeroVideoBackground youtubeId={youtubeId} poster={poster} />
      </div>

      <div
        ref={contentRef}
        className="absolute inset-0 z-10"
      >
        <div className="mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-16 md:px-10 md:pb-18 lg:px-12 lg:pb-20">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.7fr)] lg:items-end">
            <div className="max-w-4xl">
              <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-signal">
                {eyebrow}
              </p>
              <h1 className="kinetic-heading font-display text-[clamp(3.5rem,9vw,7.5rem)] font-semibold uppercase leading-[0.9] tracking-[-0.03em] text-white [text-wrap:balance]">
                {title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
                {subtitle}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contacto"
                  className="inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:bg-signal hover:text-white"
                  data-cursor="expand"
                  prefetch={false}
                >
                  {ctaShop}
                </Link>
                <a
                  href="#marbella"
                  className="inline-flex items-center rounded-full border border-white/45 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-ink"
                  data-cursor="expand"
                >
                  {ctaDealers}
                </a>
              </div>
            </div>

            <div className="max-w-md border-t border-white/25 pt-6 lg:justify-self-end lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.34em] text-white/55">
                {reserveEyebrow}
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.8rem,3vw,2.6rem)] font-semibold uppercase leading-[0.92] tracking-[-0.02em] text-white">
                {reserveTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/72 md:text-base">
                {reserveBody}
              </p>
              <Link
                href="/contacto"
                className="mt-6 inline-flex items-center rounded-full bg-signal px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-ink"
                data-cursor="expand"
                prefetch={false}
              >
                {ctaReserve}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <p className="absolute bottom-5 right-6 z-10 text-[11px] uppercase tracking-widest text-white/55">
        {scrollHint} ↓
      </p>
    </section>
  );
}
