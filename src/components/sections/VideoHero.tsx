"use client";

import LiteYouTubeEmbed from "react-lite-youtube-embed";
import "react-lite-youtube-embed/dist/LiteYouTubeEmbed.css";

type VideoHeroProps = {
  youtubeId: string;
  title: string;
  summary: string;
  transcript: string;
};

export function VideoHero({ youtubeId, title, summary, transcript }: VideoHeroProps) {
  return (
    <section className="section-padding bg-fog">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="reveal-on-scroll mb-8 max-w-xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-signal">
            Video
          </p>
          <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">
            {title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{summary}</p>
        </div>

        <div className="reveal-clip overflow-hidden rounded-2xl border border-black/8">
          <LiteYouTubeEmbed
            id={youtubeId}
            title={title}
            poster="maxresdefault"
            wrapperClass="aspect-video w-full"
          />
        </div>

        {/* Transcript — visible HTML for GEO / LLM crawlers */}
        <details className="mt-6 rounded-xl border border-black/8 bg-summit p-5 text-sm">
          <summary className="cursor-pointer font-medium text-ink/70">
            Transcripción
          </summary>
          <p className="mt-3 leading-relaxed text-muted">{transcript}</p>
        </details>
      </div>
    </section>
  );
}
