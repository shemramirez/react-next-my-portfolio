"use client";

import type en from "@/locales/en.json";
import Image from "next/image";
import { useState } from "react";

const artwork: Record<string, [string, string]> = {
  pos: ["#146658", "M5 10h38v28H5z M5 18h38 M12 30h9 M31 28l3 3 5-6"],
  "nfc-bus": ["#315e89", "M10 12h25v24H10z M10 26h25 M15 31h1m12 0h1 M14 37v3m17-3v3 M39 10q6 9 0 18"],
  calendar: ["#b54c32", "M8 11h32v29H8z M8 20h32 M16 7v8m16-8v8 M16 27h1m6 0h1m6 0h1m-15 6h1m6 0h1"],
  "oh-fx": ["#554687", "M7 16h33l-8-8 M41 32H8l8 8"],
  "sbi-renewal": ["#204261", "M6 18L24 7l18 11H6 M12 24v10m8-10v10m8-10v10m8-10v10 M6 40h36"],
};

type Props = { project: { id: string; name: string; icon?: string; storeId?: string }; labels: typeof en.icon; compact?: boolean };

export default function ProjectIcon({ project, labels, compact }: Props) {
  const [failed, setFailed] = useState(false);
  const [dragged, setDragged] = useState(false);
  const [color, path] = artwork[project.id] ?? ["#23594b", "M7 35l13-13 7 6 14-16 M30 12h11v11"];
  const size = `${compact ? "size-16" : "size-24"} rounded-[22%]`;
  const graphic = project.icon && !failed ? (
    <Image unoptimized src={project.icon} alt="" width={96} height={96}
      draggable={false} onError={() => setFailed(true)} />
  ) : (
    <svg aria-hidden="true" viewBox="0 0 48 48" style={{ backgroundColor: color }}>
      <path d={path} fill="none" stroke="white" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  if (project.storeId) {
    return (
      <a href={`https://apps.apple.com/jp/app/id${project.storeId}`}
        aria-label={labels.view.replace("{name}", project.name)}
        className={`relative block shrink-0 overflow-hidden ${size}`}>
        {graphic}
        <span className="absolute right-0 bottom-0 rounded-tl-lg bg-black/75 px-1 text-xs text-white">↗</span>
      </a>
    );
  }

  return (
    <button type="button" aria-label={labels.missing.replace("{name}", project.name)}
      className={`group relative shrink-0 touch-pan-y cursor-grab overflow-hidden select-none ${size}`}
      onClick={(event) => event.currentTarget.focus()}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        setDragged(true);
      }}
      onLostPointerCapture={() => setDragged(false)}>
      {graphic}
      <span className={`absolute inset-0 grid place-content-center bg-black/80 text-center text-xs font-medium text-white motion-safe:transition-opacity group-hover:opacity-100 group-focus:opacity-100 ${dragged ? "opacity-100" : "opacity-0"}`}>
        {labels.unavailable}
      </span>
    </button>
  );
}
