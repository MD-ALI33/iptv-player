import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { SeoHead } from '@/components/SeoHead';
import { GUIDES } from '@/data/siteData';

const CATEGORIES = ['All guides', 'Getting started', 'Devices', 'Troubleshooting'] as const;

export function GuidesPage() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All guides');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GUIDES.filter((g) => {
      const catMatch = category === 'All guides' || g.category === category;
      const textMatch =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.summary.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [category, query]);

  return (
    <Layout>
      <SeoHead
        title="USA IPTV Hub IPTV Guides | Buying & Home Setup"
        description="The USA IPTV Hub Journal: at-home streaming notes, Fire Stick player guides, Xiaomi TV Box setup, and buffering troubleshooting."
      />

      <section className="bg-[#05080d] py-12 md:py-16 border-b border-[#182233]">
        <div className="wrap">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#72a9ff]">
            THE USA IPTV HUB JOURNAL
          </span>
          <h1 className="mt-2 text-[32px] md:text-[44px] font-extrabold leading-[1.15] text-white">
            At-home streaming notes
          </h1>
          <p className="mt-3 max-w-[660px] text-[15px] leading-[1.7] text-[#a8b0bf]">
            Practical buying guides, player comparisons, and troubleshooting checklists for your TV,
            streaming stick, or mobile device.
          </p>

          <div className="mt-8 flex flex-col gap-4">
            <div className="relative max-w-[420px]">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#72a9ff]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search guides..."
                aria-label="Search guides"
                className="w-full rounded-[7px] border border-[#253145] bg-[#0b1018] py-3 pl-10 pr-4 text-[14px] text-white placeholder-[#7d889c] focus:border-[#428cff] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full border px-4 py-1.5 text-[12px] font-bold transition ${
                    category === cat
                      ? 'border-[#448aff] bg-[#1459e1] text-white'
                      : 'border-[#253145] bg-[#0c111a] text-[#a8b0bf] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#050608] py-12 md:py-16">
        <div className="wrap">
          {filtered.length === 0 ? (
            <div className="rounded-[8px] border border-[#253145] bg-[#0b1018] p-8 text-center">
              <p className="text-[16px] font-bold text-white">No guides matched &ldquo;{query}&rdquo;.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('All guides');
                }}
                className="mt-4 rounded-[7px] bg-[#1459e1] px-4 py-2 text-[13px] font-bold text-white"
              >
                Show all 14 guides
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((guide) => (
                <Link
                  key={guide.slug}
                  to={`/guides/${guide.slug}/`}
                  className="group flex flex-col justify-between rounded-[8px] border border-[#253145] bg-[#0c111b] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#428cff]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#72a9ff]">
                        {guide.category}
                      </span>
                      <span className="text-[11px] font-semibold text-[#8d99ae]">
                        {guide.readTime}
                      </span>
                    </div>
                    <h2 className="mt-3 text-[19px] font-extrabold text-white group-hover:text-[#76b8ff] transition-colors">
                      {guide.title}
                    </h2>
                    <p className="mt-2.5 text-[14px] leading-[1.7] text-[#a8b0bf]">
                      {guide.summary}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-bold text-[#72a9ff] group-hover:text-white">
                    <span>Read guide</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
