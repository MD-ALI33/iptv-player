import { useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Megaphone, Menu, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_DISPLAY } from '@/data/siteData';
import { BrandLogo } from './BrandLogo';

const HIGHLIGHTS = [
  { lead: '4K UHD', rest: 'options on select content' },
  { lead: 'Live TV,', rest: 'movies & series' },
  { lead: 'Up to 5 devices', rest: 'at the same time' },
  { lead: 'Trial', rest: 'before you subscribe' },
];

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Pricing', to: '/#pricing' },
  { label: 'Channels List', to: '/channels/' },
  { label: 'Tutorial', to: '/tutorial/' },
  { label: 'FAQ', to: '/faq/' },
  { label: 'Blog', to: '/guides/' },
];

const CONSENT_KEY = 'usaiptvhub_analytics_consent';

export function Layout({
  children,
  homeBlurb = false,
}: {
  children: ReactNode;
  homeBlurb?: boolean;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showConsent, setShowConsent] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0 });
      return;
    }
    const targetId = location.hash.slice(1);
    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_KEY);
      if (!saved) {
        setShowConsent(true);
      } else {
        const parsed = JSON.parse(saved) as { expiresAt?: number };
        if (!parsed.expiresAt || Date.now() > parsed.expiresAt) {
          setShowConsent(true);
        }
      }
    } catch {
      setShowConsent(true);
    }
  }, []);

  const saveConsent = (accepted: boolean) => {
    try {
      const expiresAt = Date.now() + 180 * 24 * 60 * 60 * 1000;
      localStorage.setItem(CONSENT_KEY, JSON.stringify({ accepted, expiresAt }));
    } catch {
      // ignore storage errors
    }
    setShowConsent(false);
  };

  const handleNavClick = (to: string) => {
    setMenuOpen(false);
    if (to === '/#pricing') {
      if (location.pathname === '/') {
        const el = document.getElementById('pricing');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      navigate('/#pricing');
      return;
    }
    navigate(to);
  };

  const isNavActive = (to: string) => {
    if (to === '/') return location.pathname === '/' && location.hash !== '#pricing';
    if (to === '/#pricing') return location.pathname === '/pricing/' || location.pathname === '/pricing' || location.hash === '#pricing';
    return location.pathname.startsWith(to.replace(/\/$/, ''));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#050608] text-[#f5f7fc]">
      {/* Top Highlights Bar */}
      <div
        role="region"
        aria-label="USA IPTV Hub highlights"
        className="relative overflow-hidden border-b border-[#286ed7]/40 h-[44px] flex items-center"
        style={{ background: 'linear-gradient(100deg, #070b12, #09172d 50%, #070b12)' }}
      >
        <div className="animate-announcement flex w-max items-center whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center">
              {HIGHLIGHTS.map((item, idx) => (
                <div key={`${dup}-${idx}`} className="flex items-center">
                  <span className="inline-flex items-center gap-2 px-6 text-[12px] font-medium text-[#dce5f4]">
                    {idx % 2 === 1 && <Megaphone className="h-3.5 w-3.5 text-[#72a9ff]" aria-hidden="true" />}
                    <span>
                      <strong className="font-bold text-[#72a9ff]">{item.lead}</strong> {item.rest}
                    </span>
                  </span>
                  <span aria-hidden="true" className="h-3.5 w-px bg-[#286ed7]/40" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-[#1c2638] bg-[#050608]/92 backdrop-blur-md">
        <div className="wrap flex h-[73px] md:h-[82px] items-center justify-between gap-4">
          <Link to="/" aria-label="USA IPTV Hub Home" className="shrink-0 focus:outline-none">
            <BrandLogo />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((item) => {
              const active = isNavActive(item.to);
              return (
                <button
                  key={item.to}
                  type="button"
                  onClick={() => handleNavClick(item.to)}
                  className={`relative py-1 text-[12px] font-bold tracking-[0.02em] transition-colors ${
                    active ? 'text-white' : 'text-[#a8b0bf] hover:text-white'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-[#258cff]" />
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNavClick('/#pricing')}
              className="btn-sheen ml-2 inline-flex items-center justify-center rounded-[7px] bg-gradient-to-r from-[#0862f5] to-[#258cff] px-5 py-2.5 text-[12px] font-bold text-white"
            >
              Subscribe now
            </button>
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            className="inline-flex lg:hidden h-[44px] w-[44px] items-center justify-center rounded-[7px] border border-[#253145] bg-[#0d1016] text-white transition hover:border-[#72a9ff]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer (2-column link grid + full-width Subscribe now) */}
        {menuOpen && (
          <div className="lg:hidden border-t border-[#1c2638] bg-[#06080c] px-5 py-6">
            <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-x-6 gap-y-5">
              {NAV_LINKS.map((item) => {
                const active = isNavActive(item.to);
                return (
                  <button
                    key={item.to}
                    type="button"
                    onClick={() => handleNavClick(item.to)}
                    className={`text-left text-[15px] font-bold transition-colors ${
                      active
                        ? 'text-white underline decoration-[#258cff] decoration-2 underline-offset-8'
                        : 'text-[#a8b0bf] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
            <button
              type="button"
              onClick={() => handleNavClick('/#pricing')}
              className="btn-sheen mt-6 inline-flex w-full items-center justify-center rounded-[7px] bg-gradient-to-r from-[#0862f5] to-[#258cff] py-3.5 text-[14px] font-bold text-white"
            >
              Subscribe now
            </button>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* 4-Column Footer */}
      <footer className="border-t border-[#1a2232] bg-[#070a0e] pt-14 pb-20 md:pb-12">
        <div className="wrap">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <Link to="/" aria-label="USA IPTV Hub Home" className="inline-block">
                <BrandLogo compact />
              </Link>
              <p className="mt-4 text-[13px] leading-[1.7] text-[#a8b0bf]">
                {homeBlurb
                  ? 'International entertainment, flexible subscription lengths and personal setup support. Find the plan that fits your screens.'
                  : 'International television, movies, series and sports. Choose your plan and number of simultaneous devices, with personal WhatsApp setup support.'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 md:contents">
              <div>
                <h3 className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#72a9ff]">
                  Subscriptions
                </h3>
                <ul className="mt-4 space-y-2.5 text-[13px] text-[#aeb9ca]">
                  <li>
                    <button
                      type="button"
                      onClick={() => handleNavClick('/#pricing')}
                      className="hover:text-white transition-colors"
                    >
                      Prices &amp; plans
                    </button>
                  </li>
                  <li>
                    <Link to="/iptv-subscription/" className="hover:text-white transition-colors">
                      How to subscribe
                    </Link>
                  </li>
                  <li>
                    <Link to="/iptv-usa/" className="hover:text-white transition-colors">
                      IPTV in the USA
                    </Link>
                  </li>
                  <li>
                    <Link to="/channels/" className="hover:text-white transition-colors">
                      Channels List
                    </Link>
                  </li>
                  <li>
                    <Link to="/faq/" className="hover:text-white transition-colors">
                      Questions &amp; answers
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#72a9ff]">
                  Useful reading
                </h3>
                <ul className="mt-4 space-y-2.5 text-[13px] text-[#aeb9ca]">
                  <li>
                    <Link to="/tutorial/" className="hover:text-white transition-colors">
                      Setup tutorial
                    </Link>
                  </li>
                  <li>
                    <Link to="/guides/" className="hover:text-white transition-colors">
                      Blog &amp; guides
                    </Link>
                  </li>
                  <li>
                    <Link to="/terms.html" className="hover:text-white transition-colors">
                      Terms of service
                    </Link>
                  </li>
                  <li>
                    <Link to="/privacy.html" className="hover:text-white transition-colors">
                      Privacy policy
                    </Link>
                  </li>
                  <li>
                    <Link to="/refund.html" className="hover:text-white transition-colors">
                      Refund policy
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#72a9ff]">
                Need a hand?
              </h3>
              <p className="mt-4 text-[13px] leading-[1.7] text-[#a8b0bf]">
                Choosing a plan or setting up your screen? Talk directly with us.
              </p>
              <div className="mt-4 flex flex-col gap-2.5">
                <a
                  href={buildWhatsAppUrl('Hi, I would like help choosing a USA IPTV Hub plan.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[14px] font-bold text-[#51be80] hover:text-[#74d99e] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
                </a>
                <Link
                  to="/contact-us/"
                  className="text-[13px] font-semibold text-[#72a9ff] hover:text-white transition-colors"
                >
                  Open support &amp; inquiry form →
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-[#1c2638] pt-6 text-[12px] text-[#8d99ae] md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
              <span>© 2026 USA IPTV Hub. All rights reserved.</span>
              <span>Personal subscriptions only. Availability varies by source and device.</span>
            </div>
            <button
              type="button"
              onClick={() => setShowConsent(true)}
              className="self-start md:self-auto text-[#72a9ff] underline underline-offset-4 hover:text-white transition-colors"
            >
              Analytics preferences
            </button>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Pill */}
      <a
        href={buildWhatsAppUrl('Hi, I have a question about USA IPTV Hub.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with USA IPTV Hub on WhatsApp"
        className="fixed right-3 bottom-3 md:right-5 md:bottom-5 z-50 inline-flex items-center gap-2 rounded-full border border-[#51be80] bg-[#078644] px-4 py-2.5 text-[13px] font-bold text-white shadow-[0_10px_28px_rgba(7,134,68,0.45)] transition hover:bg-[#096e3c]"
      >
        <MessageCircle className="h-4 w-4 animate-hub-float" />
        <span>WhatsApp</span>
      </a>

      {/* Optional Analytics Consent Banner */}
      {showConsent && (
        <div
          role="dialog"
          aria-label="Analytics preferences"
          className="fixed bottom-16 left-3 right-3 md:left-6 md:right-auto md:bottom-5 md:max-w-[440px] z-50 rounded-[8px] border border-[#253145] bg-[#0d1016]/95 p-4 shadow-2xl backdrop-blur-md"
        >
          <p className="text-[13px] font-bold text-white">Analytics preferences</p>
          <p className="mt-1 text-[12px] leading-[1.6] text-[#a8b0bf]">
            We use optional Google Analytics to understand page visits. Your preference is saved for
            180 days.
          </p>
          <div className="mt-3 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => saveConsent(true)}
              className="rounded-[6px] bg-[#1769f5] px-3.5 py-1.5 text-[12px] font-bold text-white hover:bg-[#258cff] transition-colors"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => saveConsent(false)}
              className="rounded-[6px] border border-[#303948] bg-[#141923] px-3.5 py-1.5 text-[12px] font-bold text-[#dce5f4] hover:border-[#72a9ff] transition-colors"
            >
              Decline
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
