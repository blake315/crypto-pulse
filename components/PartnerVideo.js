'use client';

import { useEffect, useState } from 'react';
import { OLYMPTRADE_URL, POCKETOPTION_URL } from '../lib/partners';

/** Creatives shown in the article-side rail, rotated like the in-feed slots. */
const CREATIVES = [
  {
    name: 'Olymp Trade',
    href: OLYMPTRADE_URL,
    video: '/ads/olymptrade/promo-video-1080x1080.mp4',
    alt: 'Olymp Trade promo video',
    label: 'Watch',
    blurb:
      'See how traders spot moves with Olymp Trade — practice on a free demo before trading live.',
    cta: 'Start trading',
  },
  {
    name: 'Pocket Option',
    href: POCKETOPTION_URL,
    image: '/ads/pocketoption/066-QT-03-en-1200x628.png',
    alt: 'Pocket Option — start trading banner',
    label: 'Partner',
    blurb: 'Trade 100+ assets on one platform with fast payouts and a free demo account.',
    cta: 'Open account',
  },
  {
    name: 'Pocket Option',
    href: POCKETOPTION_URL,
    image: '/ads/pocketoption/100-GP-06-en-1200x628.png',
    alt: 'Pocket Option — free demo account',
    label: 'Partner',
    blurb: 'Practice on a free demo, then open a live account with Pocket Option when you are ready.',
    cta: 'Start trading',
  },
];

const ROTATE_MS = 5000;

/**
 * Promotional creative card shown beside blog articles. Cycles automatically
 * through the partner creatives; pauses on hover with dot controls. The media
 * stage is 1:1 so rotation never shifts the page layout.
 */
export default function PartnerVideo({ className = '' }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const t = setInterval(() => setIndex((i) => (i + 1) % CREATIVES.length), ROTATE_MS);
    return () => clearInterval(t);
  }, [paused]);

  const active = CREATIVES[index];

  return (
    <aside
      className={`overflow-hidden rounded-xl border border-line bg-ink-850 ${className}`}
      aria-label="Sponsored partner creatives"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex items-center justify-between gap-2 border-b border-line/60 px-4 py-3">
        <h2 className="text-sm font-bold tracking-tight text-fg">{active.label}</h2>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-brand">
          Sponsored
        </span>
      </div>

      <a
        href={active.href}
        target="_blank"
        rel="sponsored noopener noreferrer"
        className="group block"
      >
        <div className="relative aspect-square w-full bg-ink-950">
          {active.video ? (
            <video
              key={active.video}
              className="block h-full w-full object-cover"
              src={active.video}
              controls
              muted
              loop
              playsInline
              preload="metadata"
            />
          ) : (
            <img
              key={active.image}
              src={active.image}
              alt={active.alt}
              className="block h-full w-full object-cover"
              loading="lazy"
            />
          )}
        </div>
      </a>

      <div className="p-4">
        <p className="text-sm leading-relaxed text-fg-muted">{active.blurb}</p>
        <a
          href={active.href}
          target="_blank"
          rel="sponsored noopener noreferrer"
          className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-brand px-4 py-2 text-sm font-bold text-ink-950 transition-transform hover:scale-[1.02]"
        >
          {active.cta}
        </a>
        <p className="mt-2 text-center text-[11px] leading-relaxed text-fg-faint">
          Trading involves risk. This is a paid promotion, not financial advice.
        </p>

        <div className="mt-3 flex items-center justify-center gap-1.5">
          {CREATIVES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show ad ${i + 1} of ${CREATIVES.length}`}
              aria-pressed={i === index}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? 'w-5 bg-brand' : 'w-1.5 bg-ink-600 hover:bg-ink-500'
              }`}
            />
          ))}
        </div>
      </div>
    </aside>
  );
}