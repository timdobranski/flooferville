"use client";

import Link from "next/link";
import { useState, type AnimationEvent } from "react";

export function BrandLink({ markup, label }: { markup: string; label: string }) {
  const [waving, setWaving] = useState(false);
  const wave = () => setWaving(true);

  function handleAnimationEnd(event: AnimationEvent) {
    if (event.animationName === "logo-hop" && (event.target as Element).classList.contains("is-last")) setWaving(false);
  }

  return (
    <Link className="brand-lockup" href="/" aria-label={label} data-wave={waving || undefined} onPointerEnter={wave} onFocus={wave} onAnimationEnd={handleAnimationEnd}>
      <span className="logo-mark" aria-hidden="true" dangerouslySetInnerHTML={{ __html: markup }} />
    </Link>
  );
}
