import { Link } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { PricingSection } from '@/components/PricingSection';
import { SeoHead } from '@/components/SeoHead';
import { buildWhatsAppUrl } from '@/data/siteData';

export function IptvSubscriptionPage() {
  return (
    <Layout>
      <SeoHead
        title="IPTV Subscription Plans & Ordering | USA IPTV Hub"
        description="How to choose your simultaneous device count, test with a free trial, and order a USA IPTV Hub subscription in USD."
      />
      <section className="bg-[#05080d] py-12 md:py-16 border-b border-[#182233]">
        <div className="wrap max-w-[860px]">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#72a9ff]">
            How to Subscribe
          </span>
          <h1 className="mt-2 text-[32px] md:text-[44px] font-extrabold leading-[1.15] text-white">
            IPTV Subscription Plans &amp; Ordering
          </h1>
          <p className="mt-3 text-[15px] leading-[1.7] text-[#a8b0bf]">
            Ordering a USA IPTV Hub subscription takes three simple steps: count how many screens
            will play at the same time, test your setup with a trial if needed, and confirm your
            order with our team on WhatsApp.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={buildWhatsAppUrl('Hi, I would like a trial before ordering a subscription.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen inline-flex items-center justify-center rounded-[7px] bg-gradient-to-r from-[#0862f5] to-[#258cff] px-6 py-3 text-[14px] font-bold text-white"
            >
              Request a trial
            </a>
            <Link
              to="/channels/"
              className="inline-flex items-center justify-center rounded-[7px] border border-[#303948] bg-[#0d1016] px-6 py-3 text-[14px] font-bold text-[#dce5f4] hover:border-[#72a9ff] hover:text-white"
            >
              Browse Channels List
            </Link>
          </div>
        </div>
      </section>
      <PricingSection variant="pricing" id="pricing" />
    </Layout>
  );
}

export function IptvUsaPage() {
  return (
    <Layout>
      <SeoHead
        title="USA IPTV Hub IPTV for USA Viewers | Plans & Setup"
        description="Live US networks, regional sports, movies, series, and 4K UHD options for viewers across the United States."
      />
      <section className="bg-[#05080d] py-12 md:py-16 border-b border-[#182233]">
        <div className="wrap max-w-[860px]">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#72a9ff]">
            IPTV in the USA
          </span>
          <h1 className="mt-2 text-[32px] md:text-[44px] font-extrabold leading-[1.15] text-white">
            IPTV for USA Viewers | Plans &amp; Setup
          </h1>
          <p className="mt-3 text-[15px] leading-[1.7] text-[#a8b0bf]">
            Watch US local affiliates, national news, live sports, and on-demand movies &amp; series
            across Fire TV Stick, Smart TVs, Android TV boxes, Apple TV 4K, and mobile devices.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/channels/#usa"
              className="btn-sheen inline-flex items-center justify-center rounded-[7px] bg-gradient-to-r from-[#0862f5] to-[#258cff] px-6 py-3 text-[14px] font-bold text-white"
            >
              View USA Channels
            </Link>
            <Link
              to="/tutorial/"
              className="inline-flex items-center justify-center rounded-[7px] border border-[#303948] bg-[#0d1016] px-6 py-3 text-[14px] font-bold text-[#dce5f4] hover:border-[#72a9ff] hover:text-white"
            >
              Device Setup Tutorial
            </Link>
          </div>
        </div>
      </section>
      <PricingSection variant="pricing" id="pricing" />
    </Layout>
  );
}

export function LegalPage({ type }: { type: 'terms' | 'privacy' | 'refund' }) {
  const content = {
    terms: {
      title: 'Terms of Service | USA IPTV Hub',
      heading: 'Terms of Service',
      updated: 'Last updated: 10 May 2026',
      sections: [
        {
          h: '1. Personal Use & Simultaneous Connections',
          p: 'USA IPTV Hub subscriptions are provided for personal, non-commercial viewing only. Your plan permits only the exact number of simultaneous connections (1 to 5 devices) selected at the time of purchase.',
        },
        {
          h: '2. Channel & Content Availability',
          p: 'Channel lineups, EPG schedules, and 4K/HDR availability vary by source feed, region, and device compatibility. Please confirm specific channels or titles with support before ordering.',
        },
        {
          h: '3. Third-Party Player Applications',
          p: 'Third-party media players (such as TiviMate, IBO Player, HotPlayer, or UHF) are independent applications and may require separate developer activation fees.',
        },
        {
          h: '4. Governing Law',
          p: 'These Terms of Service are governed by and construed in accordance with the laws of the United Kingdom.',
        },
      ],
    },
    privacy: {
      title: 'Privacy Policy | USA IPTV Hub',
      heading: 'Privacy Policy',
      updated: 'Last updated: 23 October 2026',
      sections: [
        {
          h: '1. Information We Handle',
          p: 'When you contact USA IPTV Hub via WhatsApp, we receive the contact and device details you choose to share in order to arrange trials, subscriptions, and setup support. Never share payment-card numbers or personal passwords in support chats.',
        },
        {
          h: '2. Optional Analytics Preferences',
          p: 'Optional Google Analytics preferences are stored locally in your browser for 180 days. You may update your preference at any time using the Analytics preferences control in the footer.',
        },
        {
          h: '3. Data Retention',
          p: 'Order references are retained to assist with renewals and post-setup troubleshooting.',
        },
      ],
    },
    refund: {
      title: 'Refund Policy | USA IPTV Hub',
      heading: 'Refund Policy',
      updated: 'Last updated: 10 May 2026',
      sections: [
        {
          h: '1. Try Before You Subscribe',
          p: 'We encourage every customer to request a trial before purchasing a paid subscription so you can verify content, quality, and compatibility on all of your devices.',
        },
        {
          h: '2. Troubleshooting First',
          p: 'If you experience playback or connection issues after activation, contact WhatsApp support with your order reference, device model, and player app so our team can assist.',
        },
        {
          h: '3. Refund Requests',
          p: 'Refund eligibility is reviewed directly by support on WhatsApp on a case-by-case basis if a verified technical issue cannot be resolved.',
        },
      ],
    },
  }[type];

  return (
    <Layout>
      <SeoHead title={content.title} description={`${content.heading} for USA IPTV Hub.`} />
      <section className="bg-[#05080d] py-12 md:py-16">
        <div className="wrap max-w-[820px]">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#72a9ff]">
            {content.updated}
          </span>
          <h1 className="mt-2 text-[32px] md:text-[42px] font-extrabold text-white">
            {content.heading}
          </h1>

          <div className="mt-8 space-y-6 rounded-[8px] border border-[#253145] bg-[#0b1018] p-6 md:p-8">
            {content.sections.map((sec) => (
              <div key={sec.h}>
                <h2 className="text-[18px] font-extrabold text-white">{sec.h}</h2>
                <p className="mt-2 text-[14px] leading-[1.75] text-[#a8b0bf]">{sec.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
