import { Link } from 'react-router-dom';
import { ArrowRight, Laptop, Monitor, Smartphone, Tv } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { SeoHead } from '@/components/SeoHead';

const DEVICE_FAMILIES = [
  {
    name: 'Fire TV & Firestick',
    icon: Tv,
    summary: 'Fire TV Stick 4K, 4K Max, Cube (Fire OS & Vega OS) using Downloader, TiviMate, TVURO, or our designated custom app.',
    tutorial: '/tutorial/#fire-tv',
  },
  {
    name: 'Smart TV',
    icon: Monitor,
    summary: 'Samsung (Tizen), LG (webOS), and Hisense TVs using IBO Player or HotPlayer directly from your TV app store.',
    tutorial: '/tutorial/#smart-tv',
  },
  {
    name: 'Formuler and MAG boxes',
    icon: Tv,
    summary: 'Formuler Z8, Z10, Z11, Z12 (MYTVOnline 2/3/4) and Linux-based MAG250/322/544/555 portal boxes.',
    tutorial: '/tutorial/#mag-box',
  },
  {
    name: 'Android & Google TV',
    icon: Tv,
    summary: 'Xiaomi TV Box / Mi Box, Nvidia Shield, Chromecast with Google TV, and Android TV boxes via Google Play.',
    tutorial: '/tutorial/#android',
  },
  {
    name: 'iPhone, iPad & computers',
    icon: Smartphone,
    summary: 'iOS, iPadOS, and Apple TV 4K via UHF or ibo Pro Player, plus Windows 10/11 PCs via MyIPTV Player.',
    tutorial: '/tutorial/#iphone-ipad',
  },
  {
    name: 'Windows PC & Laptop',
    icon: Laptop,
    summary: 'Desktop and laptop streaming using MyIPTV Player from the Microsoft Store.',
    tutorial: '/tutorial/#windows',
  },
];

export function DevicesPage() {
  return (
    <Layout>
      <SeoHead
        title="USA IPTV Hub Device Compatibility | TV, Firestick & Mobile"
        description="Find your home setup for Fire TV & Firestick, Smart TV, Formuler & MAG boxes, Android & Google TV, iPhone, iPad, and Windows."
      />

      <section className="bg-[#05080d] py-12 md:py-16 border-b border-[#182233]">
        <div className="wrap">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#72a9ff]">
            Device Compatibility
          </span>
          <h1 className="mt-2 text-[32px] md:text-[44px] font-extrabold leading-[1.15] text-white">
            Find your home setup.
          </h1>
          <p className="mt-3 max-w-[660px] text-[15px] leading-[1.7] text-[#a8b0bf]">
            Start with the screen you already own. Select your device family below to view the
            matching installation steps.
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {DEVICE_FAMILIES.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.tutorial}
                  className="group flex flex-col justify-between rounded-[8px] border border-[#253145] bg-[#0c111b] p-6 transition hover:-translate-y-1 hover:border-[#428cff]"
                >
                  <div>
                    <Icon className="h-6 w-6 text-[#4ea1ff]" />
                    <h2 className="mt-4 text-[20px] font-extrabold text-white">{item.name}</h2>
                    <p className="mt-2 text-[14px] leading-[1.7] text-[#a8b0bf]">{item.summary}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-bold text-[#72a9ff] group-hover:text-white">
                    <span>Open tutorial</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </Layout>
  );
}
