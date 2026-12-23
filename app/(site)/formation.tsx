"use client";

import { Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

type Playback = "ready" | "playing" | "paused" | "finished" | "failed";

export function Formation({
  opening,
  children,
}: {
  opening: React.ReactNode;
  children: React.ReactNode;
}) {
  const stage = useRef<HTMLButtonElement>(null);
  const motion = useRef<SVGSVGElement>(null);
  const [visible, setVisible] = useState(false);
  const [state, setState] = useState<Playback>("ready");
  const [art, setArt] = useState<{ __html: string }>();

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setState(preference.matches ? "finished" : "playing");
    sync();
    preference.addEventListener("change", sync);
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.intersectionRatio >= 0.4),
      { threshold: 0.4 }
    );
    observer.observe(stage.current!);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!visible || art || state !== "playing") return;
    let cancelled = false;
    import("./mark.mjs")
      .then(({ studioMark }) => {
        if (!cancelled) setArt({ __html: studioMark() });
      })
      .catch(() => {
        if (!cancelled) setState("failed");
      });
    return () => {
      cancelled = true;
    };
  }, [visible, state, art]);

  useLayoutEffect(() => {
    const svg = motion.current;
    if (!svg || !art) return;
    const finish = svg.querySelector("[data-finish]")!;
    function end() {
      setState("finished");
    }
    finish.addEventListener("endEvent", end);
    if (!visible || state !== "playing") svg.pauseAnimations();
    else svg.unpauseAnimations();
    return () => finish.removeEventListener("endEvent", end);
  }, [art, visible, state]);

  const finished = state === "finished";
  const playing = state === "playing";
  const replay = finished && !!art;
  const loading = state === "ready" || (playing && !art);
  const Icon = replay ? RotateCcw : playing ? Pause : Play;
  const label = replay ? "Replay" : playing ? "Pause" : "Play";
  return (
    <button
      className="formation"
      aria-busy={loading}
      aria-disabled={loading || state === "failed"}
      ref={stage}
      type="button"
      disabled={state === "ready" || state === "failed"}
      aria-label={
        loading || state === "failed"
          ? "Tenasta mark"
          : label + " Tenasta animation"
      }
      onClick={() => {
        if (!loading) setState(playing ? "paused" : "playing");
      }}
    >
      <svg
        className="orbits"
        viewBox="-240 -240 480 480"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth=".7"
      >
        <circle r="196" strokeDasharray="1 5" />
        <circle r="168" />
        <g transform="rotate(-28)">
          <ellipse rx="235" ry="86" />
          <path d="M-235 0H235" strokeDasharray="4 9" />
          <circle cx="196" r="2.6" />
          <circle cx="-196" r="2.6" />
        </g>
        <g transform="rotate(62)">
          <path d="M-205 0H205" strokeDasharray="4 9" />
          <path d="M-196 -5v10M196 -5v10" />
        </g>
      </svg>
      {loading && opening}
      {art && !finished ? (
        <svg
          key="motion"
          ref={motion}
          className="motion"
          aria-hidden="true"
          viewBox="-165 -165 330 330"
          dangerouslySetInnerHTML={art}
        />
      ) : (
        children
      )}
      <span className="transport" aria-hidden="true">
        <Icon size={15} />
        {label}
      </span>
    </button>
  );
}
