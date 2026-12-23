import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { SeoHead } from '@/components/SeoHead';
import { buildWhatsAppUrl, GUIDES } from '@/data/siteData';

export function GuideDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const guide = GUIDES.find((g) => g.slug === slug);

  if (!guide) {
    return (
      <Layout>
        <SeoHead title="Guide Not Found | USA IPTV Hub" description="The requested guide could not be found." />
        <section className="py-20">
          <div className="wrap max-w-[720px] text-center">
            <h1 className="text-[32px] font-extrabold text-white">Guide not found</h1>
            <p className="mt-3 text-[15px] text-[#a8b0bf]">
              Browse all 14 streaming and setup guides in our journal.
            </p>
            <Link
              to="/guides/"
              className="mt-6 inline-flex items-center gap-2 rounded-[7px] bg-[#1459e1] px-5 py-3 text-[14px] font-bold text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to all guides</span>
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <SeoHead title={`${guide.title} | USA IPTV Hub`} description={guide.summary} />

      <article className="bg-[#05080d] py-12 md:py-16">
        <div className="wrap max-w-[820px]">
          <Link
            to="/guides/"
            className="inline-flex items-center gap-2 text-[13px] font-bold text-[#72a9ff] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Blog &amp; guides</span>
          </Link>

          <div className="mt-6 flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#72a9ff]">
            <span>{guide.category}</span>
            <span>·</span>
            <span className="text-[#a8b0bf]">{guide.readTime}</span>
          </div>

          <h1 className="mt-2 text-[30px] md:text-[42px] font-extrabold leading-[1.15] text-white">
            {guide.title}
          </h1>
          <p className="mt-4 text-[16px] leading-[1.7] text-[#dce5f4]">{guide.summary}</p>

          <div className="mt-8 rounded-[8px] border border-[#253145] bg-[#0c111b] p-6 md:p-8">
            <h2 className="text-[20px] font-extrabold text-white">Checklist &amp; Steps</h2>
            <ol className="mt-5 space-y-4">
              {guide.steps.map((step, idx) => (
                <li key={step} className="flex items-start gap-3.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#132645] text-[12px] font-extrabold text-[#7bb8ff]">
                    {idx + 1}
                  </span>
                  <p className="pt-0.5 text-[15px] leading-[1.7] text-[#dce5f4]">{step}</p>
                </li>
              ))}
            </ol>

            <div className="mt-7 rounded-[7px] border border-[#253145] bg-[#080c14] p-4 flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#4ea1ff]" />
              <p className="text-[13px] leading-[1.7] text-[#a8b0bf]">{guide.note}</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={buildWhatsAppUrl(`Hi, I read "${guide.title}" and would like help with my setup.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen inline-flex items-center justify-center rounded-[7px] bg-gradient-to-r from-[#0862f5] to-[#258cff] px-6 py-3 text-[14px] font-bold text-white"
            >
              Ask support on WhatsApp
            </a>
            <Link
              to="/#pricing"
              className="inline-flex items-center justify-center rounded-[7px] border border-[#303948] bg-[#0d1016] px-6 py-3 text-[14px] font-bold text-[#dce5f4] hover:border-[#72a9ff] hover:text-white"
            >
              View USD plans
            </Link>
          </div>
        </div>
      </article>
    </Layout>
  );
}
