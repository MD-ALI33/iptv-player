import { Link } from 'react-router-dom';
import { FaqAccordion } from '@/components/FaqAccordion';
import { Layout } from '@/components/Layout';
import { SeoHead } from '@/components/SeoHead';
import { buildWhatsAppUrl, PAGE_FAQS } from '@/data/siteData';

export function FaqPage() {
  return (
    <Layout>
      <SeoHead
        title="USA IPTV Hub FAQ | Subscriptions, Devices & Support"
        description="Answers to common questions about USA IPTV Hub pricing, simultaneous devices, channels, trials, built-in VPN, and WhatsApp support."
        faqs={PAGE_FAQS}
      />

      <section className="bg-[#05080d] py-12 md:py-16 border-b border-[#182233]">
        <div className="wrap max-w-[880px]">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#72a9ff]">
            Questions &amp; Answers
          </span>
          <h1 className="mt-2 text-[32px] md:text-[44px] font-extrabold leading-[1.15] text-white">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 text-[15px] leading-[1.7] text-[#a8b0bf]">
            Everything you need to know about plans, 1–5 simultaneous devices, free trials, and
            designated apps.
          </p>
        </div>
      </section>

      <section className="bg-[#050608] py-12 md:py-16">
        <div className="wrap max-w-[880px]">
          <FaqAccordion items={PAGE_FAQS} idPrefix="page-faq" />

          <div className="mt-10 rounded-[8px] border border-[#253145] bg-[#0b1018] p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-[18px] font-extrabold text-white">Still have a question?</h2>
              <p className="mt-1 text-[14px] text-[#a8b0bf]">
                Message our team directly on WhatsApp or use our inquiry form.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl('Hi, I have a question from the FAQ page.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen inline-flex items-center justify-center rounded-[7px] bg-gradient-to-r from-[#0862f5] to-[#258cff] px-5 py-2.5 text-[13px] font-bold text-white"
              >
                WhatsApp Support
              </a>
              <Link
                to="/contact-us/"
                className="inline-flex items-center justify-center rounded-[7px] border border-[#303948] bg-[#0d1016] px-5 py-2.5 text-[13px] font-bold text-[#dce5f4] hover:border-[#72a9ff] hover:text-white"
              >
                Support Form
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
