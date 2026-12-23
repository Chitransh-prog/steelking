"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import gsap from "gsap";

export function Film({ src, poster, paused = false, controls = false }: {
  src: string; poster?: string; paused?: boolean; controls?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [stop, setStop] = useState<boolean>();
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const video = ref.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function sync() {
      if (visible && !document.hidden && !paused && !(stop ?? motion.matches)) {
        if (!video.src) video.src = src;
        video.play().catch(() => {});
      } else video.pause();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [src, paused, stop]);
  return (
    <>
      <video key={src} ref={ref} muted loop playsInline preload="none" aria-hidden="true"
        poster={src.startsWith("/videos/divisions/") ? src.replace(".mp4", ".jpg") : poster}
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
        className="absolute inset-0 size-full object-cover" />
      {controls && (
        <button type="button" className="film-toggle" aria-label={playing ? "Pause video" : "Play video"}
          onClick={() => setStop(playing)}>
          {playing ? <Pause size={15} /> : <Play size={15} />}
        </button>
      )}
    </>
  );
}

export function FilmHeader({ src, label, children }: { src: string; label: string; children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".film-copy > *", { y: 22, opacity: 0, stagger: .065, duration: .68, ease: "power3.out", clearProps: "transform,opacity" });
      gsap.from(".film-window", { clipPath: "inset(0 0 0 100%)", duration: .88, ease: "power3.inOut", clearProps: "clipPath" });
    }, root);
    return () => media.revert();
  }, []);
  return (
    <section ref={root} className="film-header bg-obsidian text-on-dark">
      <div className="film-window">
        <Film src={src} poster={src.replace(".mp4", ".jpg")} controls />
      </div>
      <div className="film-copy">
        <div className="film-label">{label}</div>
        {children}
      </div>
    </section>
  );
}
