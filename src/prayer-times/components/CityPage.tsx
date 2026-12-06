import React, { useMemo, useEffect, useState } from 'react';
import { MapPin, Compass, Building2, Check, Share2, Home, ArrowRight } from 'lucide-react';
import { SeoCity, getSeoCityBySlug } from '../data/seoCities';
import { AppSettings, UserLocation } from '../types';
import { calculatePrayerTimes, formatPrayerTime } from '../utils/prayer';
import { getMealSuggestionForTime } from '../data/mealIdeas';
import { updatePrayerPageSeo } from '../utils/seo';

import { NextPrayerCard } from './NextPrayerCard';
import { RamadanBanner } from './RamadanBanner';
import { PrayerList } from './PrayerList';
import { DualCalendarCard } from './DualCalendarCard';
import { QiblaCompass } from './QiblaCompass';
import { MealIdeaCard } from './MealIdeaCard';
import { ShareButtons } from './ShareButtons';

interface CityPageProps {
  city: SeoCity;
  settings: AppSettings;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onOpenAllRecipes: () => void;
  onOpenSettings: () => void;
  onOpenGuide: () => void;
  onSetAsDefaultLocation: (location: UserLocation) => void;
  isCurrentDefault: boolean;
  onNavigate: (path: string) => void;
  onToggleRamadanPreview: () => void;
}

export const CityPage: React.FC<CityPageProps> = ({
  city,
  settings,
  favorites,
  onToggleFavorite,
  onOpenAllRecipes,
  onOpenSettings,
  onOpenGuide,
  onSetAsDefaultLocation,
  isCurrentDefault,
  onNavigate,
  onToggleRamadanPreview,
}) => {
  const [now, setNow] = useState<Date>(new Date());
  const [defaultSavedToast, setDefaultSavedToast] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const displayRegion =
    city.countryCode === 'US' || city.countryCode === 'CA'
      ? `${city.name}, ${city.stateCode}`
      : `${city.name}, ${city.country}`;

  const location: UserLocation = useMemo(
    () => ({
      type: 'city',
      name: displayRegion,
      stateCode: city.countryCode === 'US' || city.countryCode === 'CA' ? city.stateCode : city.countryCode,
      latitude: city.latitude,
      longitude: city.longitude,
      timeZone: city.timeZone,
    }),
    [city, displayRegion]
  );

  const calculatedTimes = useMemo(() => {
    return calculatePrayerTimes(location, settings, now);
  }, [location, settings, now]);

  const currentTimeFormatted = useMemo(() => {
    return formatPrayerTime(now, location.timeZone, settings.timeFormat24h);
  }, [now, location.timeZone, settings.timeFormat24h]);

  const currentMealIdea = useMemo(() => {
    return getMealSuggestionForTime(now);
  }, [now]);

  const isRamadanActive = useMemo(() => {
    if (settings.ramadanModeOverride !== null) return settings.ramadanModeOverride;
    return calculatedTimes.hijri.isRamadan;
  }, [settings.ramadanModeOverride, calculatedTimes.hijri.isRamadan]);

  const nearbyCitiesList = useMemo(() => {
    return city.nearbySlugs
      .map((slug) => getSeoCityBySlug(slug))
      .filter((c): c is SeoCity => Boolean(c));
  }, [city]);

  // Dynamic canonical, meta description & JSON-LD structured data with cleanup on unmount
  useEffect(() => {
    const pageTitle = `Prayer Times in ${displayRegion} Today | Noakhali Kitchen`;
    const pageUrl = `https://www.noakhalikitchen.com/prayer-times/${city.slug}`;

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://www.noakhalikitchen.com/',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Prayer Times',
              item: 'https://www.noakhalikitchen.com/prayer-times',
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'City Directory',
              item: 'https://www.noakhalikitchen.com/prayer-times/cities',
            },
            {
              '@type': 'ListItem',
              position: 4,
              name: displayRegion,
              item: pageUrl,
            },
          ],
        },
        {
          '@type': 'WebPage',
          url: pageUrl,
          name: pageTitle,
          description: city.metaDescription,
          inLanguage: 'en',
          about: {
            '@type': 'Place',
            name: `${city.name}, ${city.country}`,
            address: {
              '@type': 'PostalAddress',
              addressLocality: city.name,
              addressRegion: city.state,
              addressCountry: city.countryCode,
            },
            geo: {
              '@type': 'GeoCoordinates',
              latitude: city.latitude,
              longitude: city.longitude,
            },
          },
        },
      ],
    };

    return updatePrayerPageSeo({
      title: pageTitle,
      description: city.metaDescription,
      canonicalUrl: pageUrl,
      ogType: 'website',
      jsonLd,
    });
  }, [city, displayRegion]);

  const handleSetDefault = () => {
    onSetAsDefaultLocation(location);
    setDefaultSavedToast(true);
    setTimeout(() => setDefaultSavedToast(false), 3000);
  };

  const formattedTzLabel = city.timeZone.replace(/_/g, ' ');

  return (
    <div className="space-y-6">
      {/* Breadcrumb Navigation */}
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
        <button
          type="button"
          onClick={() => onNavigate('/prayer-times/cities')}
          className="hover:text-emerald-700 prayer-dark:hover:text-emerald-400 font-medium transition cursor-pointer"
        >
          Cities
        </button>
        <span>/</span>
        <span className="font-semibold text-slate-800 prayer-dark:text-stone-200">
          {displayRegion}
        </span>
      </nav>

      {/* City Header & H1 */}
      <div className="rounded-3xl bg-white prayer-dark:bg-stone-900 border border-slate-200 prayer-dark:border-stone-800 p-4 sm:p-6 md:p-8 shadow-xs overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-2 flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-emerald-700 prayer-dark:text-emerald-400 font-semibold tracking-wide uppercase">
              <MapPin className="w-4 h-4 text-emerald-600 prayer-dark:text-emerald-400 shrink-0" />
              <span>
                {city.state}{city.countryCode !== 'US' ? `, ${city.country}` : ', United States'} · {formattedTzLabel}
              </span>
              <span aria-hidden="true" className="text-slate-300 prayer-dark:text-stone-700">·</span>
              <span className="font-bangla">{city.banglaTitle}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 prayer-dark:text-white tracking-tight leading-tight">
              Prayer Times in {displayRegion} Today
            </h1>

            <p className="text-sm md:text-base text-slate-600 prayer-dark:text-stone-300 leading-relaxed max-w-3xl pt-1">
              {city.intro}
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row md:flex-col gap-2">
            <button
              type="button"
              onClick={handleSetDefault}
              className={`min-h-[44px] px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                isCurrentDefault
                  ? 'bg-emerald-100 text-emerald-900 prayer-dark:bg-emerald-950 prayer-dark:text-emerald-200 border border-emerald-300 prayer-dark:border-emerald-800'
                  : 'bg-emerald-800 hover:bg-emerald-700 text-white shadow-xs'
              }`}
            >
              {isCurrentDefault ? (
                <>
                  <Check className="w-4 h-4 text-emerald-700 prayer-dark:text-emerald-400" />
                  <span>Default Home City</span>
                </>
              ) : (
                <>
                  <MapPin className="w-4 h-4 text-amber-300" />
                  <span>Set as My Default Home City</span>
                </>
              )}
            </button>
            {defaultSavedToast && (
              <span className="text-[11px] text-emerald-600 prayer-dark:text-emerald-400 font-medium text-center">
                Saved to your device!
              </span>
            )}
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-100 prayer-dark:border-stone-800/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-500 prayer-dark:text-stone-400">
            <Share2 className="w-3.5 h-3.5 text-slate-400" />
            <span>Share daily schedule with friends &amp; family:</span>
          </div>
          <ShareButtons
            title={`Prayer Times in ${displayRegion} Today`}
            cityName={displayRegion}
          />
        </div>
      </div>

      {/* 1. Next Prayer Hero Card */}
      <NextPrayerCard
        nextPrayer={calculatedTimes.nextPrayer}
        gregorianDate={calculatedTimes.gregorian}
        hijriDate={calculatedTimes.hijri}
        location={location}
        currentTimeFormatted={currentTimeFormatted}
        asrMadhab={settings.asrMadhab}
      />

      {/* 2. Ramadan Banner */}
      <RamadanBanner
        isRamadanActive={isRamadanActive}
        onToggleRamadanPreview={onToggleRamadanPreview}
        suhoorTimeFormatted={calculatedTimes.fastingInfo.formattedSuhoor}
        iftarTimeFormatted={calculatedTimes.fastingInfo.formattedIftar}
        fastingDurationFormatted={calculatedTimes.fastingInfo.formattedDuration}
        suhoorDate={calculatedTimes.fastingInfo.suhoorEnds}
        iftarDate={calculatedTimes.fastingInfo.iftarTime}
        now={now}
      />

      {/* 3. Today's Full Schedule */}
      <PrayerList prayers={calculatedTimes.list} asrMadhab={settings.asrMadhab} />

      {/* 4. Dual English & Arabic Calendar */}
      <DualCalendarCard location={location} settings={settings} now={now} />

      {/* 5. Qibla Compass */}
      <QiblaCompass
        qiblaDegrees={calculatedTimes.qiblaDegrees}
        cityName={city.name}
        latitude={city.latitude}
        longitude={city.longitude}
      />

      {/* 6. Meal Idea Card */}
      <MealIdeaCard
        recipe={currentMealIdea}
        isFavorite={favorites.includes(currentMealIdea.id)}
        onToggleFavorite={onToggleFavorite}
        onOpenAllRecipes={onOpenAllRecipes}
        onNavigateRecipe={onNavigate}
      />

      {/* 7. Halal Food & Mosques Section */}
      <div className="rounded-3xl bg-white prayer-dark:bg-stone-900 border border-slate-200 prayer-dark:border-stone-800 p-6 md:p-8 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 prayer-dark:border-stone-800 pb-3">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-emerald-600 prayer-dark:text-emerald-400" />
            <h2 className="text-lg font-bold text-slate-900 prayer-dark:text-white">
              Halal Food &amp; Mosques in {city.name}
            </h2>
          </div>
          <a
            href="/recipes"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onNavigate('/recipes');
            }}
            className="text-xs font-semibold text-emerald-700 prayer-dark:text-emerald-400 hover:text-emerald-800 hover:underline inline-flex items-center gap-1"
          >
            <span>Explore Noakhali Kitchen Halal Recipes</span>
            <ArrowRight className="w-3 h-3" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs text-slate-600 prayer-dark:text-stone-300">
          <div className="p-4 rounded-2xl bg-slate-50 prayer-dark:bg-stone-800/50 border border-slate-100 prayer-dark:border-stone-800 space-y-2">
            <h3 className="font-bold text-slate-900 prayer-dark:text-white text-sm">
              Prominent Mosques &amp; Islamic Centers
            </h3>
            <ul className="space-y-1.5 list-disc pl-4 text-slate-600 prayer-dark:text-stone-400">
              {city.prominentMosques.map((mosque, idx) => (
                <li key={idx}>
                  <strong className="text-slate-800 prayer-dark:text-stone-200">{mosque}</strong>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 prayer-dark:bg-stone-800/50 border border-slate-100 prayer-dark:border-stone-800 space-y-2">
            <h3 className="font-bold text-slate-900 prayer-dark:text-white text-sm">
              Halal Neighborhood Hubs &amp; Markets
            </h3>
            <ul className="space-y-1.5 list-disc pl-4 text-slate-600 prayer-dark:text-stone-400">
              {city.halalHubs.map((hub, idx) => (
                <li key={idx}>{hub}</li>
              ))}
            </ul>
            <div className="pt-2">
              <a
                href="/pantry"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigate('/pantry');
                }}
                className="inline-flex items-center gap-1 text-emerald-700 prayer-dark:text-emerald-400 font-semibold hover:underline"
              >
                <span>View Halal Pantry &amp; Verification Guide</span>
                <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Nearby City Links */}
      {nearbyCitiesList.length > 0 && (
        <div className="rounded-3xl bg-white prayer-dark:bg-stone-900 border border-slate-200 prayer-dark:border-stone-800 p-6 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 prayer-dark:text-stone-400">
            <Compass className="w-4 h-4 text-emerald-600 prayer-dark:text-emerald-400" />
            <span>Nearby Cities &amp; Global Hubs</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {nearbyCitiesList.map((nearby) => (
              <a
                key={nearby.slug}
                href={`/prayer-times/${nearby.slug}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigate(`/prayer-times/${nearby.slug}`);
                }}
                className="p-3 rounded-2xl bg-slate-50 prayer-dark:bg-stone-800/60 hover:bg-emerald-50 prayer-dark:hover:bg-emerald-950/40 border border-slate-200/80 prayer-dark:border-stone-800 text-left transition-all group block"
              >
                <div className="text-xs font-bold text-slate-900 prayer-dark:text-white group-hover:text-emerald-700 prayer-dark:group-hover:text-emerald-400">
                  {nearby.countryCode === 'US' || nearby.countryCode === 'CA'
                    ? `${nearby.name}, ${nearby.stateCode}`
                    : `${nearby.name}, ${nearby.country}`}
                </div>
                <div className="text-[11px] text-slate-400 prayer-dark:text-stone-500 mt-0.5">
                  View Today&apos;s Times →
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Mosque Timetable Disclaimer */}
      <div className="rounded-2xl p-4 bg-slate-100/80 prayer-dark:bg-stone-900/60 border border-slate-200/80 prayer-dark:border-stone-800 text-xs text-slate-600 prayer-dark:text-stone-400 space-y-2">
        <p className="font-medium text-slate-800 prayer-dark:text-stone-300">
          <strong>Important Note:</strong> Times are calculated astronomically ({city.timeZone}) and may differ by 1–3 minutes from your local mosque iqamah. Please confirm with your mosque.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={onOpenGuide}
            className="text-xs font-semibold text-emerald-700 prayer-dark:text-emerald-400 hover:underline cursor-pointer"
          >
            How to calibrate with your {city.name} mosque →
          </button>
          <span aria-hidden="true" className="text-slate-300 prayer-dark:text-stone-700">·</span>
          <button
            type="button"
            onClick={onOpenSettings}
            className="text-xs font-semibold text-emerald-700 prayer-dark:text-emerald-400 hover:underline cursor-pointer"
          >
            Change calculation method (ISNA / Karachi / MWL / Hanafi)
          </button>
        </div>
      </div>
    </div>
  );
};
