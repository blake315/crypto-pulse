import AuthPanel from '@/components/AuthPanel';

export const metadata = {
  title: 'Sign in',
  description: 'Sign in or create a Crypto Pulse account to keep reading the market briefs.',
};

/* Pocket Option's lead creative doubles as the page background. */
const PO_BACKGROUND = '/ads/pocketoption/066-QT-03-en-1200x628.png';

const FEATURES = [
  'Daily market briefs across 3 curated categories',
  'Exchange intel & clearly-labelled partner promos',
  'No credit card — one click through the gate',
];

export default function LoginPage() {
  return (
    <>
      {/* Pocket Option creative as the page background, lightly dimmed so text stays readable. */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <img
          src={PO_BACKGROUND}
          alt=""
          className="h-full w-full bg-ink-950 object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/60 via-ink-950/15 to-ink-950/60" />
      </div>

      {/* Two columns — description + account panel — horizontally, centred, and
          sized so everything fits the viewport without scrolling. */}
      <div className="relative mx-auto flex min-h-[calc(100dvh-5rem)] max-w-6xl items-center">
        <div className="grid w-full items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
          <section className="flex h-full flex-col justify-center rounded-2xl border border-white/10 bg-ink-900/50 p-7 shadow-card backdrop-blur-xl sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Crypto Pulse · Members
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-fg sm:text-4xl">
              Track the market.
              <br />
              <span className="text-brand">Trade smarter.</span>
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-fg-muted">
              One free account keeps the whole hub open — market briefs, exchange intel
              and breaking crypto news, every day.
            </p>

            <ul className="mt-6 space-y-3">
              {FEATURES.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm text-fg-muted">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  {feature}
                </li>
              ))}
            </ul>
          </section>

          <section className="h-full">
            <AuthPanel />
          </section>
        </div>
      </div>
    </>
  );
}