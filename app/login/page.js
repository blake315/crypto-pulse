import LoginForm from '@/components/LoginForm';
import { OLYMPTRADE_URL, POCKETOPTION_URL } from '@/lib/partners';

export const metadata = {
  title: 'Sign in',
  description: 'Sign in to Crypto Pulse to keep reading the market briefs.',
};

const PROMO_BANNER = '/ads/olymptrade/hero-1920x1080.png';
const PROMO_VIDEO = '/ads/olymptrade/promo-video-1080x1080.mp4';

/** Two partner cards are shown side by side, so both brands get equal
 *  placement on the entry page. Each card keeps the same anatomy: header
 *  with a Sponsored chip, a linked creative, a blurb + CTA, and a risk note. */
function PartnerCard({ name, href, media, blurb, cta, alt }) {
  return (
    <aside className="overflow-hidden rounded-xl border border-line bg-ink-850" aria-label={`Sponsored: ${name}`}>
      <div className="flex items-center justify-between gap-2 border-b border-line/60 px-4 py-3">
        <h2 className="text-sm font-bold tracking-tight text-fg">{name}</h2>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-brand">
          Sponsored
        </span>
      </div>
      {media}
      <div className="p-4">
        <p className="text-sm leading-relaxed text-fg-muted">{blurb}</p>
        <a
          href={href}
          target="_blank"
          rel="sponsored noopener noreferrer"
          className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-brand px-4 py-2 text-sm font-bold text-ink-950 transition-transform hover:scale-[1.02]"
        >
          {cta}
        </a>
        <p className="mt-2 text-center text-[11px] leading-relaxed text-fg-faint">
          Trading involves risk. This is a paid promotion, not financial advice.
        </p>
      </div>
    </aside>
  );
}

export default function LoginPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-6xl flex-col gap-8">
      {/* Account input on top, full width — spans the same width as the two
          partner cards side by side below. */}
      <div className="w-full">
        <LoginForm wide />
      </div>

      {/* Two partner cards (Olymp Trade + Pocket Option) side by side. */}
      <div className="grid w-full items-stretch gap-6 md:grid-cols-2">
        <PartnerCard
          name="Olymp Trade"
          href={OLYMPTRADE_URL}
          media={
            <a href={OLYMPTRADE_URL} target="_blank" rel="sponsored noopener noreferrer" className="group block">
              <video
                className="block aspect-square w-full bg-ink-950 object-cover"
                src={PROMO_VIDEO}
                muted
                autoPlay
                loop
                playsInline
                preload="metadata"
              />
            </a>
          }
          blurb="See how traders spot moves with Olymp Trade — practice on a free demo before trading live."
          cta="Start trading"
        />

        <PartnerCard
          name="Pocket Option"
          href={POCKETOPTION_URL}
          media={
            <a href={POCKETOPTION_URL} target="_blank" rel="sponsored noopener noreferrer" className="group block">
              <img
                src="/ads/pocketoption/066-QT-03-en-1200x628.png"
                alt="Pocket Option — start trading banner"
                className="block aspect-square w-full bg-ink-950 object-cover"
                loading="lazy"
              />
            </a>
          }
          blurb="Trade 100+ assets on Pocket Option with fast payouts — open a free demo account and practice before going live."
          cta="Open account"
        />
      </div>

      {/* Below — larger promo banner strip, both brands side by side */}
      <div className="grid w-full gap-6 md:grid-cols-2">
        <PartnerCard
          name="Olymp Trade"
          href={OLYMPTRADE_URL}
          media={
            <a href={OLYMPTRADE_URL} target="_blank" rel="sponsored noopener noreferrer" className="group block">
              <img
                src={PROMO_BANNER}
                alt="Olymp Trade — start trading banner"
                className="block h-auto w-full"
                loading="lazy"
              />
            </a>
          }
          blurb="Trade 200+ assets on one platform."
          cta="Start trading"
        />
        <PartnerCard
          name="Pocket Option"
          href={POCKETOPTION_URL}
          media={
            <a href={POCKETOPTION_URL} target="_blank" rel="sponsored noopener noreferrer" className="group block">
              <img
                src="/ads/pocketoption/100-GP-06-en-1200x628.png"
                alt="Pocket Option — start trading banner"
                className="block h-auto w-full"
                loading="lazy"
              />
            </a>
          }
          blurb="Fast payouts & a free demo account."
          cta="Start trading"
        />
      </div>
    </div>
  );
}