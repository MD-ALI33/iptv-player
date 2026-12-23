import { FaqAccordion } from '@/components/FaqAccordion';
import { Layout } from '@/components/Layout';
import { PricingSection } from '@/components/PricingSection';
import { SeoHead } from '@/components/SeoHead';
import { PRICING_FAQS } from '@/data/siteData';

export function PricingPage() {
  return (
    <Layout>
      <SeoHead
        title="USA IPTV Hub Pricing | USD Plans for 1-5 Devices"
        description="Compare 1, 3, 6, and 12-month USA IPTV Hub subscriptions in USD for 1 to 5 simultaneous devices."
        faqs={PRICING_FAQS}
      />

      <PricingSection variant="pricing" id="pricing" />

      <section className="bg-[#050608] py-12 md:py-16 border-t border-[#182233]">
        <div className="wrap max-w-[880px]">
          <h2 className="text-[26px] md:text-[34px] font-extrabold text-white">
            Pricing Questions
          </h2>
          <div className="mt-6">
            <FaqAccordion items={PRICING_FAQS} idPrefix="pricing-faq" />
          </div>
        </div>
      </section>
    </Layout>
  );
}
