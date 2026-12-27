"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import Pause from "lucide-react/dist/esm/icons/pause";
import Play from "lucide-react/dist/esm/icons/play";

type Props = {
  /** file name in /public/media without extension */
  name: string;
  alt: string;
  className?: string;
  /** soften the edges so the film melts into the page */
  melt?: boolean;
  priority?: boolean;
  sizes?: string;
  controls?: "corner" | "none";
  /** moves the pause button, for films that run past the edge of the page */
  controlsClass?: string;
  /** when false the film is paused, for example the hidden films in the services dial */
  active?: boolean;
  onProgress?: (p: number) => void;
};

// Looping subject film. The still shows first; the video is fetched only when it is about to be seen,
// plays only while visible, and stays off for people who ask for less motion or less data.
export default function Film({ name, alt, className = "", melt, priority, sizes = "(min-width: 1024px) 50vw, 100vw", controls = "corner", controlsClass = "bottom-5 right-5", active = true, onProgress }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [on, setOn] = useState(false);
  const [paused, setPaused] = useState(false);
  const [calm, setCalm] = useState(false);
  const visible = useRef(false);

  const sync = useCallback(() => {
    const v = video.current;
    if (!v) return;
    if (visible.current && active && !paused) v.play().catch(() => {});
    else v.pause();
  }, [active, paused]);

  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    const less = window.matchMedia("(prefers-reduced-motion: reduce)").matches || !!nav.connection?.saveData;
    if (less) {
      setCalm(true);
      setPaused(true);
      return;
    }
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setNear(true), io.disconnect()), { rootMargin: "300px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        visible.current = e.isIntersecting;
        sync();
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [sync, near]);

  useEffect(sync, [sync, near]);

  // report progress every frame while playing
  useEffect(() => {
    if (!onProgress || !near) return;
    let id = 0;
    const tick = () => {
      const v = video.current;
      if (v && v.duration && !v.paused) onProgress(v.currentTime / v.duration);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [near, onProgress]);

  const toggle = () => {
    if (calm) {
      setCalm(false);
      setNear(true);
      setPaused(false);
      return;
    }
    setPaused((p) => !p);
  };

  return (
    <div ref={box} className={`film ${melt ? "film-melt" : ""} ${className}`}>
      <Image src={`/media/${name}.webp`} alt={alt} fill priority={priority} sizes={sizes} quality={82} className="film-media" />
      {near && active && (
        <video ref={video} className="film-media" muted loop playsInline preload="auto" aria-hidden="true" tabIndex={-1} data-on={on ? "" : undefined} onPlaying={() => setOn(true)} onLoadedData={sync}>
          <source src={`/media/${name}-m.mp4`} type="video/mp4" media="(max-width: 767px)" />
          <source src={`/media/${name}.av1.mp4`} type='video/mp4; codecs="av01.0.05M.08"' />
          <source src={`/media/${name}.mp4`} type="video/mp4" />
        </video>
      )}
      {controls === "corner" && (
        <button
          type="button"
          onClick={toggle}
          aria-label={paused ? "Play the video" : "Pause the video"}
          className={`absolute z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-ink-deep/60 text-white transition-colors hover:border-lime hover:text-lime ${controlsClass}`}
        >
          {paused ? <Play size={17} /> : <Pause size={17} />}
        </button>
      )}
    </div>
  );
}
