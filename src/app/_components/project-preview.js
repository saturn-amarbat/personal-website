"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { allowsAutoPreview, MediaDialog } from "./media-dialog";

export function ProjectPreview({ id, title, preview }) {
  const frame = useRef(null);
  const video = useRef(null);
  const timer = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  function stop() {
    clearTimeout(timer.current);
    video.current.pause();
  }

  const play = useCallback((automatic = false) => {
    clearTimeout(timer.current);
    if (document.hidden || document.querySelector("dialog[open]")) return;
    if (automatic && !allowsAutoPreview()) return;

    const player = video.current;
    document.querySelectorAll(".inline-clip").forEach(other => {
      if (other !== player) other.pause();
    });
    if (!player.hasAttribute("src")) player.src = preview.src;
    player.loop = allowsAutoPreview();
    player.play().catch(error => {
      // Autoplay may be denied by the browser. A tap can still start it.
      if (!["AbortError", "NotAllowedError"].includes(error.name)) setFailed(true);
    });
  }, [preview.src]);

  useEffect(() => {
    const player = video.current;
    const touch = matchMedia("(hover: none), (pointer: coarse)");
    const motion = matchMedia("(prefers-reduced-motion: reduce), (prefers-reduced-data: reduce)");
    let visible = false;
    function sync() {
      stop();
      if (visible && touch.matches && !document.hidden && allowsAutoPreview()) {
        timer.current = setTimeout(() => play(true), 5000);
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      const next = entry.intersectionRatio >= 0.6;
      if (visible !== next || !entry.isIntersecting) {
        visible = next;
        sync();
      }
    }, { threshold: [0, 0.6] });
    observer.observe(frame.current);
    document.addEventListener("visibilitychange", sync);
    touch.addEventListener("change", sync);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      touch.removeEventListener("change", sync);
      motion.removeEventListener("change", sync);
      clearTimeout(timer.current);
      player.pause();
    };
  }, [play]);

  return (
    <div
      className="media-viewport preview-frame"
      ref={frame}
      onPointerEnter={event => {
        if (event.pointerType === "mouse" && allowsAutoPreview()) {
          clearTimeout(timer.current);
          timer.current = setTimeout(() => play(true), 180);
        }
      }}
      onPointerLeave={event => {
        if (event.pointerType === "mouse") stop();
      }}
    >
      <Image className="media-content" src={preview.poster} width={1600} height={900}
        alt={preview.alt} unoptimized />
      <video ref={video} className="inline-clip" muted playsInline preload="none"
        aria-hidden="true" onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)}
        onError={() => setFailed(true)} data-playing={playing} />
      <button
        type="button"
        className="clip-toggle"
        aria-label={(playing ? "Pause preview of " : "Play preview of ") + title}
        onClick={() => video.current.paused ? play() : stop()}
        disabled={failed}
      >
        <span>
          {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
          <span className="clip-label">{failed ? "Unavailable" : playing ? "Pause" : "Preview"}</span>
        </span>
      </button>
      <MediaDialog id={id} title={title + " preview"} label={"Enlarge " + title + " preview"}
        preview={preview} onOpen={stop} />
    </div>
  );
}
