"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const LANDSCAPE = {
  webm: "/hero/hero-1920x1080-10s.webm",
  mp4: "/hero/hero-1920x1080-10s.mp4",
  poster: "/hero/hero-1920x1080-poster.png",
} as const;

const PORTRAIT = {
  webm: "/hero/hero-1080x1920-10s.webm",
  mp4: "/hero/hero-1080x1920-10s.mp4",
  poster: "/hero/hero-1080x1920-poster.png",
} as const;

/**
 * Homepage accent: the 10s stacked-container loop.
 * Landscape on wide viewports, portrait on narrow ones.
 * The poster is the still when motion is reduced or playback fails.
 */
export function HeroFilm({ alt }: { alt: string }) {
  const reduce = useReducedMotion();
  const [wide, setWide] = useState<boolean | null>(null);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const sync = () => setWide(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const source = wide ? LANDSCAPE : PORTRAIT;
  const canPlay = reduce === false && wide !== null && !failed;

  return (
    <div className="relative aspect-[9/16] w-full bg-paper md:aspect-video">
      <Image src={PORTRAIT.poster} alt={alt} fill priority sizes="100vw" className="object-cover md:hidden" />
      <Image src={LANDSCAPE.poster} alt={alt} fill priority sizes="100vw" className="hidden object-cover md:block" />
      {canPlay ? (
        <video
          key={source.mp4}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out-expo ${playing ? "opacity-100" : "opacity-0"}`}
          poster={source.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onPlaying={() => setPlaying(true)}
          onError={() => setFailed(true)}
          ref={(node) => {
            if (!node) return;
            node.muted = true;
            void node.play().catch(() => setFailed(true));
          }}
        >
          <source src={source.webm} type="video/webm" />
          <source src={source.mp4} type="video/mp4" />
        </video>
      ) : null}
    </div>
  );
}
