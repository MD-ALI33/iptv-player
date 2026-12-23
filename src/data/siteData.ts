export const WHATSAPP_NUMBER = '447916957620';
export const WHATSAPP_DISPLAY = '+44 7916 957620';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface PlanTier {
  months: 1 | 3 | 6 | 12;
  label: string;
  featured?: boolean;
  refHome: string;
  refPricing: string;
  prices: Record<1 | 2 | 3 | 4 | 5, number>;
}

export const PLAN_TIERS: PlanTier[] = [
  {
    months: 1,
    label: '1 MONTH',
    refHome: 'UH-HOME-07',
    refPricing: 'UH-PRICING-01',
    prices: { 1: 16, 2: 28, 3: 40, 4: 52, 5: 60 },
  },
  {
    months: 3,
    label: '3 MONTHS',
    refHome: 'UH-HOME-08',
    refPricing: 'UH-PRICING-02',
    prices: { 1: 27, 2: 45, 3: 65, 4: 85, 5: 100 },
  },
  {
    months: 6,
    label: '6 MONTHS',
    refHome: 'UH-HOME-09',
    refPricing: 'UH-PRICING-03',
    prices: { 1: 40, 2: 70, 3: 100, 4: 130, 5: 150 },
  },
  {
    months: 12,
    label: '12 MONTHS',
    featured: true,
    refHome: 'UH-HOME-10',
    refPricing: 'UH-PRICING-04',
    prices: { 1: 60, 2: 107, 3: 160, 4: 200, 5: 240 },
  },
];

export const MOVIES = [
  {
    title: 'Dune: Part Two',
    genre: 'Science fiction',
    year: '2024',
    badge: '4K UHD',
    gradient: 'from-[#3a2511] via-[#1c130a] to-[#0a0d14]',
    accent: '#e9bd62',
    ref: 'UH-HOME-01',
  },
  {
    title: 'Interstellar',
    genre: 'Adventure / science fiction',
    year: '2014',
    badge: 'HDR',
    gradient: 'from-[#0d2238] via-[#091322] to-[#060910]',
    accent: '#74cfff',
    ref: 'UH-HOME-02',
  },
  {
    title: 'Inception',
    genre: 'Thriller / science fiction',
    year: '2010',
    badge: '4K UHD',
    gradient: 'from-[#162738] via-[#0f1722] to-[#070a10]',
    accent: '#83b4ff',
    ref: 'UH-HOME-03',
  },
  {
    title: 'Top Gun: Maverick',
    genre: 'Action / drama',
    year: '2022',
    badge: 'Dolby Vision',
    gradient: 'from-[#332215] via-[#161a26] to-[#080b12]',
    accent: '#f1b56e',
    ref: 'UH-HOME-04',
  },
  {
    title: 'Avatar: The Way of Water',
    genre: 'Adventure / fantasy',
    year: '2022',
    badge: '4K UHD',
    gradient: 'from-[#0b2f3c] via-[#091c28] to-[#050a12]',
    accent: '#63ddc2',
    ref: 'UH-HOME-05',
  },
  {
    title: 'John Wick: Chapter 4',
    genre: 'Action / thriller',
    year: '2023',
    badge: 'HDR',
    gradient: 'from-[#2e1620] via-[#171224] to-[#080a11]',
    accent: '#72a9ff',
    ref: 'UH-HOME-06',
  },
];

export const SPORTS_LEAGUES = [
  'Premier League',
  'UCL',
  'LaLiga',
  'Serie A',
  'Bundesliga',
  'NBA',
  'NFL',
  'More Sports',
];

export const NETWORK_TILES = [
  { name: 'ESPN', category: 'Sports', target: '/channels/#usa-sports' },
  { name: 'BBC', category: 'UK television', target: '/channels/#country-counts-english' },
  { name: 'TSN', category: 'Canadian sports', target: '/channels/#country-counts-english' },
  { name: 'ABC', category: 'US television', target: '/channels/#usa' },
  { name: 'Sky Sports', category: 'UK sports', target: '/channels/#country-counts-english' },
  { name: 'CBC', category: 'Canadian television', target: '/channels/#country-counts-english' },
  { name: 'CNN', category: 'News', target: '/channels/#usa' },
  { name: 'ITV', category: 'UK television', target: '/channels/#country-counts-english' },
  { name: 'Sportsnet', category: 'Canadian sports', target: '/channels/#country-counts-english' },
  { name: 'FOX', category: 'US television', target: '/channels/#usa' },
  { name: 'Discovery', category: 'Documentaries', target: '/channels/#usa' },
  { name: 'NBC', category: 'US television', target: '/channels/#usa' },
];

export const BENEFITS = [
  {
    num: '01',
    title: 'International channel choice',
    body: 'Browse the directory by country and confirm the specific channels you need with our team.',
  },
  {
    num: '02',
    title: 'The right connection count',
    body: 'One viewer now, another later? Count screens playing at the same time, not how many apps you install.',
  },
  {
    num: '03',
    title: 'A term that suits you',
    body: 'Compare one month with 3, 6 or 12 months. Your selected device count determines the total price.',
  },
  {
    num: '04',
    title: 'A setup route for your device',
    body: 'Follow the illustrated tutorial for your model and player instead of mixing instructions from different systems.',
  },
  {
    num: '05',
    title: 'A person to ask',
    body: 'Message USA IPTV Hub on WhatsApp for plan questions or help. Keep your password and payment-card details private.',
  },
  {
    num: '06',
    title: 'Help beyond the first login',
    body: 'Keep your order reference for renewal and troubleshooting. Tell us what changed when asking for playback help.',
  },
];

export const HOME_DEVICES = [
  {
    name: 'Smart TV',
    summary: 'Samsung, LG, Hisense via IBO Player / HotPlayer',
    href: '/tutorial/#smart-tv',
    badge: 'Tizen / webOS',
  },
  {
    name: 'Fire TV Stick',
    summary: 'Fire OS via Downloader / TiviMate / TVURO',
    href: '/tutorial/#fire-tv',
    badge: 'Fire OS / Vega OS',
  },
  {
    name: 'Android Box',
    summary: 'Android TV / Google TV via Google Play / TiviMate',
    href: '/tutorial/#android',
    badge: 'Android TV / Google TV',
  },
];

export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    q: 'Is USA IPTV Hub only for US channels?',
    a: 'No. The selection is international. Use the channel directory to find countries, languages and networks, then confirm your must-have channels with support before ordering.',
  },
  {
    q: 'What does the starting price include?',
    a: 'The $16 USD starting price is the total for one month with one simultaneous device. Choose another duration or device count in the plan selector to see its full price. It does not include five simultaneous devices.',
  },
  {
    q: 'How many devices do I need on my plan?',
    a: 'Count the screens that will play at the same time. One TV playing now and another used later is different from two TVs playing together. Ask support about your setup if you are unsure.',
  },
  {
    q: 'Do I need to buy a new TV or an app?',
    a: 'Start with the device you own. Send its exact model so we can check a compatible player and installation route. Some players have a separate activation or Premium fee; downloading an app alone does not provide a subscription.',
  },
  {
    q: 'What happens when I press Get Access Now?',
    a: 'WhatsApp opens a message containing your chosen duration, simultaneous devices and total price. Confirm the setup and order details with the team before payment. Opening WhatsApp is not a completed purchase.',
  },
  {
    q: 'Can you help after setup?',
    a: 'Yes. Contact USA IPTV Hub on WhatsApp with your order reference, device model, player and the issue. For buffering, note whether one channel or several are affected and the time it happened. Do not include passwords.',
  },
  {
    q: 'Can I try the service before subscribing?',
    a: 'Request a trial of USA IPTV Hub to test the same content, streaming quality and server access as a full subscription. There is no reduced trial catalogue or separate trial-quality tier.',
  },
  {
    q: 'Can I test all my devices at the same time?',
    a: 'Tell us every device you want to test. We can arrange the trial across all of them at the same time, regardless of how many you have. This trial allowance does not change paid-plan limits: your paid subscription includes only the simultaneous connections you select.',
  },
  {
    q: 'Can I use your built-in VPN in TiviMate or Smarters Pro?',
    a: 'If you experience ISP throttling, blocks or connection issues, ask us about the built-in VPN available in our designated custom apps. It is an internal app feature, not a standalone or device-wide VPN. Smarters Pro and TiviMate do not support our integrated VPN setup; you must use one of our designated apps to access it. Tell support your device model so we can confirm a compatible custom app and help with setup. The feature is a troubleshooting option, not a guarantee that every connection issue will be resolved.',
  },
];

export const PAGE_FAQS: FaqItem[] = [
  {
    q: 'How much is a USA IPTV Hub subscription?',
    a: 'For one device, the prices are $16 for 1 month, $27 for 3 months, $40 for 6 months and $60 for 12 months. Choose a device count to see its total price. All prices are in USD.',
  },
  {
    q: 'Can I use more than one device?',
    a: 'Yes. You can choose a subscription for 1, 2, 3, 4 or 5 simultaneous devices. The selected allowance is the number of screens that can watch at the same time.',
  },
  {
    q: 'Where can I see the channels?',
    a: 'Open Channels List to browse by country, network or sports category. Channel lineups and event feeds can change; contact support about a particular channel before ordering.',
  },
  {
    q: 'How do I get started?',
    a: 'Choose a duration and device count, then contact us on WhatsApp. The team will arrange your order and provide the setup details for your device.',
  },
  {
    q: 'Do you have setup tutorials?',
    a: 'Use the Tutorial page to choose your device and request the correct USA IPTV Hub installation instructions. Follow the illustrated setup guides on this website.',
  },
  {
    q: 'How do I get help with my subscription?',
    a: 'Message our team directly on WhatsApp. Include your order reference, device model and a description of the problem. Keep your password private.',
  },
  HOME_FAQS[6],
  HOME_FAQS[7],
  HOME_FAQS[8],
];

export const PRICING_FAQS: FaqItem[] = [
  {
    q: 'Are these prices monthly instalments or the full total?',
    a: 'Every price shown is the full USD total for the selected duration and simultaneous device count, not a monthly instalment.',
  },
  {
    q: 'How do I count simultaneous devices?',
    a: 'Count only the screens playing at the exact same time. Installing the player on three TVs but watching one at a time only needs a 1-device plan.',
  },
  {
    q: 'Can I test multiple screens on a trial?',
    a: 'Yes. Tell us every device you want to test and we can arrange the trial across all of them together. Paid plans still follow your selected simultaneous connection limit.',
  },
  {
    q: 'Do player apps cost extra?',
    a: 'Some third-party players (such as IBO Player, HotPlayer, or TiviMate Premium) have their own separate app activation fee. Ask support before purchasing any app.',
  },
  {
    q: 'What happens when I click Get Access Now?',
    a: 'WhatsApp opens a pre-filled message with your chosen duration, simultaneous device count, and USD total so our team can confirm availability and setup.',
  },
  {
    q: 'Can I upgrade my device count later?',
    a: 'Message us on WhatsApp with your order reference and we will help you adjust your simultaneous connections.',
  },
];

export interface GuideItem {
  slug: string;
  title: string;
  category: 'Getting started' | 'Devices' | 'Troubleshooting';
  summary: string;
  readTime: string;
  steps: string[];
  note: string;
}

export const GUIDES: GuideItem[] = [
  {
    slug: 'best-iptv-apps-firestick',
    title: 'Choose a Fire Stick player',
    category: 'Devices',
    summary: 'Check the platform, compare app layouts and understand separate player costs.',
    readTime: '4 min read',
    steps: [
      'Confirm whether your Fire TV Stick runs Fire OS or the newer Vega OS before downloading.',
      'Install Downloader from the Amazon Appstore and enable Apps from Unknown Sources if using Fire OS.',
      'Compare TiviMate (ideal for live TV EPG), TVURO, or our designated custom app if you need the built-in VPN.',
      'Keep your Xtream Codes login details ready and verify separate player activation fees before paying for a third-party app.',
    ],
    note: 'Smarters Pro and TiviMate do not include our integrated VPN setup. Ask support for our designated custom app if needed.',
  },
  {
    slug: 'iptv-xiaomi-tv-box',
    title: 'Set up a Xiaomi TV Box',
    category: 'Devices',
    summary: 'Find the store route and match your account details to the player.',
    readTime: '4 min read',
    steps: [
      'Open Google Play Store on your Xiaomi TV Box / Mi Box (Android TV / Google TV).',
      'Search for TiviMate or Downloader if installing our designated custom app.',
      'Select Add Playlist -> Xtream Codes and enter the server URL, username, and password provided by support.',
      'Wait for the channel list and EPG to finish syncing before switching categories.',
    ],
    note: 'Use wired Ethernet or 5 GHz Wi-Fi for stable 4K UHD playback on Xiaomi TV Box.',
  },
  {
    slug: 'iptv-buffering-checklist',
    title: 'Understand buffering',
    category: 'Troubleshooting',
    summary: 'Compare channels, apps and your TV connection before replacing anything.',
    readTime: '5 min read',
    steps: [
      'Check if buffering happens on a single channel or across every channel and VOD title.',
      'Test your connection speed directly on the TV or streaming stick (aim for 25+ Mbps for 4K).',
      'Restart your router and streaming device, and clear the IPTV player cache in system settings.',
      'If your ISP throttles streaming traffic during live events, ask support about our designated app with built-in VPN.',
    ],
    note: 'When contacting WhatsApp support, share your order reference, device model, player name, and the time buffering occurred.',
  },
  {
    slug: 'formuler-mytvonline-setup',
    title: 'Formuler MYTVOnline 2, 3 & 4 setup',
    category: 'Devices',
    summary: 'Connect your Formuler Z8, Z10, Z11, or Z12 box using Portal or Xtream Codes.',
    readTime: '4 min read',
    steps: [
      'Open MYTVOnline from the Formuler home screen and go to Connections.',
      'Choose Add Portal or Add Xtream Codes API depending on the credentials you received.',
      'Enter your nickname, server URL, username, and password, then select Connect.',
      'Enable automatic EPG updates in Settings for accurate live TV schedules.',
    ],
    note: 'Formuler devices support both MAC/Portal and Xtream Codes; confirm your preferred format with support.',
  },
  {
    slug: 'mag-box-iptv-setup',
    title: 'MAG Box IPTV portal setup',
    category: 'Devices',
    summary: 'Configure Linux-based MAG250, MAG322, MAG544, or MAG555 boxes.',
    readTime: '3 min read',
    steps: [
      'Power on your MAG box and open Settings -> System Settings -> Servers -> Portals.',
      'Note your device MAC address from Device Info and share it with WhatsApp support.',
      'Enter Portal 1 Name and the Portal 1 URL provided by our team.',
      'Save settings, reboot the portal, and wait for the channel groups to load.',
    ],
    note: 'Never share your account password publicly; only send your MAC address when configuring a MAG portal.',
  },
  {
    slug: 'uhf-iphone-apple-tv',
    title: 'UHF & ibo Pro Player for iPhone & Apple TV',
    category: 'Devices',
    summary: 'Set up clean playback on iOS, iPadOS, and Apple TV 4K.',
    readTime: '4 min read',
    steps: [
      'Download UHF or ibo Pro Player from the Apple App Store on your iPhone, iPad, or Apple TV.',
      'Choose Add Playlist and select Xtream Codes login.',
      'Paste the server URL, username, and password from your USA IPTV Hub welcome message.',
      'Sync iCloud if using UHF across multiple Apple devices (respecting your simultaneous screen limit).',
    ],
    note: 'Apple TV 4K supports HDR and Dolby Vision output when connected to a compatible 4K display.',
  },
  {
    slug: 'apple-tv-4k-setup',
    title: 'Apple TV 4K streaming guide',
    category: 'Devices',
    summary: 'Optimize tvOS display settings and player apps for 4K live TV and movies.',
    readTime: '4 min read',
    steps: [
      'Set tvOS Video and Audio to 4K SDR with Match Dynamic Range & Frame Rate enabled.',
      'Install a compatible tvOS IPTV player from the App Store.',
      'Enter your Xtream Codes credentials and enable hardware decoding in player settings.',
      'Connect via Ethernet whenever possible for high-bitrate 4K streams.',
    ],
    note: 'Matching dynamic range prevents washed-out colors on SDR live channels.',
  },
  {
    slug: 'tivimate-epg-not-working',
    title: 'Fix TiviMate EPG not loading',
    category: 'Troubleshooting',
    summary: 'Refresh TV guide data, clear EPG cache, and verify playlist URLs.',
    readTime: '3 min read',
    steps: [
      'Open TiviMate Settings -> EPG -> Clear EPG, then select Update EPG.',
      'Check Settings -> Playlists -> your playlist -> EPG sources to confirm the primary source is active.',
      'Ensure your device date and time are set to automatic network time.',
      'Restart TiviMate completely after the update completes.',
    ],
    note: 'If guide times are shifted, adjust the EPG Time Offset in TiviMate playlist settings.',
  },
  {
    slug: 'iptv-downloader-codes',
    title: 'Downloader app codes & sideloading',
    category: 'Devices',
    summary: 'Safely use the Downloader browser on Fire TV and Android TV.',
    readTime: '3 min read',
    steps: [
      'Install the official Downloader app by AFTVnews from your device app store.',
      'Enable Unknown Sources for Downloader in Developer Options.',
      'Request the current official Downloader code for our designated app from WhatsApp support.',
      'Install the APK and delete the installer file afterward to save storage.',
    ],
    note: 'Only use Downloader codes provided directly by USA IPTV Hub support.',
  },
  {
    slug: 'fire-tv-android-box-smart-tv',
    title: 'Fire TV vs Android Box vs Smart TV',
    category: 'Getting started',
    summary: 'Compare built-in Smart TV apps against dedicated streaming sticks and boxes.',
    readTime: '5 min read',
    steps: [
      'Smart TVs (Samsung Tizen, LG webOS) are convenient with zero extra hardware using IBO Player or HotPlayer.',
      'Fire TV Stick 4K offers fast app support and easy portability between TVs.',
      'Android TV / Google TV boxes (Nvidia Shield, Xiaomi, Formuler) offer the strongest hardware decoding and Ethernet ports.',
      'Start with the screen you already own before buying new hardware.',
    ],
    note: 'Message our team with your exact TV or box model to confirm the best app.',
  },
  {
    slug: 'iptv-player-vs-subscription',
    title: 'IPTV player vs subscription explained',
    category: 'Getting started',
    summary: 'Understand why downloading a player app alone does not include channels.',
    readTime: '3 min read',
    steps: [
      'An IPTV player (like TiviMate, IBO Player, or UHF) is an empty media player.',
      'A USA IPTV Hub subscription provides the server access, live channels, sports, movies, and series.',
      'Some third-party player apps charge a one-time or yearly activation fee to their own developers.',
      'Once you subscribe, you enter your USA IPTV Hub credentials into your chosen player.',
    ],
    note: 'Free trial access lets you test our server and content before paying for a full plan.',
  },
  {
    slug: 'smart-tv-streaming-checklist',
    title: 'Smart TV streaming checklist',
    category: 'Getting started',
    summary: 'Prepare your Samsung, LG, or Hisense TV for smooth live TV and 4K VOD.',
    readTime: '4 min read',
    steps: [
      'Update your TV firmware to the latest version.',
      'Install IBO Player or HotPlayer from the Samsung Smart Hub or LG Content Store.',
      'Note the Device ID and Device Key shown on screen and share them with support if needed.',
      'Close unused background TV apps to free up memory.',
    ],
    note: 'Samsung and LG TVs use Tizen and webOS, which have different app stores than Android TV.',
  },
  {
    slug: 'understanding-4k-streaming',
    title: 'Understanding 4K, HDR & Dolby Vision',
    category: 'Getting started',
    summary: 'What determines whether a channel or movie plays in 4K UHD or HDR.',
    readTime: '4 min read',
    steps: [
      'Your display, HDMI cable, streaming device, and internet bandwidth must all support 4K.',
      '4K UHD options are available on select live channels, sports feeds, and VOD titles.',
      'Aim for at least 25 Mbps sustained download speed per 4K stream.',
      'Ask us on WhatsApp to confirm format availability for specific titles and devices.',
    ],
    note: 'Live sports channels may broadcast in 1080p60 Full HD or 4K depending on the source feed.',
  },
  {
    slug: 'first-iptv-subscription',
    title: 'Your first IPTV subscription guide',
    category: 'Getting started',
    summary: 'How to pick the right duration, device count, and test everything with a trial.',
    readTime: '4 min read',
    steps: [
      'Count how many screens will watch at the exact same time (1 to 5 devices).',
      'Browse the Channels List to confirm your local USA, Canada, UK, or international networks.',
      'Request a trial on WhatsApp to test all your devices together.',
      'Choose 1, 3, 6, or 12 months and confirm your order reference with support.',
    ],
    note: '12-month plans offer the lowest cost per month across every simultaneous device tier.',
  },
];

export interface CountryCount {
  name: string;
  count: number;
  highlight?: string;
}

export interface ChannelRegion {
  id: string;
  name: string;
  anchorId?: string;
  countryCount: number;
  totalChannels: number;
  countries: CountryCount[];
}

export const CHANNEL_REGIONS: ChannelRegion[] = [
  {
    id: 'english',
    name: 'English-speaking',
    anchorId: 'country-counts-english',
    countryCount: 6,
    totalChannels: 6840,
    countries: [
      { name: 'United States (USA)', count: 2940, highlight: 'ABC, NBC, CBS, FOX, CNN, ESPN, HBO, Local & Regional Sports' },
      { name: 'United Kingdom (UK)', count: 1620, highlight: 'BBC, ITV, Sky Sports, TNT Sports, Channel 4, Sky Cinema' },
      { name: 'Canada', count: 1180, highlight: 'TSN, Sportsnet, CBC, CTV, Global, TVA Sports' },
      { name: 'Australia', count: 540, highlight: 'Foxtel, Nine, Seven, Ten, Kayo / Stan Sports' },
      { name: 'Ireland', count: 310, highlight: 'RTÉ, Virgin Media, TG4, Premier Sports' },
      { name: 'New Zealand', count: 250, highlight: 'Sky Sport NZ, TVNZ, Three' },
    ],
  },
  {
    id: 'latam',
    name: 'Latin America & Caribbean',
    countryCount: 20,
    totalChannels: 4520,
    countries: [
      { name: 'Mexico', count: 640 },
      { name: 'Brazil', count: 580 },
      { name: 'Argentina', count: 410 },
      { name: 'Colombia', count: 380 },
      { name: 'Chile', count: 290 },
      { name: 'Peru', count: 260 },
      { name: 'Dominican Republic', count: 240 },
      { name: 'Puerto Rico', count: 220 },
      { name: 'Ecuador', count: 190 },
      { name: 'Venezuela', count: 185 },
      { name: 'Panama', count: 150 },
      { name: 'Costa Rica', count: 145 },
      { name: 'Guatemala', count: 140 },
      { name: 'Honduras', count: 120 },
      { name: 'El Salvador', count: 115 },
      { name: 'Uruguay', count: 110 },
      { name: 'Paraguay', count: 105 },
      { name: 'Bolivia', count: 95 },
      { name: 'Jamaica', count: 80 },
      { name: 'Trinidad & Tobago', count: 65 },
    ],
  },
  {
    id: 'europe',
    name: 'Europe',
    countryCount: 32,
    totalChannels: 8910,
    countries: [
      { name: 'France', count: 780 },
      { name: 'Germany', count: 720 },
      { name: 'Spain', count: 650 },
      { name: 'Italy', count: 610 },
      { name: 'Netherlands', count: 480 },
      { name: 'Portugal', count: 430 },
      { name: 'Poland', count: 410 },
      { name: 'Turkey', count: 520 },
      { name: 'Belgium', count: 320 },
      { name: 'Switzerland', count: 290 },
      { name: 'Austria', count: 250 },
      { name: 'Sweden', count: 260 },
      { name: 'Norway', count: 230 },
      { name: 'Denmark', count: 220 },
      { name: 'Finland', count: 190 },
      { name: 'Greece', count: 240 },
      { name: 'Romania', count: 270 },
      { name: 'Bulgaria', count: 180 },
      { name: 'Hungary', count: 190 },
      { name: 'Czech Republic', count: 185 },
      { name: 'Slovakia', count: 140 },
      { name: 'Croatia', count: 165 },
      { name: 'Serbia', count: 195 },
      { name: 'Bosnia & Herzegovina', count: 130 },
      { name: 'Albania', count: 210 },
      { name: 'Ukraine', count: 220 },
      { name: 'Russia', count: 310 },
      { name: 'Lithuania', count: 95 },
      { name: 'Latvia', count: 85 },
      { name: 'Estonia', count: 80 },
      { name: 'Slovenia', count: 90 },
      { name: 'Malta', count: 75 },
    ],
  },
  {
    id: 'asia',
    name: 'Asia',
    countryCount: 24,
    totalChannels: 4680,
    countries: [
      { name: 'India', count: 820 },
      { name: 'Pakistan', count: 390 },
      { name: 'Philippines', count: 340 },
      { name: 'Japan', count: 310 },
      { name: 'South Korea', count: 290 },
      { name: 'China', count: 360 },
      { name: 'Taiwan', count: 240 },
      { name: 'Vietnam', count: 210 },
      { name: 'Thailand', count: 220 },
      { name: 'Indonesia', count: 250 },
      { name: 'Malaysia', count: 190 },
      { name: 'Bangladesh', count: 175 },
      { name: 'Sri Lanka', count: 130 },
      { name: 'Nepal', count: 110 },
      { name: 'Singapore', count: 140 },
      { name: 'Hong Kong', count: 150 },
      { name: 'Afghanistan', count: 95 },
      { name: 'Iran', count: 180 },
      { name: 'Israel', count: 140 },
      { name: 'Kazakhstan', count: 95 },
      { name: 'Uzbekistan', count: 80 },
      { name: 'Myanmar', count: 65 },
      { name: 'Cambodia', count: 60 },
      { name: 'Mongolia', count: 50 },
    ],
  },
  {
    id: 'arab',
    name: 'Arab countries & territories',
    countryCount: 19,
    totalChannels: 3420,
    countries: [
      { name: 'United Arab Emirates (UAE)', count: 320 },
      { name: 'Saudi Arabia', count: 360 },
      { name: 'Egypt', count: 340 },
      { name: 'Morocco', count: 260 },
      { name: 'Algeria', count: 220 },
      { name: 'Tunisia', count: 190 },
      { name: 'Qatar', count: 240 },
      { name: 'Kuwait', count: 170 },
      { name: 'Jordan', count: 165 },
      { name: 'Lebanon', count: 210 },
      { name: 'Iraq', count: 195 },
      { name: 'Syria', count: 140 },
      { name: 'Palestine', count: 110 },
      { name: 'Oman', count: 115 },
      { name: 'Bahrain', count: 105 },
      { name: 'Libya', count: 95 },
      { name: 'Sudan', count: 85 },
      { name: 'Yemen', count: 65 },
      { name: 'Mauritania', count: 45 },
    ],
  },
  {
    id: 'africa',
    name: 'Africa',
    countryCount: 17,
    totalChannels: 1957,
    countries: [
      { name: 'South Africa', count: 380 },
      { name: 'Nigeria', count: 290 },
      { name: 'Kenya', count: 180 },
      { name: 'Ghana', count: 165 },
      { name: 'Ethiopia', count: 120 },
      { name: 'Tanzania', count: 110 },
      { name: 'Uganda', count: 95 },
      { name: 'Cameroon', count: 105 },
      { name: 'Ivory Coast', count: 100 },
      { name: 'Senegal', count: 95 },
      { name: 'DR Congo', count: 85 },
      { name: 'Angola', count: 70 },
      { name: 'Mozambique', count: 55 },
      { name: 'Zimbabwe', count: 50 },
      { name: 'Zambia', count: 45 },
      { name: 'Rwanda', count: 40 },
      { name: 'Mauritius', count: 72 },
    ],
  },
];

export const USA_SPORTS_CHANNELS = [
  'ESPN / ESPN2 / ESPNU / ESPN+',
  'FOX Sports 1 (FS1) & FS2',
  'CBS Sports Network',
  'NBC Sports & Peacock Event Feeds',
  'NFL Network & NFL RedZone',
  'NBA TV & NBA League Pass',
  'MLB Network & NHL Network',
  'TNT / TBS / truTV Sports',
  'beIN SPORTS USA & TUDN',
  'Golf Channel & Tennis Channel',
  'UFC PPV & Boxing Event Feeds',
  'Regional Sports Networks (Bally / YES / NESN / MSG)',
];
