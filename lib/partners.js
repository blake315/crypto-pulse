/** Partner & advertisement registry.
 *
 *  Each array maps to an `AdSlot` position rendered by `components/AdSlot.js`
 *  (positions defined in `lib/market.js`). Every entry is a clearly-labelled
 *  sponsored placement — creatives live under `/public/ads/<brand>/`.
 *
 *  A slot may hold several entries: `AdSlot` then rotates them in a carousel.
 *  Keep each slot's entries roughly the same shape (all media or all text)
 *  so the carousel transitions cleanly.
 *
 *  Fields:
 *    name     — partner display name
 *    href     — partner landing / referral URL
 *    tagline  — short value prop shown beside the creative
 *    cta      — button label
 *    image    — path under `/public/` for the banner creative
 *    video    — path under `/public/` for a looping promo clip
 *    alt      — descriptive fallback text for the image
 */
export const OLYMPTRADE_URL = 'https://trkmad.com/2601954';

export const POCKETOPTION_URL =
  'https://v4.lands-po.com/en/https://po-lp.com/en/054-01/pocket-option/gp/qt/?utm_campaign=871769&utm_source=affiliate&utm_medium=sr&a=qZwG6eeEgdzamB&al=1811841&ac=btest&cid=992045';

export const partners = {
  leaderboard: [
    {
      name: 'Olymp Trade',
      href: OLYMPTRADE_URL,
      tagline: 'Trade 200+ assets on one platform',
      cta: 'Start trading',
      image: '/ads/olymptrade/leaderboard-1200x628.png',
      video: '/ads/olymptrade/promo-video-1080x1080.mp4',
      alt: 'Olymp Trade — start trading banner',
    },
    {
      name: 'Pocket Option',
      href: POCKETOPTION_URL,
      tagline: 'Trade 100+ assets on one platform',
      cta: 'Open account',
      image: '/ads/pocketoption/066-QT-03-en-1200x628.png',
      alt: 'Pocket Option — start trading banner',
    },
    {
      name: 'Pocket Option',
      href: POCKETOPTION_URL,
      tagline: 'Fast payouts & a free demo account',
      cta: 'Start trading',
      image: '/ads/pocketoption/100-GP-06-en-1200x628.png',
      alt: 'Pocket Option — open a free demo account',
    },
  ],
  rectangle: [
    {
      name: 'Olymp Trade',
      href: OLYMPTRADE_URL,
      tagline: 'Practice with a free demo account',
      cta: 'Open demo',
      image: '/ads/olymptrade/rectangle-300x250.png',
      alt: 'Olymp Trade — open a free demo account',
    },
    {
      name: 'Pocket Option',
      href: POCKETOPTION_URL,
      tagline: 'Trade 100+ assets on one platform',
      cta: 'Open account',
      image: '/ads/pocketoption/066-QT-03-en-1200x628.png',
      alt: 'Pocket Option — open an account',
    },
  ],
  native: [
    {
      name: 'Olymp Trade',
      href: OLYMPTRADE_URL,
      tagline: 'Trading ideas & market analytics — free',
      cta: 'Explore',
    },
    {
      name: 'Pocket Option',
      href: POCKETOPTION_URL,
      tagline: '100+ assets, fast payouts & a free demo',
      cta: 'Explore',
    },
  ],
  mobile: [
    {
      name: 'Olymp Trade',
      href: OLYMPTRADE_URL,
      tagline: 'Trade on the go',
      cta: 'Get the app',
      image: '/ads/olymptrade/mobile-320x50.png',
      alt: 'Olymp Trade mobile app',
    },
    {
      name: 'Pocket Option',
      href: POCKETOPTION_URL,
      tagline: 'Trade on the go',
      cta: 'Get the app',
      image: '/ads/pocketoption/066-QT-01-en-320x50.png',
      alt: 'Pocket Option mobile app',
    },
  ],
};