"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

type YouTubePlayer = {
  mute: () => void;
  playVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime: () => number;
  destroy: () => void;
};

type YouTubePlayerEvent = {
  target: YouTubePlayer;
  data: number;
};

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement,
        options: {
          videoId: string;
          host?: string;
          playerVars: Record<string, string | number>;
          events: {
            onReady: (event: YouTubePlayerEvent) => void;
            onStateChange: (event: YouTubePlayerEvent) => void;
          };
        },
      ) => YouTubePlayer;
      PlayerState: {
        PLAYING: number;
        ENDED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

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
  const [apiReady, setApiReady] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const playerHostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);

  useEffect(() => {
    setCanPlay(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (window.YT?.Player) {
      setApiReady(true);
      return;
    }

    window.onYouTubeIframeAPIReady = () => setApiReady(true);
  }, []);

  useEffect(() => {
    if (!canPlay || !apiReady || !playerHostRef.current || !window.YT || playerRef.current) {
      return;
    }

    const playSegment = (player: YouTubePlayer) => {
      player.mute();
      player.seekTo(startSeconds, true);
      player.playVideo();
    };

    playerRef.current = new window.YT.Player(playerHostRef.current, {
      videoId: youtubeId,
      host: "https://www.youtube-nocookie.com",
      playerVars: {
        autoplay: 1,
        controls: 0,
        disablekb: 1,
        end: endSeconds,
        fs: 0,
        iv_load_policy: 3,
        loop: 1,
        modestbranding: 1,
        mute: 1,
        origin: window.location.origin,
        playlist: youtubeId,
        playsinline: 1,
        rel: 0,
        start: startSeconds,
      },
      events: {
        onReady: (event) => playSegment(event.target),
        onStateChange: (event) => {
          if (event.data === window.YT?.PlayerState.PLAYING) {
            setVideoReady(true);
          }

          if (event.data === window.YT?.PlayerState.ENDED) {
            playSegment(event.target);
          }
        },
      },
    });

    return () => {
      playerRef.current?.destroy();
      playerRef.current = null;
      setVideoReady(false);
    };
  }, [apiReady, canPlay, endSeconds, startSeconds, youtubeId]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      <Script
        src="https://www.youtube.com/iframe_api"
        strategy="afterInteractive"
        onReady={() => {
          if (window.YT?.Player) {
            setApiReady(true);
            return;
          }

          window.onYouTubeIframeAPIReady = () => setApiReady(true);
        }}
      />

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
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2 scale-105 overflow-hidden [&_iframe]:h-full [&_iframe]:w-full"
          style={{
            opacity: videoReady ? 1 : 0,
            transition: "opacity 1.2s ease",
          }}
        >
          <div
            ref={playerHostRef}
            title="4hike hero video"
            aria-hidden
            className="h-full w-full"
          />
        </div>
      ) : null}

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,10,14,0.82)_0%,rgba(5,10,14,0.46)_42%,rgba(5,10,14,0.22)_65%,rgba(5,10,14,0.36)_100%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/25" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_78%,rgba(255,255,255,0.14),transparent_28%)]" />
    </div>
  );
}
