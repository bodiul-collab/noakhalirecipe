import React from 'react';
import {
  MapPin,
  Sliders,
  BookOpen,
  Compass,
  UtensilsCrossed,
  CalendarDays,
  Home,
  Globe,
  Sun,
  Moon,
} from 'lucide-react';
import { UserLocation } from '../types';

interface PrayerToolbarProps {
  location: UserLocation;
  isDarkMode: boolean;
  currentPath: string;
  onToggleTheme?: () => void;
  onOpenLocationPicker: () => void;
  onOpenSettings: () => void;
  onOpenRecipes: () => void;
  onOpenGuide: () => void;
  onScrollToQibla: () => void;
  onScrollToCalendar: () => void;
  onNavigate: (path: string) => void;
}

export const PrayerToolbar: React.FC<PrayerToolbarProps> = ({
  location,
  isDarkMode,
  currentPath,
  onToggleTheme,
  onOpenLocationPicker,
  onOpenSettings,
  onOpenRecipes,
  onOpenGuide,
  onScrollToQibla,
  onScrollToCalendar,
  onNavigate,
}) => {
  const normalizedPath = currentPath.replace(/\/+$/, '') || '/prayer-times';
  const isDashboard = normalizedPath === '/prayer-times';
  const isDirectory =
    normalizedPath === '/prayer-times/cities' ||
    (normalizedPath.startsWith('/prayer-times/') && normalizedPath !== '/prayer-times');

  return (
    <div
      role="region"
      aria-label="Prayer Times Section Navigation"
      className="w-full bg-emerald-950/95 prayer-dark:bg-stone-950/95 border-b border-emerald-900/50 prayer-dark:border-stone-800 text-white shadow-sm transition-colors duration-200"
    >
      {/* Row 1: Prayer Identity + Desktop Section Tabs + Controls */}
      <div className="max-w-4xl mx-auto px-3 sm:px-4 h-14 sm:h-15 flex items-center justify-between gap-2 sm:gap-3">
        {/* Section Brand */}
        <button
          type="button"
          onClick={() => onNavigate('/prayer-times')}
          className="flex items-center gap-2.5 min-w-0 shrink text-left cursor-pointer group"
          title="Noakhali Kitchen Prayer Times Dashboard"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-emerald-800/90 prayer-dark:bg-emerald-900/70 flex items-center justify-center border border-emerald-700/60 shadow-inner shrink-0 group-hover:border-amber-400 transition-colors">
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z" />
            </svg>
          </div>
          <div className="min-w-0 leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-xs sm:text-sm tracking-tight text-white truncate">
                Prayer Times
              </span>
              <span className="hidden sm:inline-block text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-emerald-800/80 text-amber-300">
                নামাজের সময়সূচী
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] font-medium text-emerald-300/90 prayer-dark:text-emerald-400 truncate">
              Qibla · Hijri Calendar · Mosque Guide
            </p>
          </div>
        </button>

        {/* Desktop Secondary Navigation */}
        <nav
          aria-label="Prayer Times Sub-Navigation"
          className="hidden lg:flex items-center gap-4 text-xs font-medium text-emerald-100/90"
        >
          <button
            type="button"
            onClick={() => onNavigate('/prayer-times')}
            className={`flex items-center gap-1.5 hover:text-white transition-colors py-1.5 whitespace-nowrap cursor-pointer ${
              isDashboard ? 'text-amber-300 font-semibold' : ''
            }`}
          >
            <Home className="w-3.5 h-3.5" />
            <span>Today</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/prayer-times/cities')}
            className={`flex items-center gap-1.5 hover:text-white transition-colors py-1.5 whitespace-nowrap cursor-pointer ${
              isDirectory ? 'text-amber-300 font-semibold' : ''
            }`}
          >
            <Globe className="w-3.5 h-3.5 text-emerald-300" />
            <span>Cities</span>
          </button>

          <button
            type="button"
            onClick={onScrollToCalendar}
            className="flex items-center gap-1.5 hover:text-white transition-colors py-1.5 whitespace-nowrap cursor-pointer"
          >
            <CalendarDays className="w-3.5 h-3.5 text-amber-300" />
            <span>Calendar</span>
          </button>

          <button
            type="button"
            onClick={onScrollToQibla}
            className="flex items-center gap-1.5 hover:text-white transition-colors py-1.5 whitespace-nowrap cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5 text-emerald-400" />
            <span>Qibla</span>
          </button>

          <button
            type="button"
            onClick={onOpenRecipes}
            className="flex items-center gap-1.5 hover:text-white transition-colors py-1.5 whitespace-nowrap cursor-pointer"
          >
            <UtensilsCrossed className="w-3.5 h-3.5 text-amber-400" />
            <span>Meals</span>
          </button>

          <button
            type="button"
            onClick={onOpenGuide}
            className="flex items-center gap-1.5 hover:text-white transition-colors py-1.5 whitespace-nowrap cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-emerald-300" />
            <span>Guide</span>
          </button>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenLocationPicker}
            className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-emerald-900/70 hover:bg-emerald-800/80 prayer-dark:bg-stone-900 prayer-dark:hover:bg-stone-800 border border-emerald-700/50 prayer-dark:border-stone-700 text-xs font-medium text-emerald-100 hover:text-white transition-all max-w-[125px] sm:max-w-[180px] shrink cursor-pointer"
            title="Change City or Geolocation"
          >
            <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="truncate text-[11px] sm:text-xs">
              {location.name.split('(')[0].trim()}
              {location.stateCode ? `, ${location.stateCode}` : ''}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-emerald-900/70 hover:bg-emerald-800/80 prayer-dark:bg-stone-900 prayer-dark:hover:bg-stone-800 border border-emerald-700/50 prayer-dark:border-stone-700 flex items-center justify-center text-emerald-200 hover:text-white transition-colors shrink-0 cursor-pointer"
            title="Calculation Settings (Hanafi/ISNA/Offsets)"
            aria-label="Calculation Settings"
          >
            <Sliders className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-300" />
          </button>

          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-emerald-900/70 hover:bg-emerald-800/80 prayer-dark:bg-stone-900 prayer-dark:hover:bg-stone-800 border border-emerald-700/50 prayer-dark:border-stone-700 flex items-center justify-center text-amber-300 hover:text-amber-200 transition-colors shrink-0 cursor-pointer"
              title={isDarkMode ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
              aria-label={isDarkMode ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            >
              {isDarkMode ? <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
            </button>
          )}
        </div>
      </div>

      {/* Row 2: Secondary Mobile & Tablet In-Section Navigation */}
      <nav
        aria-label="Mobile Prayer Times Sub-Navigation"
        className="lg:hidden border-t border-emerald-900/50 prayer-dark:border-stone-800/80 bg-emerald-950/90 prayer-dark:bg-stone-950/90"
      >
        <div className="max-w-4xl mx-auto px-1.5 sm:px-3 py-1 grid grid-cols-6 sm:flex sm:items-center sm:justify-center gap-0.5 sm:gap-2 text-[10px] sm:text-xs font-semibold">
          <button
            type="button"
            onClick={() => onNavigate('/prayer-times')}
            className={`flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 px-1 sm:px-2.5 py-1 sm:py-1.5 rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
              isDashboard
                ? 'bg-emerald-800 text-amber-300'
                : 'text-emerald-100/85 hover:bg-emerald-900/60 hover:text-white'
            }`}
          >
            <Home className="w-3.5 h-3.5 shrink-0" />
            <span>Today</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/prayer-times/cities')}
            className={`flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 px-1 sm:px-2.5 py-1 sm:py-1.5 rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
              isDirectory
                ? 'bg-emerald-800 text-amber-300'
                : 'text-emerald-100/85 hover:bg-emerald-900/60 hover:text-white'
            }`}
          >
            <Globe className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
            <span>Cities</span>
          </button>

          <button
            type="button"
            onClick={onScrollToCalendar}
            className="flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 px-1 sm:px-2.5 py-1 sm:py-1.5 rounded-lg whitespace-nowrap text-emerald-100/85 hover:bg-emerald-900/60 hover:text-white transition-colors cursor-pointer"
          >
            <CalendarDays className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span>Calendar</span>
          </button>

          <button
            type="button"
            onClick={onScrollToQibla}
            className="flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 px-1 sm:px-2.5 py-1 sm:py-1.5 rounded-lg whitespace-nowrap text-emerald-100/85 hover:bg-emerald-900/60 hover:text-white transition-colors cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Qibla</span>
          </button>

          <button
            type="button"
            onClick={onOpenRecipes}
            className="flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 px-1 sm:px-2.5 py-1 sm:py-1.5 rounded-lg whitespace-nowrap text-emerald-100/85 hover:bg-emerald-900/60 hover:text-white transition-colors cursor-pointer"
          >
            <UtensilsCrossed className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>Meals</span>
          </button>

          <button
            type="button"
            onClick={onOpenGuide}
            className="flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 px-1 sm:px-2.5 py-1 sm:py-1.5 rounded-lg whitespace-nowrap text-emerald-100/85 hover:bg-emerald-900/60 hover:text-white transition-colors cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
            <span>Guide</span>
          </button>
        </div>
      </nav>
    </div>
  );
};
