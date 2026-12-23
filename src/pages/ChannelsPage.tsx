import { useMemo, useState } from 'react';
import { Search, Tv } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { SeoHead } from '@/components/SeoHead';
import { buildWhatsAppUrl, CHANNEL_REGIONS, USA_SPORTS_CHANNELS } from '@/data/siteData';

export function ChannelsPage() {
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [query, setQuery] = useState('');

  const filteredRegions = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHANNEL_REGIONS.filter((r) => selectedRegion === 'all' || r.id === selectedRegion)
      .map((region) => {
        if (!q) return region;
        const matchingCountries = region.countries.filter(
          (c) =>
            c.name.toLowerCase().includes(q) ||
            (c.highlight && c.highlight.toLowerCase().includes(q))
        );
        return { ...region, countries: matchingCountries };
      })
      .filter((r) => r.countries.length > 0);
  }, [selectedRegion, query]);

  return (
    <Layout>
      <SeoHead
        title="USA IPTV Hub Channels List | USA, Canada, UK & More"
        description="Browse 30,327 country TV and 24/7 listings across 118 countries and territories in 6 regions. Ask support to confirm specific networks."
      />

      <section className="bg-[#05080d] py-12 md:py-16 border-b border-[#182233]">
        <div className="wrap">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#72a9ff]">
            Channel Directory · Lineup snapshot Oct 27, 2026
          </span>
          <h1 className="mt-2 text-[32px] md:text-[44px] font-extrabold leading-[1.15] text-white">
            USA, Canada, UK &amp; International Channels List
          </h1>
          <p className="mt-3 max-w-[700px] text-[15px] leading-[1.7] text-[#a8b0bf]">
            Explore 30,327 country TV &amp; 24/7 listings across 118 countries and territories in 6
            regions. Lineups and event feeds can change—confirm your must-have channels on WhatsApp
            before ordering.
          </p>

          {/* Search & Region Filter Pills */}
          <div className="mt-8 flex flex-col gap-4">
            <div className="relative max-w-[440px]">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#72a9ff]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search country or network (e.g. USA, ESPN, UK)..."
                aria-label="Search country or network"
                className="w-full rounded-[7px] border border-[#253145] bg-[#0b1018] py-3 pl-10 pr-4 text-[14px] text-white placeholder-[#7d889c] focus:border-[#428cff] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedRegion('all')}
                className={`rounded-full border px-4 py-1.5 text-[12px] font-bold transition ${
                  selectedRegion === 'all'
                    ? 'border-[#448aff] bg-[#1459e1] text-white'
                    : 'border-[#253145] bg-[#0c111a] text-[#a8b0bf] hover:text-white'
                }`}
              >
                All regions (118)
              </button>
              {CHANNEL_REGIONS.map((region) => (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => setSelectedRegion(region.id)}
                  className={`rounded-full border px-4 py-1.5 text-[12px] font-bold transition ${
                    selectedRegion === region.id
                      ? 'border-[#448aff] bg-[#1459e1] text-white'
                      : 'border-[#253145] bg-[#0c111a] text-[#a8b0bf] hover:text-white'
                  }`}
                >
                  {region.name} ({region.countryCount})
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* USA & Sports Highlight Band */}
      <section id="usa" className="bg-[#070a0f] py-10 border-b border-[#182233]">
        <div className="wrap grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-[8px] border border-[#253145] bg-[#0c111b] p-6">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#72a9ff]">
              United States Lineup
            </span>
            <h2 className="mt-2 text-[22px] font-extrabold text-white">
              USA Local, Entertainment &amp; News Networks
            </h2>
            <p className="mt-2 text-[14px] leading-[1.7] text-[#a8b0bf]">
              Includes major US broadcast affiliates (ABC, NBC, CBS, FOX, CW, PBS), national news
              (CNN, Fox News, MSNBC, CNBC), documentaries (Discovery, History, Nat Geo), and cinema
              networks.
            </p>
            <a
              href={buildWhatsAppUrl('Hi, I would like to confirm specific USA channels before ordering.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-[13px] font-bold text-[#72a9ff] hover:text-white"
            >
              Confirm a USA channel on WhatsApp →
            </a>
          </div>

          <div id="usa-sports" className="rounded-[8px] border border-[#253145] bg-[#0c111b] p-6">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#72a9ff]">
              Live Sports Feeds
            </span>
            <h2 className="mt-2 text-[22px] font-extrabold text-white">
              USA &amp; International Sports Channels
            </h2>
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[13px] text-[#dce5f4]">
              {USA_SPORTS_CHANNELS.map((ch) => (
                <li key={ch} className="flex items-start gap-2">
                  <Tv className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4ea1ff]" />
                  <span>{ch}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Regional Country Listings */}
      <section className="bg-[#050608] py-12 md:py-16">
        <div className="wrap space-y-12">
          {filteredRegions.length === 0 ? (
            <div className="rounded-[8px] border border-[#253145] bg-[#0b1018] p-8 text-center">
              <p className="text-[16px] font-bold text-white">No countries matched &ldquo;{query}&rdquo;.</p>
              <p className="mt-2 text-[14px] text-[#a8b0bf]">
                Clear the search or ask support directly on WhatsApp for a specific country or channel.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedRegion('all');
                }}
                className="mt-4 rounded-[7px] bg-[#1459e1] px-4 py-2 text-[13px] font-bold text-white"
              >
                Reset filters
              </button>
            </div>
          ) : (
            filteredRegions.map((region) => (
              <div key={region.id} id={region.anchorId}>
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#253145] pb-3">
                  <h2 className="text-[22px] md:text-[26px] font-extrabold text-white">
                    {region.name}
                  </h2>
                  <span className="text-[13px] font-semibold text-[#83b4ff]">
                    {region.countryCount} countries · {region.totalChannels.toLocaleString()} listings
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {region.countries.map((country) => (
                    <div
                      key={country.name}
                      className="flex flex-col justify-between rounded-[7px] border border-[#253145] bg-[#0b1018] p-4 transition hover:border-[#428cff]"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[15px] font-bold text-white">{country.name}</span>
                        <span className="rounded-[4px] bg-[#132645] px-2.5 py-0.5 text-[12px] font-extrabold text-[#7bb8ff] tabular-nums">
                          {country.count.toLocaleString()}
                        </span>
                      </div>
                      {country.highlight && (
                        <p className="mt-2 text-[12px] leading-relaxed text-[#a8b0bf]">
                          {country.highlight}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </Layout>
  );
}
