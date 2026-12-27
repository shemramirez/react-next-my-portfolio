"use client";

import { useRef, useState } from "react";
import type en from "@/locales/en.json";

export function MusicToggle({ labels }: { labels: typeof en.home }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isAudible, setIsAudible] = useState(false);
  const [hasError, setHasError] = useState(false);

  async function handleToggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.muted = !audio.muted;
      setIsAudible(!audio.muted);
      return;
    }

    setHasError(false);
    audio.muted = false;
    audio.volume = 0.3;
    try {
      await audio.play();
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setHasError(true);
    }
  }

  return (
    <>
      <audio ref={audioRef} src="/audio/train.m4a" loop preload="none"
        onPlaying={(event) => setIsAudible(!event.currentTarget.muted)} onPause={() => setIsAudible(false)} />
      <button type="button" onClick={handleToggle}
        className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-2">
        <svg aria-hidden="true" className="size-4" viewBox="0 0 16 16" fill="currentColor">
          <path d="M5 2h9v10h-1v1h-3v-1H9V9h3V5H7v9H6v1H2v-1H1v-3h4z" />
          {!isAudible && <path d="M1 1l14 14" stroke="currentColor" strokeWidth="2" />}
        </svg>
        {isAudible ? labels.mute : labels.unmute}
      </button>
      {hasError && <span role="status">{labels.musicError}</span>}
    </>
  );
}
