import React, { useMemo, useEffect, useState } from 'react';
import { Globe, Search, ArrowRight, Home, MapPin } from 'lucide-react';
import { getAllSeoCities } from '../data/seoCities';
import { GLOBAL_CITIES } from '../data/cities';
import { updatePrayerPageSeo } from '../utils/seo';

interface CityIndexPageProps {
  onNavigate: (path: string) => void;
}

export const CityIndexPage: React.FC<CityIndexPageProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [regionTab, setRegionTab] = useState<'all' | 'us' | 'intl'>('all');

  const allFeaturedCities = useMemo(() => getAllSeoCities(), []);

  useEffect(() => {
    return updatePrayerPageSeo({
      title: 'Worldwide Muslim Prayer Times City Directory | Noakhali Kitchen',
      description:
        'Browse daily Muslim prayer times, Qibla compass, and Ramadan Suhoor & Iftar schedules across the United States, Canada, United Kingdom, Bangladesh, and worldwide.',
      canonicalUrl: 'https://www.noakhalikitchen.com/prayer-times/cities',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Worldwide Muslim Prayer Times City Directory',
        url: 'https://www.noakhalikitchen.com/prayer-times/cities',
        description:
          'Directory of verified Muslim prayer timetables and Qibla directions across major global and US cities.',
      },
    });
  }, []);

  const filteredFeatured = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return allFeaturedCities.filter((city) => {
      if (regionTab === 'us' && city.countryCode !== 'US') return false;
      if (regionTab === 'intl' && city.countryCode === 'US') return false;
      if (!q) return true;
      const fullLabel = `${city.name}, ${city.stateCode}`.toLowerCase();
      const countryLabel = `${city.name}, ${city.country}`.toLowerCase();
      return (
        fullLabel.includes(q) ||
        countryLabel.includes(q) ||
        city.name.toLowerCase().includes(q) ||
        city.state.toLowerCase().includes(q) ||
        city.stateCode.toLowerCase().includes(q) ||
        city.country.toLowerCase().includes(q)
      );
    });
  }, [allFeaturedCities, searchQuery, regionTab]);

  // Additional matching international & US cities from 575+ GLOBAL_CITIES when searching
  const globalMatches = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q || q.length < 2) return [];
    const curatedSlugs = new Set(allFeaturedCities.map((c) => c.slug));
    return GLOBAL_CITIES.filter((c) => {
      if (curatedSlugs.has(c.id)) return false;
      if (c.id === 'toronto-ca' || c.id === 'dhaka-bd') return false;
      return (
        c.name.toLowerCase().includes(q) ||
        c.state.toLowerCase().includes(q) ||
        c.country.toLowerCase().includes(q)
      );
    }).slice(0, 18);
  }, [searchQuery, allFeaturedCities]);

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 prayer-dark:text-stone-400">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="hover:text-emerald-700 prayer-dark:hover:text-emerald-400 flex items-center gap-1 font-medium transition cursor-pointer"
        >
          <Home className="w-3.5 h-3.5" />
          <span>Home</span>
        </button>
        <span>/</span>
        <button
          type="button"
          onClick={() => onNavigate('/prayer-times')}
          className="hover:text-emerald-700 prayer-dark:hover:text-emerald-400 font-medium transition cursor-pointer"
        >
          Prayer Times
        </button>
        <span>/</span>
        <span className="font-semibold text-slate-800 prayer-dark:text-stone-200">
          Worldwide City Directory
        </span>
      </nav>

      {/* Main Index Header */}
      <div className="rounded-3xl bg-white prayer-dark:bg-stone-900 border border-slate-200 prayer-dark:border-stone-800 p-6 md:p-8 shadow-xs">
        <div className="max-w-2xl space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 prayer-dark:text-emerald-400 uppercase tracking-wider">
            <Globe className="w-4 h-4" />
            <span>US &amp; Worldwide Prayer Timetables</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 prayer-dark:text-white tracking-tight">
            Worldwide Prayer Times City Directory
          </h1>
          <p className="text-sm text-slate-600 prayer-dark:text-stone-300 leading-relaxed">
            Select a city to view verified daily prayer times (Fajr, Dhuhr, Asr, Maghrib, Isha), live countdowns, precise Qibla bearing, and traditional Halal meal ideas.
          </p>
        </div>

        {/* Search & Region Filter */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1 max-w-xl">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search city, state, or country (Houston, Toronto, London, Dhaka)..."
              className="w-full pl-10 pr-16 py-3 rounded-2xl bg-slate-100 prayer-dark:bg-stone-800 border border-transparent focus:border-emerald-600 text-sm text-slate-900 prayer-dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 text-xs font-semibold shrink-0">
            {[
              { id: 'all', label: 'All Cities' },
              { id: 'us', label: 'United States' },
              { id: 'intl', label: 'Global (CA / UK / BD)' },
            ].map((tab) => (
              <button
                type="button"
                key={tab.id}
                onClick={() => setRegionTab(tab.id as typeof regionTab)}
                className={`px-3 py-2 rounded-xl transition cursor-pointer ${
                  regionTab === tab.id
                    ? 'bg-emerald-800 text-white shadow-xs'
                    : 'bg-slate-100 prayer-dark:bg-stone-800 text-slate-600 prayer-dark:text-stone-300 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Primary Featured City Pages */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 prayer-dark:text-white flex items-center gap-2">
            <span>Featured City Prayer Pages</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 prayer-dark:bg-emerald-950 prayer-dark:text-emerald-300 font-semibold">
              {filteredFeatured.length} Cities
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filteredFeatured.map((city) => {
            const headingLabel =
              city.countryCode === 'US'
                ? `${city.name}, ${city.stateCode}`
                : city.countryCode === 'CA'
                ? `${city.name}, ${city.stateCode}`
                : `${city.name}, ${city.country}`;

            return (
              <a
                key={city.slug}
                href={`/prayer-times/${city.slug}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigate(`/prayer-times/${city.slug}`);
                }}
                className="p-4 rounded-2xl bg-white prayer-dark:bg-stone-900 border border-slate-200 prayer-dark:border-stone-800 hover:border-emerald-600 prayer-dark:hover:border-emerald-500 hover:shadow-md transition-all text-left flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400 prayer-dark:text-stone-500 mb-1">
                    <span>{city.countryCode !== 'US' ? `${city.state}, ${city.country}` : city.state}</span>
                    <span className="font-mono">{city.countryCode === 'US' ? city.stateCode : city.countryCode}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 prayer-dark:text-white group-hover:text-emerald-700 prayer-dark:group-hover:text-emerald-400 transition-colors">
                    {headingLabel}
                  </h3>
                  <p className="text-xs text-slate-500 prayer-dark:text-stone-400 mt-1 line-clamp-2">
                    {city.intro}
                  </p>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-100 prayer-dark:border-stone-800/80 flex items-center justify-between text-xs text-emerald-700 prayer-dark:text-emerald-400 font-semibold">
                  <span>View Prayer Schedule</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </a>
            );
          })}
        </div>
      </div>

      {/* Matching Global Cities from 575+ Database */}
      {globalMatches.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-slate-900 prayer-dark:text-white flex items-center gap-2">
            <MapPin className="w-4 h-4 text-emerald-600" />
            <span>Additional Global Cities ({globalMatches.length})</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {globalMatches.map((city) => (
              <a
                key={city.id}
                href={`/prayer-times/${city.id}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigate(`/prayer-times/${city.id}`);
                }}
                className="p-3.5 rounded-2xl bg-white prayer-dark:bg-stone-900 border border-slate-200 prayer-dark:border-stone-800 hover:border-emerald-600 text-left flex items-center justify-between gap-2 transition"
              >
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-900 prayer-dark:text-white truncate">
                    {city.name}
                  </div>
                  <div className="text-xs text-slate-500 prayer-dark:text-stone-400 truncate">
                    {city.state ? `${city.state}, ` : ''}{city.country} · {city.timeZone}
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* CTA Banner Back to Dashboard */}
      <div className="rounded-2xl p-5 bg-emerald-50/70 prayer-dark:bg-stone-900 border border-emerald-200/80 prayer-dark:border-stone-800 text-xs text-emerald-950 prayer-dark:text-emerald-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <strong className="block font-bold text-sm text-emerald-900 prayer-dark:text-white">
            Looking for another US town or international city?
          </strong>
          <span className="text-xs text-emerald-800/80 prayer-dark:text-emerald-400">
            Our interactive calculator supports 575+ cities across the US, Canada, Bangladesh, UK, and the Middle East.
          </span>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('/prayer-times')}
          className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-semibold text-xs shrink-0 transition cursor-pointer"
        >
          Open Interactive Dashboard
        </button>
      </div>
    </div>
  );
};
