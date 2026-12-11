"use client";

import Image from "next/image";
import type { StaticImageData } from "next/image";
import { hashCode, mulberry32 } from "@/lib/utils";

/**
 * Card preview. Shows the project's mockup when it has one; otherwise a
 * deterministic themed node-graph with the logo (or initials) in the middle.
 * Both share the same 16:10 frame so cards in a grid line up.
 */
export function ProjectPreview({
  seed,
  accent,
  label,
  logo,
  mockup,
}: {
  seed: string;
  accent: string;
  label: string;
  logo?: StaticImageData;
  mockup?: string | StaticImageData;
}) {
  if (mockup) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-bg2 shadow-[var(--shadow-card)]">
        <Image
          src={mockup}
          alt={`${label} product mockup`}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    );
  }

  const rand = mulberry32(hashCode(seed));
  const w = 560;
  const h = 340;

  const nodes = Array.from({ length: 12 }, () => ({
    x: 40 + rand() * (w - 80),
    y: 30 + rand() * (h - 60),
    r: 2 + rand() * 2.5,
    hub: rand() > 0.75,
  }));

  const edges: [number, number][] = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      if (Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y) < 150) edges.push([i, j]);
    }
  }

  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-bg2 shadow-[var(--shadow-card)]">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        preserveAspectRatio="xMidYMid slice"
        className="block size-full opacity-60"
        role="img"
        aria-label={`${label} system preview`}
      >
        <defs>
          <radialGradient id={`pg-${seed}`} cx="30%" cy="20%" r="90%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.14" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
        <rect width={w} height={h} fill={`url(#pg-${seed})`} />
        {edges.map(([i, j], k) => (
          <line
            key={k}
            x1={nodes[i].x}
            y1={nodes[i].y}
            x2={nodes[j].x}
            y2={nodes[j].y}
            stroke="var(--line-strong)"
            strokeWidth="0.8"
            strokeDasharray="3 5"
          />
        ))}
        {nodes.map((n, i) => (
          <circle
            key={i}
            cx={n.x}
            cy={n.y}
            r={n.hub ? n.r + 1.4 : n.r}
            fill={n.hub ? accent : "var(--muted)"}
            opacity={n.hub ? 0.95 : 0.55}
          />
        ))}
        <text x={24} y={h - 20} className="dg-node-sub" fontSize={11}>
          {label}
        </text>
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="grid size-24 place-items-center rounded-2xl p-5 bg-slate-500/10 dark:bg-white/5 transition-transform duration-500 group-hover:scale-105 sm:size-28">
          {logo ? (
            <Image
              src={logo}
              alt={`${label} logo`}
              width={180}
              height={120}
              className="max-h-full max-w-full object-contain"
            />
          ) : (
            <span className="font-display text-3xl font-semibold tracking-tight" style={{ color: accent }} aria-hidden>
              {initials(label)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function initials(label: string) {
  const words = label.split(/\s+/).filter(Boolean);
  return (words.length > 1 ? words[0][0] + words[1][0] : label.slice(0, 2)).toUpperCase();
}
