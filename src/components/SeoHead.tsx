import { useEffect } from 'react';
import type { FaqItem } from '@/data/siteData';

interface SeoHeadProps {
  title: string;
  description: string;
  faqs?: FaqItem[];
}

export function SeoHead({ title, description, faqs }: SeoHeadProps) {
  useEffect(() => {
    document.title = title;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    const existingJsonLd = document.getElementById('faq-json-ld');
    if (existingJsonLd) {
      existingJsonLd.remove();
    }

    if (faqs && faqs.length > 0) {
      const script = document.createElement('script');
      script.id = 'faq-json-ld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      });
      document.head.appendChild(script);
    }

    return () => {
      const s = document.getElementById('faq-json-ld');
      if (s) s.remove();
    };
  }, [title, description, faqs]);

  return null;
}
