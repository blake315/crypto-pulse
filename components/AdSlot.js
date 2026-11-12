'use client';

import { useEffect, useState } from 'react';
import { AdSlots } from '../lib/market';
import { partners } from '../lib/partners';

/** How long each creative stays up before the carousel advances. */
const ROTATE_MS = 5000;

/** Per-slot container aspect ratio, so rotation never causes layout shift.
 *  Images are cropped (`object-cover`) to fill; text cards use fixed height. */
const SLOT_ASPECT = {
  leaderboard: '2 / 1',      // 1200×628 creatives, and the 1:1 promo video
  rectangle: '6 / 5',        // 300×250 standard
  mobile: '32 / 5',          // 320×50 band
};

/**
 * AdSlot renders partner placements for a slot in `lib/partners.js`.
 *
 * - Empty slot  → clearly-labelled placeholder (layout is preserved).
 * - One entry   → rendered directly, exactly as before.
 * - Many entries → an auto-rotating carousel: creatives crossfade every
 *   couple of seconds, pause on hover, and expose dot controls. This is what
 *   powers the multi-brand rotation across the content pages.
 *
 * @param {string} position  key of `AdSlots` ("leaderboard" | "rectangle" | "native" | "mobile")
 */
export default function AdSlot({ position, className = '', variant }) {
  const slot = AdSlots[position];
  const items = partners[position] ?? [];
  const count = items.length;

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (count <= 1 || paused) return undefined;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), ROTATE_MS);
    return () => clearInterval(t);
  }, [count, paused]);

  if (!slot) return null;

  if (count === 0) {
    const compact = position === 'native';
    return (
      <aside
        id={slot.id}
        className={`relative flex items-center justify-center rounded-xl border border-dashed border-ink-600 bg-ink-850/60 text-center ${
          compact ? 'h-24' : 'h-28 sm:h-24'
        } ${className}`}
        aria-label={slot.label}
      >
        <div className="px-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-fg-faint">
            {slot.label}
          </div>
          <div className="mt-1 text-xs text-fg-muted">
            Reserve this slot via <code className="text-brand/80">lib/partners.js</code>
          </div>
        </div>
      </aside>
    );
  }

  const isMedia = items.some((it) => it.image || it.video);

  // Text cards stack in a fixed-height window; media cards stack in an
  // aspect-ratio window. Inactive slides are faded out and unfocusable.
  const stageCls = isMedia
    ? 'relative w-full overflow-hidden rounded-xl border border-line bg-ink-850'
    : 'relative h-28 w-full overflow-hidden rounded-xl border border-line bg-ink-850 sm:h-24';
  const stageStyle = isMedia ? { aspectRatio: SLOT_ASPECT[position] || '2 / 1' } : undefined;

  const cardFor = (item) => {
    if (item.image || (variant === 'video' && item.video)) {
      return (
        <figure className="absolute inset-0 m-0 h-full w-full">
          {variant === 'video' && item.video ? (
            <video
              className="block h-full w-full bg-ink-950 object-cover"
              src={item.video}
              muted
              autoPlay
              loop
              playsInline
              preload="metadata"
            />
          ) : (
            <img
              src={item.image}
              alt={item.alt || `${item.name} advertisement`}
              className="block h-full w-full object-cover"
              loading="lazy"
            />
          )}
        </figure>
      );
    }
    return (
      <div className="flex h-full items-center justify-between gap-4 p-4">
        <div className="min-w-0 text-left">
          <div className="mb-1 inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-brand">
            Sponsored
          </div>
          <div className="truncate font-semibold text-fg">{item.name}</div>
          <div className="truncate text-sm text-fg-muted">{item.tagline}</div>
        </div>
        <span className="shrink-0 rounded-lg bg-brand px-3.5 py-2 text-xs font-bold text-ink-950">
          {item.cta}
        </span>
      </div>
    );
  };

  const dots =
    count > 1 ? (
      <div
        className={`flex items-center gap-1.5 ${
          isMedia ? 'absolute inset-x-0 bottom-3 z-20 justify-center' : 'mt-2 justify-center'
        }`}
      >
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show ad ${i + 1} of ${count}`}
            aria-pressed={i === index}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? 'w-5 bg-brand' : 'w-1.5 bg-ink-600 hover:bg-ink-500'
            }`}
          />
        ))}
      </div>
    ) : null;

  return (
    <aside
      id={slot.id}
      className={className}
      aria-label={`Sponsored: ${items.map((it) => it.name).join(' · ')}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className={stageCls} style={stageStyle} role="group" aria-roledescription="carousel">
        {items.map((item, i) => {
          const active = i === index;
          return (
            <a
              key={`${item.name}-${i}`}
              href={item.href}
              target="_blank"
              rel="sponsored noopener noreferrer"
              tabIndex={active ? 0 : -1}
              aria-hidden={!active}
              className={`absolute inset-0 block transition-opacity duration-700 ${
                active ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'
              }`}
            >
              {cardFor(item)}
            </a>
          );
        })}

        {isMedia && (
          <span className="absolute left-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-ink-950/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-brand backdrop-blur">
            Sponsored
          </span>
        )}

        {dots}
      </div>
    </aside>
  );
}