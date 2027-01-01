/**
 * All marketing copy lives here so content edits never touch markup.
 * Components/pages import these — keep entries typed, not loosely shaped.
 */

export interface NavLink {
  href: string
  label: string
}

export const NAV_LINKS: NavLink[] = [
  { href: '/#features', label: 'Features' },
  { href: '/#android-app', label: 'Apps' },
  { href: '/#access', label: 'Access' },
  { href: '/#faq', label: 'FAQ' },
]

export interface Feature {
  icon: string
  title: string
  body: string
}

export const FEATURES: Feature[] = [
  {
    icon: 'popcorn',
    title: 'Movies & series',
    body: 'A unified catalogue of films and full TV seasons with episode guides, ratings, and synopses.',
  },
  {
    icon: 'translate',
    title: 'Ugandan VJ translations',
    body: 'A dedicated collection of Ugandan video jockey translations you will not find anywhere else.',
  },
  {
    icon: 'download',
    title: 'Offline downloads',
    body: 'Save titles to your device and keep watching on the move — even with no connection.',
  },
  {
    icon: 'history',
    title: 'Continue watching',
    body: 'Pick up exactly where you left off across every device you use.',
  },
  {
    icon: 'notifications',
    title: 'New-release alerts',
    body: 'Push notifications when new movies, series and translations land.',
  },
  {
    icon: 'search',
    title: 'Search everything',
    body: 'Find titles by name, genre, VJ, or language in one fast search.',
  },
  {
    icon: 'moon',
    title: 'Built for late-night binges',
    body: 'A cinematic dark UI with ambient visuals that stays out of the way.',
  },
  {
    icon: 'devices',
    title: 'One key, every screen',
    body: 'Your access code unlocks Android, web, iPhone and TV — manage them together.',
  },
]

export interface ShowcaseShot {
  label: string
  src: string
}

export interface Showcase {
  id: string
  eyebrow: string
  title: string
  lead: string
  bullets: string[]
  cta: { label: string; href: string }
  variant: 'phone' | 'tv' | 'desktop'
  reverse?: boolean
  shots: ShowcaseShot[]
}

export const SHOWCASES: Showcase[] = [
  {
    id: 'android-app',
    eyebrow: 'Android app',
    title: 'The full cinema in your pocket',
    lead: 'The native Android app is the flagship experience — fast, offline-ready, and always up to date. Sideload the APK once and it keeps itself current.',
    bullets: [
      'Offline downloads with smart storage management',
      'Continue watching synced across devices',
      'Picture-in-picture and background playback',
      'New-release notifications the moment they drop',
    ],
    cta: { label: 'Download for Android', href: '/download#android' },
    variant: 'phone',
    shots: [
      { label: 'Home', src: '/screenshots/android-home.jpg' },
      { label: 'Details', src: '/screenshots/android-details.jpg' },
      { label: 'Player', src: '/screenshots/android-player.jpg' },
      { label: 'Search', src: '/screenshots/android-search.jpg' },
    ],
  },
  {
    id: 'web-app',
    eyebrow: 'Web & iPhone',
    title: 'No install needed — or install it anyway',
    lead: 'Open OlssonStreams in any browser and start watching instantly. On iPhone, add it to your home screen for a native feel with offline downloads.',
    bullets: [
      'Works on desktop, laptop, Android and iPhone browsers',
      'Installable PWA — app icon, full screen, offline support',
      'Same account, progress and downloads as the Android app',
      'Zero app-store friction — just open and watch',
    ],
    cta: { label: 'Open the web app', href: 'https://olsson-streams.pages.dev' },
    variant: 'desktop',
    reverse: true,
    shots: [
      { label: 'Home', src: '/screenshots/web-home.jpg' },
      { label: 'Search', src: '/screenshots/web-search.jpg' },
      { label: 'Details', src: '/screenshots/web-details.jpg' },
      { label: 'Player', src: '/screenshots/web-player.jpg' },
    ],
  },
  {
    id: 'tv-app',
    eyebrow: 'Smart TV',
    title: 'Built for the living room',
    lead: 'A dedicated Android TV app designed for the 10-foot experience — lean-back browsing, big artwork, and remote-first navigation.',
    bullets: [
      'D-pad friendly rails and grids',
      'Pair from your phone — never type codes with a remote',
      'Your own device slot on the same access code',
      'In-app updates keep the TV current',
    ],
    cta: { label: 'TV download & setup', href: '/download#tv' },
    variant: 'tv',
    shots: [
      { label: 'Home', src: '/screenshots/tv-home.jpg' },
      { label: 'Explore', src: '/screenshots/tv-explorer.jpg' },
      { label: 'Series', src: '/screenshots/tv-series-detail.jpg' },
      { label: 'Search', src: '/screenshots/tv-search.jpg' },
    ],
  },
]

export interface AccessPoint {
  title: string
  body: string
}

export const ACCESS_POINTS: AccessPoint[] = [
  {
    title: 'One code unlocks everything',
    body: 'A single access code covers your Android app, web app, iPhone install and TV — each on its own device slot.',
  },
  {
    title: 'Time-based access',
    body: 'Access runs on a simple monthly clock that starts the first time you redeem your code. No contracts.',
  },
  {
    title: 'Offline by design',
    body: 'Download titles while you have data and watch them anywhere — downloads are part of the plan, not an upsell trap.',
  },
  {
    title: 'TV pairing, made simple',
    body: 'The TV never needs your access code typed with a remote. Pair it from your phone or browser in seconds.',
  },
]

export interface Step {
  title: string
  body: string
}

export const STEPS: Step[] = [
  {
    title: 'Get your access code',
    body: 'Reach out on WhatsApp to get a code — new codes include a free month of streaming.',
  },
  {
    title: 'Install or open',
    body: 'Download the Android or TV APK, add the web app to your iPhone home screen, or just open it in any browser.',
  },
  {
    title: 'Redeem & press play',
    body: 'Enter your code once, pick a title, and start watching — your progress syncs everywhere.',
  },
]

export interface Faq {
  q: string
  a: string
}

export const FAQS: Faq[] = [
  {
    q: 'Is OlssonStreams free?',
    a: 'Every new access code comes with a free month of streaming — after that, monthly access is simple and affordable. The apps themselves are always free to install.',
  },
  {
    q: 'Does it work on iPhone?',
    a: 'Yes. Open the web app in Safari, tap Share, then "Add to Home Screen". It installs like a native app, keeps you signed in, and supports offline downloads.',
  },
  {
    q: 'How many devices can I use?',
    a: 'One access code covers one Android device, one web/iPhone install and one TV pairing simultaneously — so the whole household can watch.',
  },
  {
    q: 'Can I watch offline?',
    a: 'Yes. Android and the web app both support downloads, so you can save titles and watch without a connection.',
  },
  {
    q: 'Does it work on Smart TVs?',
    a: 'There is a dedicated Android TV app with a remote-friendly interface. Pair it from your phone or browser — you never type the code with a remote.',
  },
  {
    q: 'How do I get an access code?',
    a: 'Message us on WhatsApp and we will get you set up. Your access clock starts the first time you redeem the code.',
  },
]
