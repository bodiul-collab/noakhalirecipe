import { updatePageSeo as updateMainSeo } from '../../utils/seoHead';

export interface PrayerSeoMetaOptions {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType?: 'website' | 'article';
  jsonLd?: Record<string, unknown>;
}

const JSON_LD_SCRIPT_ID = 'prayer-times-structured-data';

export function updatePrayerPageSeo(options: PrayerSeoMetaOptions): () => void {
  const restoreMeta = updateMainSeo({
    title: options.title,
    description: options.description,
    canonicalUrl: options.canonicalUrl,
    ogType: options.ogType || 'website',
    imageUrl: '/prayer-times/pwa-512x512.png',
  });

  if (typeof document !== 'undefined') {
    const existing = document.getElementById(JSON_LD_SCRIPT_ID);
    if (existing) existing.remove();

    if (options.jsonLd) {
      const script = document.createElement('script');
      script.id = JSON_LD_SCRIPT_ID;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(options.jsonLd);
      document.head.appendChild(script);
    }
  }

  return () => {
    restoreMeta();
    if (typeof document !== 'undefined') {
      const script = document.getElementById(JSON_LD_SCRIPT_ID);
      if (script) script.remove();
    }
  };
}
