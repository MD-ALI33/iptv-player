import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { CheckCircle2, Tv } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { SeoHead } from '@/components/SeoHead';
import { buildWhatsAppUrl } from '@/data/siteData';

interface TutorialTab {
  id: string;
  label: string;
  platform: string;
  apps: string;
  steps: string[];
  note: string;
}

const TUTORIAL_TABS: TutorialTab[] = [
  {
    id: 'fire-tv',
    label: 'Fire TV Stick',
    platform: 'Amazon Fire OS / Vega OS',
    apps: 'Downloader, TiviMate, TVURO, or USA IPTV Hub Designated App',
    steps: [
      'Open the Amazon Appstore on your Fire TV Stick and install Downloader by AFTVnews.',
      'On Fire OS, go to Settings -> My Fire TV -> Developer Options and allow Apps from Unknown Sources for Downloader.',
      'Open Downloader and enter the official code provided by USA IPTV Hub support (or install TiviMate / TVURO).',
      'Launch the player, choose Xtream Codes login, and enter your Server URL, Username, and Password.',
    ],
    note: 'If you need our built-in VPN feature, ask support for our designated custom app rather than TiviMate or Smarters Pro.',
  },
  {
    id: 'android',
    label: 'Android Box',
    platform: 'Android TV / Google TV (Xiaomi, Nvidia Shield, Formuler)',
    apps: 'TiviMate, MYTVOnline, Downloader, or Designated App',
    steps: [
      'Open Google Play Store on your Android TV or Google TV box.',
      'Install TiviMate IPTV Player (or open MYTVOnline on Formuler devices).',
      'Choose Add Playlist -> Xtream Codes and enter your subscription credentials.',
      'Allow a few moments for channels, VOD, and EPG guide data to finish loading.',
    ],
    note: 'Using an Ethernet cable or 5 GHz Wi-Fi provides the most consistent performance for 4K streams.',
  },
  {
    id: 'iphone-ipad',
    label: 'iPhone / iPad',
    platform: 'iOS, iPadOS & Apple TV 4K',
    apps: 'UHF, ibo Pro Player',
    steps: [
      'Open the Apple App Store on your iPhone, iPad, or Apple TV 4K.',
      'Download UHF or ibo Pro Player.',
      'Select Add Playlist -> Xtream Codes API.',
      'Enter the Server URL, Username, and Password from your WhatsApp setup message.',
    ],
    note: 'Some iOS/tvOS players have their own separate developer activation fee after a trial period.',
  },
  {
    id: 'smart-tv',
    label: 'Smart TV',
    platform: 'Samsung Tizen, LG webOS & Hisense VIDAA',
    apps: 'IBO Player, HotPlayer',
    steps: [
      'Open the Samsung Smart Hub or LG Content Store directly on your TV.',
      'Search for and install IBO Player or HotPlayer.',
      'Open the app to view your on-screen Device ID and Device Key (or MAC address).',
      'Send a photo or text of those two codes to USA IPTV Hub on WhatsApp so we can link your playlist.',
    ],
    note: 'IBO Player and HotPlayer are third-party Smart TV apps with their own separate activation fee.',
  },
  {
    id: 'windows',
    label: 'Windows',
    platform: 'Windows 10 / 11 PC',
    apps: 'MyIPTV Player (Microsoft Store)',
    steps: [
      'Open the Microsoft Store on your Windows PC and install MyIPTV Player.',
      'Open Settings inside MyIPTV Player and select Add new playlist and EPG source.',
      'Paste your M3U Plus URL or enter your Xtream Codes details.',
      'Return to the Channels tab to browse Live TV and VOD.',
    ],
    note: 'Keep your Windows graphics drivers updated for smooth hardware-accelerated HEVC/4K playback.',
  },
  {
    id: 'mag-box',
    label: 'MAG Box',
    platform: 'Linux-based MAG250, MAG322, MAG544, MAG555',
    apps: 'Built-in Stalker / Ministra Portal',
    steps: [
      'Go to Settings -> System Settings -> Network -> Device Info and copy your MAC address.',
      'Send your MAC address to USA IPTV Hub on WhatsApp so we can register it on the portal.',
      'Open Settings -> System Settings -> Servers -> Portals.',
      'Enter Portal 1 Name and the Portal 1 URL provided by support, save, and reboot the portal.',
    ],
    note: 'Only share your MAC address—never share account passwords in public chats.',
  },
  {
    id: 'tivimate',
    label: 'TiviMate',
    platform: 'Fire TV & Android TV / Google TV',
    apps: 'TiviMate IPTV Player',
    steps: [
      'Install TiviMate on your Fire TV or Android TV device.',
      'Select Add playlist -> Xtream Codes.',
      'Enter the Server address, Username, and Password exactly as sent on WhatsApp (no trailing spaces).',
      'Enable "Include VOD" and wait for the playlist and EPG to load.',
    ],
    note: 'TiviMate does not support our integrated built-in VPN. Use our designated custom app if you need the built-in VPN.',
  },
];

export function TutorialPage() {
  const location = useLocation();
  const [activeId, setActiveId] = useState<string>('fire-tv');

  useEffect(() => {
    const hash = location.hash.replace('#', '');
    if (hash && TUTORIAL_TABS.some((t) => t.id === hash)) {
      setActiveId(hash);
    }
  }, [location.hash]);

  const activeTab = TUTORIAL_TABS.find((t) => t.id === activeId) ?? TUTORIAL_TABS[0];

  return (
    <Layout>
      <SeoHead
        title="USA IPTV Hub Tutorial | Fire TV, Android, Smart TV & More"
        description="Step-by-step setup instructions for Fire TV Stick, Android Box, iPhone/iPad, Smart TV, Windows, MAG Box, and TiviMate."
      />

      <section className="bg-[#05080d] py-12 md:py-16 border-b border-[#182233]">
        <div className="wrap">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#72a9ff]">
            Setup Tutorial
          </span>
          <h1 className="mt-2 text-[32px] md:text-[44px] font-extrabold leading-[1.15] text-white">
            Step-by-step setup for your device.
          </h1>
          <p className="mt-3 max-w-[680px] text-[15px] leading-[1.7] text-[#a8b0bf]">
            Choose your streaming device or player below to follow the matching installation route.
            Message us on WhatsApp with your exact model if you need a hand.
          </p>

          {/* 7 Interactive Device Tabs */}
          <div
            role="tablist"
            aria-label="Device tutorials"
            className="mt-8 flex flex-wrap gap-2.5"
          >
            {TUTORIAL_TABS.map((tab) => {
              const active = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveId(tab.id)}
                  className={`rounded-[7px] border px-4 py-2.5 text-[13px] font-bold transition ${
                    active
                      ? 'border-[#448aff] bg-[#1459e1] text-white shadow-[0_6px_18px_rgba(20,89,225,0.35)]'
                      : 'border-[#253145] bg-[#0b1018] text-[#a8b0bf] hover:border-[#72a9ff] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#070a0f] py-12 md:py-16">
        <div className="wrap max-w-[920px]">
          <div className="rounded-[8px] border border-[#253145] bg-[#0c111b] p-6 md:p-9">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#253145] pb-5">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#72a9ff]">
                  {activeTab.platform}
                </span>
                <h2 className="mt-1 text-[26px] md:text-[32px] font-extrabold text-white">
                  {activeTab.label} Setup
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 rounded-[6px] border border-[#253145] bg-[#080c14] px-3.5 py-2 text-[12px] font-semibold text-[#dce5f4]">
                <Tv className="h-4 w-4 text-[#4ea1ff]" />
                <span>Recommended: {activeTab.apps}</span>
              </div>
            </div>

            <ol className="mt-7 space-y-5">
              {activeTab.steps.map((step, i) => (
                <li key={step} className="flex items-start gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#132645] text-[13px] font-extrabold text-[#7bb8ff]">
                    {i + 1}
                  </span>
                  <p className="pt-1 text-[15px] leading-[1.7] text-[#dce5f4]">{step}</p>
                </li>
              ))}
            </ol>

            <div className="mt-8 rounded-[7px] border border-[#253145] bg-[#080c14] p-4 flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#4ea1ff]" />
              <p className="text-[13px] leading-[1.7] text-[#a8b0bf]">{activeTab.note}</p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(
                  `Hi, I need help setting up USA IPTV Hub on ${activeTab.label}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen inline-flex items-center justify-center rounded-[7px] bg-gradient-to-r from-[#0862f5] to-[#258cff] px-6 py-3 text-[14px] font-bold text-white"
              >
                Ask WhatsApp setup support
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
