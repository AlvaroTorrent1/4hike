"use client";

import { useEffect, useState } from "react";

type Props = {
  youtubeId: string;
  poster: string;
  startSeconds?: number;
  endSeconds?: number;
};

export function HeroVideoBackground({
  youtubeId,
  poster,
  startSeconds = 75,
  endSeconds = 250,
}: Props) {
  const [canPlay, setCanPlay] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    setCanPlay(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const params = new URLSearchParams({
    autoplay: "1",
    mute: "1",
    controls: "0",
    loop: "1",
    playlist: youtubeId,
    playsinline: "1",
    rel: "0",
    modestbranding: "1",
    iv_load_policy: "3",
    start: String(startSeconds),
  });

  if (endSeconds !== undefined) {
    params.set("end", String(endSeconds));
  }

  const embedSrc = `https://www.youtube-nocookie.com/embed/${youtubeId}?${params.toString()}`;

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={poster}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover object-center"
        style={{
          opacity: videoReady ? 0 : 1,
          transition: "opacity 1.2s ease",
          pointerEvents: "none",
        }}
      />

      {canPlay ? (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <iframe
            src={embedSrc}
            title="4hike hero video"
            aria-hidden
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2 scale-105"
            style={{
              opacity: videoReady ? 1 : 0,
              transition: "opacity 1.2s ease",
            }}
            onLoad={() => setVideoReady(true)}
          />
        </div>
      ) : null}

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,10,14,0.82)_0%,rgba(5,10,14,0.46)_42%,rgba(5,10,14,0.22)_65%,rgba(5,10,14,0.36)_100%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/25" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_78%,rgba(255,255,255,0.14),transparent_28%)]" />
    </div>
  );
}
