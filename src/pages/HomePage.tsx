import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Film,
  Globe,
  MonitorPlay,
  Pause,
  Play,
  ShieldCheck,
  Smartphone,
  Trophy,
  Tv,
  Wifi,
} from 'lucide-react';
import { FaqAccordion } from '@/components/FaqAccordion';
import { Layout } from '@/components/Layout';
import { useMotion } from '@/components/MotionContext';
import { PricingSection } from '@/components/PricingSection';
import { SeoHead } from '@/components/SeoHead';
import {
  BENEFITS,
  buildWhatsAppUrl,
  HOME_DEVICES,
  HOME_FAQS,
  MOVIES,
  NETWORK_TILES,
  SPORTS_LEAGUES,
} from '@/data/siteData';

const BENEFIT_ICONS = [Globe, Tv, MonitorPlay, Smartphone, ShieldCheck, Wifi];

export function HomePage() {
  const { paused, togglePaused } = useMotion();

  const trialHeroUrl = buildWhatsAppUrl(
    'Hi, I would like a trial. Please help me set it up on all the devices I want to test at the same time.\n\nRef: UH-HOME-TRIAL-HERO'
  );
  const trialSectionUrl = buildWhatsAppUrl(
    'Hi, I would like a trial. Please help me set it up on all the devices I want to test at the same time.\n\nRef: UH-HOME-TRIAL'
  );
  const closingSupportUrl = buildWhatsAppUrl(
    'Hi, I would like help with a subscription.\n\nRef: UH-HOME-11'
  );

  return (
    <Layout homeBlurb>
      <SeoHead
        title="USA IPTV Hub | 4K IPTV Subscriptions for the USA, Canada & UK"
        description="Live TV, movies, series and sports in HD, Full HD and 4K where available. Plans from $16 USD, on Smart TV, Fire TV, Android Box, iPhone, iPad and computers."
        faqs={HOME_FAQS}
      />

      {/* SECTION 0: HERO */}
      <section
        id="hero"
        className="relative overflow-hidden bg-[#020710] pt-10 md:pt-16 pb-0"
      >
        {/* Background Cinema Image + Pan + Scrim */}
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
          <img
            src="/images/hero-cinema.jpg"
            alt=""
            className="animate-cinema-pan h-full w-full object-cover object-right opacity-80"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #020710f2 0%, #020710d8 38%, #02071066 65%, #02071033 100%), linear-gradient(0deg, #020710 0%, transparent 32%)',
            }}
          />
          <div className="animate-cinema-light pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#258cff]/10 to-transparent" />
        </div>

        <div className="wrap relative z-10 pb-10 md:pb-14">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#258cff]" aria-hidden="true" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#72a9ff]">
                LIVE TV / MOVIES / SERIES / SPORTS
              </span>
            </div>

            <button
              type="button"
              onClick={togglePaused}
              aria-label={paused ? 'Resume background motion' : 'Pause motion'}
              title={paused ? 'Resume motion' : 'Pause motion'}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#303948] bg-[#0d1016]/85 text-[#a8b0bf] backdrop-blur-sm transition hover:border-[#72a9ff] hover:text-white"
            >
              {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            </button>
          </div>

          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <h1 className="text-[30px] sm:text-[38px] lg:text-[48px] 2xl:text-[54px] font-extrabold leading-[1.18] lg:leading-[1.15] tracking-[-0.025em] text-white max-w-[740px]">
                4K IPTV Subscriptions for the USA, Canada &amp; UK
              </h1>

              {/* Format Badges */}
              <div className="mt-6 grid grid-cols-3 gap-2.5 max-w-[310px]">
                <div className="flex flex-col overflow-hidden rounded-[6px] border border-[#e9bd62] bg-[#1c160c] text-center">
                  <span className="bg-[#f0ca72] py-0.5 text-[13px] font-extrabold leading-tight text-[#241704]">
                    4K
                  </span>
                  <span className="py-1 text-[9px] font-extrabold tracking-[0.08em] text-[#ffe3a0]">
                    ULTRA HD
                  </span>
                </div>

                <div className="flex flex-col justify-between overflow-hidden rounded-[6px] border border-[#8cb0c9] bg-[#10141b] text-center">
                  <span className="flex-1 flex items-center justify-center text-[15px] font-extrabold tracking-wide text-white">
                    HDR
                  </span>
                  <span
                    className="h-[4px] w-full"
                    style={{
                      background:
                        'linear-gradient(90deg, #63ddc2 0 33%, #74cfff 33% 66%, #f1b56e 66%)',
                    }}
                  />
                </div>

                <div className="flex flex-col items-center justify-center rounded-[6px] border border-[#c9d1dc] bg-[#f0f3f8] px-2 py-1 text-center text-[#12151c]">
                  <span className="text-[12px] font-extrabold leading-tight">Dolby</span>
                  <span className="text-[9px] font-extrabold tracking-[0.12em]">VISION</span>
                </div>
              </div>

              <p className="mt-5 max-w-[560px] text-[14px] md:text-[15px] leading-[1.7] text-[#dce5f4]">
                Live TV, movies and series. Ask us on WhatsApp to confirm which formats are
                available for your titles and device.
              </p>

              {/* 4 Entertainment & Regions Items */}
              <ul className="mt-5 grid grid-cols-2 sm:flex sm:flex-wrap gap-x-6 gap-y-2.5 text-[13px] font-semibold text-[#dce5f4]">
                <li className="inline-flex items-center gap-2">
                  <Tv className="h-4 w-4 text-[#28a8ff]" />
                  <span>Live TV</span>
                </li>
                <li className="inline-flex items-center gap-2">
                  <Film className="h-4 w-4 text-[#28a8ff]" />
                  <span>Movies &amp; Series</span>
                </li>
                <li className="inline-flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-[#28a8ff]" />
                  <span>Sports</span>
                </li>
                <li className="inline-flex items-center gap-2">
                  <Globe className="h-4 w-4 text-[#28a8ff]" />
                  <span>International channels</span>
                </li>
              </ul>

              {/* 3 Hero CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={trialHeroUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sheen inline-flex items-center justify-center rounded-[7px] bg-gradient-to-r from-[#0862f5] to-[#258cff] px-6 py-3.5 text-[14px] font-bold text-white"
                >
                  Request a trial
                </a>
                <a
                  href="#pricing"
                  className="btn-sheen inline-flex items-center justify-center rounded-[7px] bg-[#1263e8] px-6 py-3.5 text-[14px] font-bold text-white hover:bg-[#1769f5]"
                >
                  View Plans
                </a>
                <Link
                  to="/tutorial/"
                  className="inline-flex items-center justify-center rounded-[7px] border border-[#303948] bg-[#0d1016]/90 px-5 py-3.5 text-[14px] font-bold text-[#dce5f4] transition hover:border-[#72a9ff] hover:text-white"
                >
                  Setup Guide
                </Link>
              </div>

              <p className="mt-4 text-[13px] text-[#a1b5d0]">
                Same content, quality and server access as a paid subscription. Test all your
                screens together.
              </p>
            </div>

            {/* Experience Badge */}
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="inline-flex items-center gap-3.5 rounded-[8px] border border-[#f0ca72]/45 bg-[#101319]/95 px-5 py-3.5 backdrop-blur-md">
                <span className="text-[32px] font-extrabold leading-none text-[#f0ca72]">7</span>
                <span className="text-[12px] font-bold leading-snug text-[#fff0ce]">
                  years of streaming
                  <br />
                  experience
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Stat Hero Facts Bar */}
        <div className="relative z-10 border-t border-[#23639b]/60">
          <div
            className="backdrop-blur-md"
            style={{
              background: 'linear-gradient(110deg, #06101ddf, #072039bd, #061323e6)',
            }}
          >
            <div className="wrap grid grid-cols-3 divide-x divide-[#244e75]/70">
              <div className="py-4 md:py-5 pr-3 md:px-6 flex flex-col md:flex-row md:items-center gap-1 md:gap-4">
                <span className="text-[20px] md:text-[28px] font-extrabold text-white">118</span>
                <span className="text-[10px] md:text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#83b4ff]">
                  COUNTRIES &amp; TERRITORIES
                </span>
              </div>
              <div className="py-4 md:py-5 px-3 md:px-6 flex flex-col md:flex-row md:items-center gap-1 md:gap-4">
                <span className="text-[20px] md:text-[28px] font-extrabold text-white">
                  1-5 devices
                </span>
                <span className="text-[10px] md:text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#83b4ff]">
                  SIMULTANEOUS CONNECTIONS
                </span>
              </div>
              <div className="py-4 md:py-5 pl-3 md:px-6 flex flex-col md:flex-row md:items-center gap-1 md:gap-4">
                <span className="text-[20px] md:text-[28px] font-extrabold text-white">
                  From $16
                </span>
                <span className="text-[10px] md:text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#83b4ff]">
                  ONE MONTH / ONE DEVICE
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: MOVIES */}
      <section id="movies" className="bg-[#050608] py-[44px] md:py-[88px] border-t border-[#141c2b]">
        <div className="wrap">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#72a9ff]">
            The big-screen feeling
          </span>
          <h2 className="mt-2 text-[29px] md:text-[40px] font-extrabold leading-[1.15] tracking-[-0.02em] text-white">
            Find something worth staying in for.
          </h2>
          <p className="mt-3 max-w-[640px] text-[15px] leading-[1.7] text-[#a8b0bf]">
            Browse the movie artwork, then ask about the titles and series on your own watchlist.
          </p>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {MOVIES.map((movie) => {
              const url = buildWhatsAppUrl(
                `Hi, I would like to check availability for "${movie.title}" and similar titles on USA IPTV Hub.\n\nRef: ${movie.ref}`
              );
              return (
                <a
                  key={movie.title}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[8px] border border-[#253145] transition-all duration-200 hover:-translate-y-1.5 hover:border-[#55a8ff]"
                >
                  <div
                    className={`relative aspect-[2/3] w-full bg-gradient-to-b ${movie.gradient} p-4 flex flex-col justify-between overflow-hidden`}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-30 transition-transform duration-300 group-hover:scale-105"
                      style={{
                        background: `radial-gradient(circle at 65% 25%, ${movie.accent}44, transparent 60%)`,
                      }}
                    />
                    <div className="relative z-10 flex items-center justify-between">
                      <span
                        className="rounded-[4px] border px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider"
                        style={{
                          borderColor: `${movie.accent}66`,
                          color: movie.accent,
                          backgroundColor: '#05080dcc',
                        }}
                      >
                        {movie.badge}
                      </span>
                      <span className="text-[11px] font-bold text-[#a8b0bf]">{movie.year}</span>
                    </div>

                    <div className="relative z-10">
                      <h3 className="text-[15px] font-extrabold leading-snug text-white group-hover:text-[#76b8ff] transition-colors">
                        {movie.title}
                      </h3>
                      <p className="mt-1 text-[12px] text-[#a8b0bf]">{movie.genre}</p>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>

          <p className="mt-5 text-[12px] text-[#8d99ae]">
            Featured artwork is for discovery. Ask us to confirm each title&apos;s current
            availability before ordering.
          </p>
        </div>
      </section>

      {/* SECTION 2: SPORTS */}
      <section id="sports" className="bg-[#05080d] py-[44px] md:py-[88px] border-t border-[#141c2b]">
        <div className="wrap">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#72a9ff]">
            For the fans
          </span>
          <h2 className="mt-2 text-[29px] md:text-[40px] font-extrabold leading-[1.15] tracking-[-0.02em] text-white">
            Make a plan for match night.
          </h2>
          <p className="mt-3 max-w-[640px] text-[15px] leading-[1.7] text-[#a8b0bf]">
            Browse country lineups, then ask support to confirm the channel or event you want.
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              to="/channels/#usa-sports"
              className="group relative min-h-[280px] md:min-h-[360px] overflow-hidden rounded-[8px] border border-[#253145] transition-all duration-200 hover:border-[#55a8ff]"
            >
              <img
                src="/images/sports-football.jpg"
                alt="Football match night under stadium floodlights"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#04070d] via-[#04070d]/55 to-transparent"
              />
              <div className="relative z-10 flex h-full flex-col justify-end p-6 md:p-8">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#72a9ff]">
                  MATCH DAY
                </span>
                <h3 className="mt-1.5 text-[28px] md:text-[32px] font-extrabold text-white">
                  Football
                </h3>
                <p className="mt-1 text-[14px] text-[#dce5f4]">
                  The rivalry. The atmosphere. The final whistle.
                </p>
              </div>
            </Link>

            <Link
              to="/channels/#usa-sports"
              className="group relative min-h-[280px] md:min-h-[360px] overflow-hidden rounded-[8px] border border-[#253145] transition-all duration-200 hover:border-[#55a8ff]"
            >
              <img
                src="/images/sports-basketball.jpg"
                alt="Basketball courtside action"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#04070d] via-[#04070d]/55 to-transparent"
              />
              <div className="relative z-10 flex h-full flex-col justify-end p-6 md:p-8">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#72a9ff]">
                  COURTSIDE
                </span>
                <h3 className="mt-1.5 text-[28px] md:text-[32px] font-extrabold text-white">
                  Basketball
                </h3>
                <p className="mt-1 text-[14px] text-[#dce5f4]">
                  Big plays, close games and last-second drama.
                </p>
              </div>
            </Link>
          </div>

          {/* Continuous League Carousel */}
          <div className="mt-7 overflow-hidden rounded-[8px] border border-[#1d2738] bg-[#080d16] py-3.5">
            <div className="animate-logo-scroll flex w-max items-center">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center gap-3 px-2">
                  {SPORTS_LEAGUES.map((league) => (
                    <span
                      key={`${dup}-${league}`}
                      className="rounded-full border border-[#253145] bg-[#0d1320] px-4 py-1.5 text-[12px] font-bold text-[#dce5f4]"
                    >
                      {league}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <Link
              to="/channels/#usa-sports"
              className="group inline-flex items-center gap-2 text-[14px] font-bold text-[#72a9ff] hover:text-white transition-colors"
            >
              <span>Explore sports channels</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <p className="text-[12px] text-[#8d99ae]">
              Coverage depends on the channel, region and event. Confirm the match you want with
              support.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: NETWORKS */}
      <section
        id="networks"
        className="bg-[#080b10] py-[44px] md:py-[56px] border-t border-[#141c2b]"
      >
        <div className="wrap">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#72a9ff]">
            Across the dial
          </span>
          <h2 className="mt-2 text-[26px] md:text-[30px] font-extrabold leading-[1.2] text-white">
            Your familiar channels. More to explore.
          </h2>
          <p className="mt-2 max-w-[640px] text-[14px] leading-[1.7] text-[#a8b0bf]">
            Browse channel counts by country. Ask support to confirm specific networks and
            languages.
          </p>
        </div>

        <div className="mt-7 overflow-hidden">
          <div className="animate-logo-scroll flex w-max items-stretch">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-stretch gap-3.5 px-2">
                {NETWORK_TILES.map((tile) => (
                  <Link
                    key={`${dup}-${tile.name}`}
                    to={tile.target}
                    className="flex w-[168px] flex-col justify-between rounded-[7px] border border-[#253145] bg-[#0d121c] px-4 py-4 transition hover:border-[#55a8ff] hover:bg-[#121928]"
                  >
                    <span className="text-[16px] font-extrabold tracking-tight text-white">
                      {tile.name}
                    </span>
                    <span className="mt-2 text-[11px] font-semibold text-[#83b4ff]">
                      {tile.category}
                    </span>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: FREE TRIAL & BUILT-IN VPN */}
      <section
        id="free-trial"
        className="bg-[#0a0e16] py-[44px] md:py-[80px] border-t border-[#182233]"
      >
        <div className="wrap">
          <div className="max-w-[740px]">
            <h2 className="text-[29px] md:text-[40px] font-extrabold leading-[1.15] tracking-[-0.02em] text-white">
              Try it before you subscribe.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#a8b0bf]">
              Request a trial of USA IPTV Hub to test the same content, streaming quality and server
              access as a full subscription. There is no reduced trial catalogue or separate
              trial-quality tier.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-[8px] border border-[#253145] bg-[#0d121b] p-6 md:p-7">
              <h3 className="text-[19px] font-extrabold text-white">
                Test all your screens together
              </h3>
              <p className="mt-3 text-[14px] leading-[1.7] text-[#a8b0bf]">
                Tell us every device you want to test. We can arrange the trial across all of them
                at the same time, regardless of how many you have. This trial allowance does not
                change paid-plan limits: your paid subscription includes only the simultaneous
                connections you select.
              </p>
            </div>

            <div className="rounded-[8px] border border-[#253145] bg-[#0d121b] p-6 md:p-7">
              <h3 className="text-[19px] font-extrabold text-white">
                Built-in VPN in our designated apps
              </h3>
              <p className="mt-3 text-[14px] leading-[1.7] text-[#a8b0bf]">
                If you experience ISP throttling, blocks or connection issues, ask us about the
                built-in VPN available in our designated custom apps. It is an internal app feature,
                not a standalone or device-wide VPN. Smarters Pro and TiviMate do not support our
                integrated VPN setup; you must use one of our designated apps to access it.
              </p>
              <p className="mt-3 text-[13px] leading-[1.7] text-[#8d99ae]">
                Tell support your device model so we can confirm a compatible custom app and help
                with setup. The feature is a troubleshooting option, not a guarantee that every
                connection issue will be resolved.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={trialSectionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen inline-flex items-center justify-center rounded-[7px] bg-gradient-to-r from-[#0862f5] to-[#258cff] px-6 py-3.5 text-[14px] font-bold text-white"
            >
              Request a trial
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center justify-center rounded-[7px] border border-[#303948] bg-[#0d1016] px-6 py-3.5 text-[14px] font-bold text-[#dce5f4] transition hover:border-[#72a9ff] hover:text-white"
            >
              Compare paid plans
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 5: PRICING */}
      <PricingSection variant="home" id="pricing" />

      {/* SECTION 6: BENEFITS */}
      <section
        id="benefits"
        className="bg-[#070a0f] py-[44px] md:py-[72px] border-t border-[#182233]"
      >
        <div className="wrap">
          <h2 className="text-[29px] md:text-[40px] font-extrabold leading-[1.15] tracking-[-0.02em] text-white">
            The details behind your plan.
          </h2>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-[#253145] rounded-[8px] overflow-hidden divide-y md:divide-y-0 md:gap-px bg-[#253145]">
            {BENEFITS.map((item, idx) => {
              const Icon = BENEFIT_ICONS[idx % BENEFIT_ICONS.length];
              return (
                <article
                  key={item.num}
                  className="group bg-[#070a0f] p-6 md:p-7 transition-colors hover:bg-[#101827]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-extrabold tracking-[0.14em] text-[#72a9ff]">
                      {item.num}
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-[7px] border border-[#253145] bg-[#0d1422] text-[#72a9ff] transition-transform duration-200 group-hover:-translate-y-1">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="mt-5 text-[19px] font-extrabold text-white">{item.title}</h3>
                  <p className="mt-2.5 text-[14px] leading-[1.7] text-[#a8b0bf]">{item.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: YOUR DEVICE */}
      <section
        id="your-device"
        className="bg-[#05080d] py-[44px] md:py-[72px] border-t border-[#182233]"
      >
        <div className="wrap">
          <div className="max-w-[660px]">
            <h2 className="text-[29px] md:text-[40px] font-extrabold leading-[1.15] tracking-[-0.02em] text-white">
              Start with the screen you own.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#a8b0bf]">
              Your device model determines the player and installation route. Find your tutorial
              before buying new equipment.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {HOME_DEVICES.map((dev) => (
              <Link
                key={dev.name}
                to={dev.href}
                className="group flex flex-col justify-between rounded-[8px] border border-[#253145] bg-[#0b1019] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#428cff]"
              >
                <div>
                  <span className="inline-block rounded-[4px] border border-[#253145] bg-[#111927] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#83b4ff]">
                    {dev.badge}
                  </span>
                  <h3 className="mt-4 text-[23px] font-extrabold text-white">{dev.name}</h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#a8b0bf]">{dev.summary}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-bold text-[#72a9ff] group-hover:text-white transition-colors">
                  <span>View setup help</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: START HERE / GUIDES */}
      <section
        id="start-here"
        className="bg-[#070a0f] py-[44px] md:py-[80px] border-t border-[#182233]"
      >
        <div className="wrap">
          <div className="max-w-[680px]">
            <h2 className="text-[29px] md:text-[40px] font-extrabold leading-[1.15] tracking-[-0.02em] text-white">
              A clearer route from question to watching.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#a8b0bf]">
              New to the service? Read{' '}
              <Link
                to="/iptv-subscription/"
                className="font-semibold text-[#72a9ff] underline underline-offset-4 hover:text-white"
              >
                how to choose and order your subscription
              </Link>
              . Already choosing a player or solving a problem? Start with one of these guides.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            <Link
              to="/guides/best-iptv-apps-firestick/"
              className="group flex flex-col justify-between rounded-[8px] border border-[#253145] bg-[#0c111b] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#428cff]"
            >
              <div>
                <h3 className="text-[19px] font-extrabold text-white">Choose a Fire Stick player</h3>
                <p className="mt-2.5 text-[14px] leading-[1.7] text-[#a8b0bf]">
                  Check the platform, compare app layouts and understand separate player costs.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-bold text-[#72a9ff] group-hover:text-white">
                <span>Fire Stick app guide</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>

            <Link
              to="/guides/iptv-xiaomi-tv-box/"
              className="group flex flex-col justify-between rounded-[8px] border border-[#253145] bg-[#0c111b] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#428cff]"
            >
              <div>
                <h3 className="text-[19px] font-extrabold text-white">Set up a Xiaomi TV Box</h3>
                <p className="mt-2.5 text-[14px] leading-[1.7] text-[#a8b0bf]">
                  Find the store route and match your account details to the player.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-bold text-[#72a9ff] group-hover:text-white">
                <span>Xiaomi setup guide</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>

            <Link
              to="/guides/iptv-buffering-checklist/"
              className="group flex flex-col justify-between rounded-[8px] border border-[#253145] bg-[#0c111b] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#428cff]"
            >
              <div>
                <h3 className="text-[19px] font-extrabold text-white">Understand buffering</h3>
                <p className="mt-2.5 text-[14px] leading-[1.7] text-[#a8b0bf]">
                  Compare channels, apps and your TV connection before replacing anything.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-bold text-[#72a9ff] group-hover:text-white">
                <span>Buffering checklist</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 9: FAQ */}
      <section className="bg-[#050608] py-[44px] md:py-[88px] border-t border-[#182233]">
        <div className="wrap grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2 className="text-[29px] md:text-[38px] font-extrabold leading-[1.16] tracking-[-0.02em] text-white">
              A few things to know.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#a8b0bf]">
              Straight answers on simultaneous devices, trials, player apps, and WhatsApp support.
            </p>
            <Link
              to="/faq/"
              className="mt-5 inline-flex items-center gap-2 text-[13px] font-bold text-[#72a9ff] hover:text-white"
            >
              <span>View full FAQ page</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="lg:col-span-8">
            <FaqAccordion items={HOME_FAQS} idPrefix="home-faq" />
          </div>
        </div>
      </section>

      {/* SECTION 10: CLOSING CINEMATIC SUPPORT BAND */}
      <section
        id="next-watch"
        className="relative overflow-hidden border-t border-[#182233] py-[64px] md:py-[96px]"
      >
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
          <img
            src="/images/cinema-banner.jpg"
            alt=""
            className="animate-final-pan h-full w-full object-cover opacity-55"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #02070de6 0%, #02070da8 55%, #02070d66 100%)',
            }}
          />
        </div>

        <div className="wrap relative z-10 max-w-[680px] ml-auto lg:ml-0">
          <h2 className="text-[29px] md:text-[38px] font-extrabold leading-[1.15] tracking-[-0.02em] text-white">
            Know your screen. Choose your next watch.
          </h2>
          <p className="mt-3 text-[15px] leading-[1.7] text-[#dce5f4]">
            Pick your plan, or bring us your device model and viewing wish list. We will help you
            confirm the details before you order.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#pricing"
              className="btn-sheen inline-flex items-center justify-center rounded-[7px] bg-gradient-to-r from-[#0862f5] to-[#258cff] px-6 py-3.5 text-[14px] font-bold text-white"
            >
              View USD plans
            </a>
            <a
              href={closingSupportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-[7px] border border-[#303948] bg-[#0d1016]/90 px-6 py-3.5 text-[14px] font-bold text-[#dce5f4] transition hover:border-[#72a9ff] hover:text-white"
            >
              Contact support
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
