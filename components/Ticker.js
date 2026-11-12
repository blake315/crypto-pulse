import { OLYMPTRADE_URL, POCKETOPTION_URL } from '../lib/partners';

/**
 * Partner-only marquee strip. The row repeats each brand enough times to
 * overflow any viewport, then the whole row is duplicated. Spacing is a
 * per-item margin (not a container gap) and the keyframe moves exactly -50%,
 * so the second copy sits pixel-perfect where the first started — a true
 * seamless loop with no snap.
 */
export default function Ticker() {
  // 8 Olymp Trade logos + 8 Pocket Option text badges, then the whole row
  // duplicated once more for the seamless -50% loop.
  const segment = Array.from({ length: 8 });
  const partnerItems = segment.flatMap((_, i) => [
    {
      key: `ot-${i}`,
      href: OLYMPTRADE_URL,
      label: 'Olymp Trade',
      children: (
        <img
          src="/ads/olymptrade/logo-267x69.png"
          alt="Olymp Trade"
          className="h-8 w-auto opacity-90 transition-opacity hover:opacity-100"
          loading="lazy"
        />
      ),
    },
    {
      key: `po-${i}`,
      href: POCKETOPTION_URL,
      label: 'Pocket Option',
      children: (
        <span className="flex items-center gap-2">
          <span className="glow-dot h-2 w-2 rounded-full bg-brand shadow-glow" />
          <span className="text-sm font-bold tracking-tight text-fg">Pocket Option</span>
        </span>
      ),
    },
  ]);

  const items = [...partnerItems, ...partnerItems].map((item, idx) => ({
    ...item,
    key: `${item.key}-${idx}`,
  }));

  return (
    <div className="relative overflow-hidden border-b border-line bg-ink-900">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-ink-900 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-ink-900 to-transparent" />
      <div className="flex w-max animate-marquee items-center py-3">
        {items.map((item) => (
          <a
            key={item.key}
            href={item.href}
            target="_blank"
            rel="sponsored noopener noreferrer"
            aria-label={`Sponsored: ${item.label}`}
            className="mr-12 flex shrink-0 items-center"
          >
            {item.children}
          </a>
        ))}
      </div>
    </div>
  );
}