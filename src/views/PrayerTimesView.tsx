import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { MapPin, Sliders, BookOpen, Download, ShieldCheck, Globe, WifiOff } from 'lucide-react';
import { AppSettings, UserLocation } from '../prayer-times/types';
import { City } from '../prayer-times/data/cities';
import { getSeoCityBySlug, resolveCitySlugAlias } from '../prayer-times/data/seoCities';
import {
  loadSettings,
  saveSettings,
  loadLocation,
  saveLocation,
  loadFavorites,
  saveFavorites,
  setA2HSDismissed,
  hasSavedLocation,
} from '../prayer-times/utils/storage';
import { calculatePrayerTimes, formatPrayerTime } from '../prayer-times/utils/prayer';
import { getMealSuggestionForTime } from '../prayer-times/data/mealIdeas';
import { updatePrayerPageSeo } from '../prayer-times/utils/seo';
import { useOnlineStatus } from '../prayer-times/hooks/useOnlineStatus';

import { PrayerToolbar } from '../prayer-times/components/PrayerToolbar';
import { NextPrayerCard } from '../prayer-times/components/NextPrayerCard';
import { RamadanBanner } from '../prayer-times/components/RamadanBanner';
import { PrayerList } from '../prayer-times/components/PrayerList';
import { DualCalendarCard } from '../prayer-times/components/DualCalendarCard';
import { QiblaCompass } from '../prayer-times/components/QiblaCompass';
import { MealIdeaCard } from '../prayer-times/components/MealIdeaCard';
import { CityPickerModal } from '../prayer-times/components/CityPickerModal';
import { SettingsModal } from '../prayer-times/components/SettingsModal';
import { RecipesModal } from '../prayer-times/components/RecipesModal';
import { MosqueGuideModal } from '../prayer-times/components/MosqueGuideModal';
import { AddToHomeScreenModal } from '../prayer-times/components/AddToHomeScreenModal';
import { CityPage } from '../prayer-times/components/CityPage';
import { CityIndexPage } from '../prayer-times/components/CityIndexPage';

interface PrayerTimesViewProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export const PrayerTimesView: React.FC<PrayerTimesViewProps> = ({
  currentRoute,
  onNavigate,
  isDarkMode,
  onToggleTheme,
}) => {
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());
  const [location, setLocation] = useState<UserLocation>(() => loadLocation());
  const [isAutoDetecting, setIsAutoDetecting] = useState<boolean>(() => !hasSavedLocation());
  const [isLocationReady, setIsLocationReady] = useState<boolean>(() => hasSavedLocation());
  const [favorites, setFavorites] = useState<string[]>(() => loadFavorites());
  const [now, setNow] = useState<Date>(() => new Date());

  const [isCityPickerOpen, setIsCityPickerOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isRecipesOpen, setIsRecipesOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isA2HSOpen, setIsA2HSOpen] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  const isOnline = useOnlineStatus();
  // Automatically detect approximate visitor location through Cloudflare.
  // Never request GPS permission and never override a manually saved location.
  useEffect(() => {
    const normalizedRoute =
      currentRoute.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/prayer-times';

    if (normalizedRoute !== '/prayer-times' || hasSavedLocation()) {
      setIsAutoDetecting(false);
      setIsLocationReady(hasSavedLocation());
      return;
    }

    let cancelled = false;

    const detectVisitorLocation = async () => {
      try {
        const response = await fetch('/api/visitor-location', {
          method: 'GET',
          cache: 'no-store',
          headers: { Accept: 'application/json' },
        });

        if (!response.ok) {
          throw new Error('Location service unavailable.');
        }

        const result = await response.json();
        const detected = result?.location;

        if (
          !result?.success ||
          !detected ||
          !Number.isFinite(detected.latitude) ||
          !Number.isFinite(detected.longitude) ||
          typeof detected.timeZone !== 'string' ||
          typeof detected.name !== 'string'
        ) {
          throw new Error('Automatic location detection was unavailable.');
        }

        // Confirm the time zone is valid before accepting the result.
        new Intl.DateTimeFormat('en-US', { timeZone: detected.timeZone });

        // A manual city selection made while the request was running wins.
        if (cancelled || hasSavedLocation()) return;

        const newLocation: UserLocation = {
          type: 'coords',
          name: detected.name,
          stateCode: detected.stateCode || 'AUTO',
          latitude: detected.latitude,
          longitude: detected.longitude,
          timeZone: detected.timeZone,
        };

        setLocation(newLocation);
        saveLocation(newLocation);
        setLocationError(null);
        setIsLocationReady(true);
      } catch (error) {
        if (!cancelled) {
          setLocationError(
            'We could not detect your approximate location. Please choose your city to see local prayer times.'
          );
          setIsLocationReady(false);
        }
      } finally {
        if (!cancelled) setIsAutoDetecting(false);
      }
    };

    setIsAutoDetecting(true);
    detectVisitorLocation();

    return () => {
      cancelled = true;
    };
  }, [currentRoute]);

  // Live 1-second timer for clock & countdown
  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Dynamically register Prayer Times scoped manifest & strictly /prayer-times-scoped Service Worker
  useEffect(() => {
    if (typeof document === 'undefined') return;

    let manifestLink = document.querySelector<HTMLLinkElement>('link[rel="manifest"]');
    let createdManifest = false;
    const prevManifestHref = manifestLink ? manifestLink.getAttribute('href') : null;

    if (!manifestLink) {
      manifestLink = document.createElement('link');
      manifestLink.setAttribute('rel', 'manifest');
      document.head.appendChild(manifestLink);
      createdManifest = true;
    }
    manifestLink.setAttribute('href', '/prayer-times/manifest.webmanifest');

    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/prayer-times-sw.js', { scope: '/prayer-times' })
        .catch(() => {
          // Silently ignore SW registration failure in unsupported/restricted preview frames
        });
    }

    return () => {
      if (manifestLink) {
        if (createdManifest) {
          manifestLink.remove();
        } else if (prevManifestHref) {
          manifestLink.setAttribute('href', prevManifestHref);
        }
      }
    };
  }, []);

  // Route classification within /prayer-times
  const { isCityDirectory, isCityPage, targetCity } = useMemo(() => {
    const normalized = currentRoute.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/prayer-times';
    if (normalized === '/prayer-times/cities') {
      return { isCityDirectory: true, isCityPage: false, targetCity: null };
    }
    if (normalized.startsWith('/prayer-times/')) {
      const rawSlug = normalized.replace('/prayer-times/', '').trim();
      const canonicalSlug = resolveCitySlugAlias(rawSlug);
      const matchedCity = getSeoCityBySlug(canonicalSlug) || null;
      return { isCityDirectory: false, isCityPage: true, targetCity: matchedCity };
    }
    return { isCityDirectory: false, isCityPage: false, targetCity: null };
  }, [currentRoute]);

  // Dashboard SEO metadata (CityPage & CityIndexPage manage their own SEO)
  useEffect(() => {
    if (isCityDirectory || isCityPage) return;

    return updatePrayerPageSeo({
      title: 'Muslim Prayer Times, Qibla Compass & Hijri Calendar | Noakhali Kitchen',
      description:
        'Live Islamic prayer timetable (Fajr, Dhuhr, Asr, Maghrib, Isha) with Hanafi/Shafi Asr options, ISNA & Karachi methods, Qibla compass, Ramadan Suhoor & Iftar countdown, and dual Hijri calendar.',
      canonicalUrl: 'https://www.noakhalikitchen.com/prayer-times',
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Noakhali Kitchen Prayer Times',
        url: 'https://www.noakhalikitchen.com/prayer-times',
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'All',
        description:
          'Accurate daily Muslim prayer schedule, live next-prayer countdown, Hanafi & Shafi Asr calculation, Qibla compass, and dual Gregorian/Hijri calendar.',
      },
    });
  }, [isCityDirectory, isCityPage]);

  const handleSelectCity = useCallback((city: City) => {
    const newLoc: UserLocation = {
      type: 'city',
      city,
      name: city.name,
      stateCode: city.stateCode,
      latitude: city.latitude,
      longitude: city.longitude,
      timeZone: city.timeZone,
    };
    setLocation(newLoc);
    saveLocation(newLoc);
    setLocationError(null);
  }, []);

  const handleUseCurrentLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.');
      return;
    }
    setIsLocating(true);
    setLocationError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setIsLocating(false);
        const { latitude, longitude } = position.coords;
        const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/New_York';
        const newLoc: UserLocation = {
          type: 'coords',
          name: 'My Exact Location',
          stateCode: 'GPS',
          latitude,
          longitude,
          timeZone,
        };
        setLocation(newLoc);
        saveLocation(newLoc);
        setIsCityPickerOpen(false);
      },
      (error) => {
        setIsLocating(false);
        let msg = 'Could not retrieve your location.';
        if (error.code === error.PERMISSION_DENIED) {
          msg = 'Location permission was denied. Please select your city from the list.';
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          msg = 'Location information is currently unavailable.';
        } else if (error.code === error.TIMEOUT) {
          msg = 'Location request timed out. Please try again or select your city.';
        }
        setLocationError(msg);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  }, []);

  const handleUpdateSettings = useCallback((newSettings: AppSettings) => {
    setSettings(newSettings);
    saveSettings(newSettings);
  }, []);

  const handleToggleFavorite = useCallback((recipeId: string) => {
    setFavorites((prev) => {
      const next = prev.includes(recipeId)
        ? prev.filter((id) => id !== recipeId)
        : [...prev, recipeId];
      saveFavorites(next);
      return next;
    });
  }, []);

  const handleCloseA2HS = useCallback((dontShowAgain?: boolean) => {
    setIsA2HSOpen(false);
    if (dontShowAgain) {
      setA2HSDismissed(true);
    }
  }, []);

  const handleSetAsDefaultLocation = useCallback((newLoc: UserLocation) => {
    setLocation(newLoc);
    saveLocation(newLoc);
  }, []);

  const calculatedTimes = useMemo(() => {
    return calculatePrayerTimes(location, settings, now);
  }, [location, settings, now]);

  const isRamadanActive = useMemo(() => {
    if (settings.ramadanModeOverride !== null) {
      return settings.ramadanModeOverride;
    }
    return calculatedTimes.hijri.isRamadan;
  }, [settings.ramadanModeOverride, calculatedTimes.hijri.isRamadan]);

  const toggleRamadanPreview = () => {
    const nextOverride = !isRamadanActive;
    handleUpdateSettings({
      ...settings,
      ramadanModeOverride: nextOverride,
    });
  };

  const currentMealIdea = useMemo(() => getMealSuggestionForTime(now), [now]);

  const currentTimeFormatted = useMemo(() => {
    return formatPrayerTime(now, location.timeZone, settings.timeFormat24h);
  }, [now, location.timeZone, settings.timeFormat24h]);

  const scrollToQibla = () => {
    const el = document.getElementById('qibla-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      onNavigate('/prayer-times');
      setTimeout(() => {
        document.getElementById('qibla-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  };

  const scrollToCalendar = () => {
    const el = document.getElementById('calendar-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      onNavigate('/prayer-times');
      setTimeout(() => {
        document.getElementById('calendar-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  };

  const activeToolbarLocation: UserLocation = targetCity
    ? {
        type: 'city',
        name:
          targetCity.countryCode === 'US' || targetCity.countryCode === 'CA'
            ? targetCity.name
            : targetCity.name,
        stateCode:
          targetCity.countryCode === 'US' || targetCity.countryCode === 'CA'
            ? targetCity.stateCode
            : targetCity.countryCode,
        latitude: targetCity.latitude,
        longitude: targetCity.longitude,
        timeZone: targetCity.timeZone,
      }
    : location;

  return (
    <div className="prayer-times-scope w-full min-h-[75vh] bg-stone-50 prayer-dark:bg-stone-950 text-slate-900 prayer-dark:text-stone-100 flex flex-col transition-colors duration-200">
      {/* Offline Mode Indicator */}
      {!isOnline && (
        <div className="bg-amber-600 text-white px-4 py-2 text-xs font-medium flex items-center justify-center gap-2 shadow-sm">
          <WifiOff className="w-3.5 h-3.5 shrink-0" />
          <span>Offline Mode — Prayer times and Hijri calendar are calculated locally on your device.</span>
        </div>
      )}

      {/* Secondary Prayer Times Navigation Inside Own Section */}
      <PrayerToolbar
        location={activeToolbarLocation}
        isDarkMode={isDarkMode}
        currentPath={currentRoute}
        onToggleTheme={onToggleTheme}
        onOpenLocationPicker={() => setIsCityPickerOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenRecipes={() => setIsRecipesOpen(true)}
        onOpenGuide={() => setIsGuideOpen(true)}
        onScrollToQibla={scrollToQibla}
        onScrollToCalendar={scrollToCalendar}
        onNavigate={onNavigate}
      />

      <div className="flex-1 max-w-4xl w-full min-w-0 mx-auto px-3 sm:px-4 py-5 sm:py-6 md:py-8 space-y-5 sm:space-y-6">
        {isCityPage && targetCity && (
          <CityPage
            city={targetCity}
            settings={settings}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onOpenAllRecipes={() => setIsRecipesOpen(true)}
            onOpenSettings={() => setIsSettingsOpen(true)}
            onOpenGuide={() => setIsGuideOpen(true)}
            onSetAsDefaultLocation={handleSetAsDefaultLocation}
            isCurrentDefault={
              location.name.toLowerCase().includes(targetCity.name.toLowerCase()) &&
              location.timeZone === targetCity.timeZone
            }
            onNavigate={onNavigate}
            onToggleRamadanPreview={toggleRamadanPreview}
          />
        )}

        {isCityPage && !targetCity && (
          <div className="rounded-3xl bg-white prayer-dark:bg-stone-900 border border-slate-200 prayer-dark:border-stone-800 p-8 text-center space-y-4">
            <h1 className="text-2xl font-bold text-slate-900 prayer-dark:text-white">
              City Prayer Page Not Found
            </h1>
            <p className="text-sm text-slate-600 prayer-dark:text-stone-400 max-w-md mx-auto">
              We couldn&apos;t locate a dedicated page for that URL. Browse our worldwide directory or open the interactive calculator.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/prayer-times/cities')}
                className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
              >
                Browse Worldwide Directory
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/prayer-times')}
                className="px-4 py-2 rounded-xl bg-slate-100 prayer-dark:bg-stone-800 text-slate-800 prayer-dark:text-stone-200 text-xs font-semibold cursor-pointer"
              >
                Prayer Times Dashboard
              </button>
            </div>
          </div>
        )}

        {isCityDirectory && <CityIndexPage onNavigate={onNavigate} />}

        {!isCityDirectory && !isCityPage && (
          <>
            {/* Dashboard Page Heading & Location Switcher */}
            <div className="rounded-2xl bg-white prayer-dark:bg-stone-900 border border-slate-200 prayer-dark:border-stone-800 px-4 py-3.5 shadow-xs space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h1 className="text-base sm:text-lg font-extrabold text-slate-900 prayer-dark:text-white flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-600 prayer-dark:text-emerald-400 shrink-0" />
                  <span>
                    Prayer Times for {location.name}
                    {location.stateCode ? ` (${location.stateCode})` : ''}
                  </span>
                </h1>

                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                  <button
                    type="button"
                    onClick={() => setIsCityPickerOpen(true)}
                    className="font-semibold text-emerald-700 prayer-dark:text-emerald-400 hover:text-emerald-800 prayer-dark:hover:text-emerald-300 underline underline-offset-2 py-1 cursor-pointer"
                  >
                    Change City (575+)
                  </button>
                  <span aria-hidden="true" className="text-slate-300 prayer-dark:text-stone-700">·</span>
                  <button
                    type="button"
                    onClick={handleUseCurrentLocation}
                    disabled={isLocating}
                    className="font-medium text-slate-600 prayer-dark:text-stone-400 hover:text-slate-900 prayer-dark:hover:text-stone-200 py-1 cursor-pointer"
                  >
                    {isLocating ? 'Locating...' : 'Use GPS'}
                  </button>
                  <span aria-hidden="true" className="text-slate-300 prayer-dark:text-stone-700">·</span>
                  <a
                    href="/prayer-times/cities"
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      onNavigate('/prayer-times/cities');
                    }}
                    className="font-semibold text-slate-700 prayer-dark:text-stone-300 hover:text-emerald-600 prayer-dark:hover:text-emerald-400 py-1"
                  >
                    Worldwide Directory
                  </a>
                </div>
              </div>
              {locationError && (
                <p className="text-xs text-rose-600 prayer-dark:text-rose-400 font-medium">
                  {locationError}
                </p>
              )}
            </div>

            {/* 1. Large Next Prayer Hero Card */}
            <NextPrayerCard
              nextPrayer={calculatedTimes.nextPrayer}
              gregorianDate={calculatedTimes.gregorian}
              hijriDate={calculatedTimes.hijri}
              location={location}
              currentTimeFormatted={currentTimeFormatted}
              asrMadhab={settings.asrMadhab}
            />

            {/* 2. Ramadan Mode Banner */}
            <RamadanBanner
              isRamadanActive={isRamadanActive}
              onToggleRamadanPreview={toggleRamadanPreview}
              suhoorTimeFormatted={calculatedTimes.fastingInfo.formattedSuhoor}
              iftarTimeFormatted={calculatedTimes.fastingInfo.formattedIftar}
              fastingDurationFormatted={calculatedTimes.fastingInfo.formattedDuration}
              suhoorDate={calculatedTimes.fastingInfo.suhoorEnds}
              iftarDate={calculatedTimes.fastingInfo.iftarTime}
              now={now}
            />

            {/* 3. Today's Full Schedule */}
            <PrayerList prayers={calculatedTimes.list} asrMadhab={settings.asrMadhab} />

            {/* 4. Dual English & Arabic (Hijri) Calendar */}
            <DualCalendarCard location={location} settings={settings} now={now} />

            {/* 5. Qibla Compass */}
            <QiblaCompass
              qiblaDegrees={calculatedTimes.qiblaDegrees}
              cityName={location.name}
              latitude={location.latitude}
              longitude={location.longitude}
            />

            {/* 6. Daily Meal Suggestion */}
            <MealIdeaCard
              recipe={currentMealIdea}
              isFavorite={favorites.includes(currentMealIdea.id)}
              onToggleFavorite={handleToggleFavorite}
              onOpenAllRecipes={() => setIsRecipesOpen(true)}
              onNavigateRecipe={onNavigate}
            />

            {/* 7. Featured City Pages Bar */}
            <div className="rounded-3xl bg-white prayer-dark:bg-stone-900 border border-slate-200 prayer-dark:border-stone-800 p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900 prayer-dark:text-white uppercase tracking-wider">
                  <Globe className="w-4 h-4 text-emerald-600 prayer-dark:text-emerald-400" />
                  <span>Popular City Prayer Pages</span>
                </div>
                <a
                  href="/prayer-times/cities"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate('/prayer-times/cities');
                  }}
                  className="text-xs font-semibold text-emerald-700 prayer-dark:text-emerald-400 hover:underline"
                >
                  View All Directory →
                </a>
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                {[
                  { slug: 'houston-tx', name: 'Houston, TX' },
                  { slug: 'toronto-on', name: 'Toronto, Canada' },
                  { slug: 'london-uk', name: 'London, UK' },
                  { slug: 'dhaka-bangladesh', name: 'Dhaka, Bangladesh' },
                  { slug: 'new-york-ny', name: 'New York, NY' },
                  { slug: 'dallas-tx', name: 'Dallas, TX' },
                  { slug: 'jersey-city-nj', name: 'Jersey City, NJ' },
                  { slug: 'washington-dc', name: 'Washington, DC' },
                  { slug: 'detroit-mi', name: 'Detroit / Dearborn' },
                  { slug: 'chicago-il', name: 'Chicago, IL' },
                  { slug: 'atlanta-ga', name: 'Atlanta, GA' },
                  { slug: 'los-angeles-ca', name: 'Los Angeles, CA' },
                  { slug: 'seattle-wa', name: 'Seattle, WA' },
                  { slug: 'boston-ma', name: 'Boston, MA' },
                ].map((c) => (
                  <a
                    key={c.slug}
                    href={`/prayer-times/${c.slug}`}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      onNavigate(`/prayer-times/${c.slug}`);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-emerald-50 prayer-dark:bg-stone-800 prayer-dark:hover:bg-emerald-950/40 text-slate-700 prayer-dark:text-stone-300 hover:text-emerald-800 prayer-dark:hover:text-emerald-200 font-medium transition"
                  >
                    {c.name}
                  </a>
                ))}
              </div>
            </div>

            {/* 8. Quick Action Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setIsGuideOpen(true)}
                className="min-h-[50px] p-3.5 rounded-2xl bg-white prayer-dark:bg-stone-900 border border-slate-200 prayer-dark:border-stone-800 hover:border-emerald-600 text-left transition-all shadow-xs flex items-center gap-3 cursor-pointer"
              >
                <div className="p-2 rounded-xl bg-amber-50 prayer-dark:bg-stone-800 text-amber-700 prayer-dark:text-amber-400 shrink-0">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 prayer-dark:text-white">Mosque Guide</div>
                  <div className="text-[11px] text-slate-500 prayer-dark:text-stone-400">Match your local masjid</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setIsSettingsOpen(true)}
                className="min-h-[50px] p-3.5 rounded-2xl bg-white prayer-dark:bg-stone-900 border border-slate-200 prayer-dark:border-stone-800 hover:border-emerald-600 text-left transition-all shadow-xs flex items-center gap-3 cursor-pointer"
              >
                <div className="p-2 rounded-xl bg-emerald-50 prayer-dark:bg-stone-800 text-emerald-700 prayer-dark:text-emerald-400 shrink-0">
                  <Sliders className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 prayer-dark:text-white">Settings</div>
                  <div className="text-[11px] text-slate-500 prayer-dark:text-stone-400">Hanafi / ISNA / offsets</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setIsA2HSOpen(true)}
                className="col-span-2 sm:col-span-1 min-h-[50px] p-3.5 rounded-2xl bg-emerald-50/70 prayer-dark:bg-stone-900 border border-emerald-200/80 prayer-dark:border-stone-800 hover:border-emerald-600 text-left transition-all shadow-xs flex items-center gap-3 cursor-pointer"
              >
                <div className="p-2 rounded-xl bg-emerald-700 text-white shrink-0">
                  <Download className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-emerald-950 prayer-dark:text-white">Add to Home Screen</div>
                  <div className="text-[11px] text-emerald-800/80 prayer-dark:text-emerald-400">Save Prayer App shortcut</div>
                </div>
              </button>
            </div>

            {/* 9. Mosque Disclaimers & Privacy Notice */}
            <div className="rounded-2xl p-4 bg-slate-100/80 prayer-dark:bg-stone-900/60 border border-slate-200/80 prayer-dark:border-stone-800 text-xs text-slate-600 prayer-dark:text-stone-400 space-y-1.5">
              <p className="font-medium text-slate-800 prayer-dark:text-stone-300">
                <strong>Please note:</strong> Times are calculated astronomically and may differ from your local mosque iqamah. Please confirm with your mosque.
              </p>
              <p className="text-[11px] text-slate-500 prayer-dark:text-stone-400 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 prayer-dark:text-emerald-400 shrink-0" />
                <span>Your location is processed entirely in your browser and is never sent or stored on any server.</span>
              </p>
            </div>
          </>
        )}
      </div>

      {/* Modals */}
      <CityPickerModal
        isOpen={isCityPickerOpen}
        onClose={() => setIsCityPickerOpen(false)}
        currentLocation={location}
        onSelectCity={(city) => {
          handleSelectCity(city);
          if (isCityPage) {
            onNavigate('/prayer-times');
          }
        }}
        onUseCurrentLocation={handleUseCurrentLocation}
        isLocating={isLocating}
        locationError={locationError}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
        onOpenGuide={() => setIsGuideOpen(true)}
      />

      <RecipesModal
        isOpen={isRecipesOpen}
        onClose={() => setIsRecipesOpen(false)}
        favorites={favorites}
        onToggleFavorite={handleToggleFavorite}
        onNavigateRecipe={onNavigate}
      />

      <MosqueGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      <AddToHomeScreenModal
        isOpen={isA2HSOpen}
        onClose={handleCloseA2HS}
      />
    </div>
  );
};
