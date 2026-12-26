"use client";

import type en from "@/locales/en.json";
import Image from "next/image";
import { useState } from "react";

type Props = { url: string; label: string; labels: typeof en.screenshot };

export default function ProjectScreenshot({ url, label, labels }: Props) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <span className="self-center text-sm text-slate-600">{labels.unavailable}</span>;
  }

  return (
    <a href={url} aria-label={labels.open.replace("{label}", label)} className="relative aspect-[9/18]">
      <Image unoptimized fill src={url} alt={label} className="object-contain"
        onError={() => setFailed(true)} />
    </a>
  );
}
