import { Camera, CloudSun, Home, MessageSquareText, Wrench } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../data/districts';
import { getHubCopy } from '../data/hubTranslations';
import { AppPage, Language } from '../types/app';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  lang: Language;
  currentPage: AppPage;
  onNavigate: (page: AppPage) => void;
  onToggleLanguage: (next: Language) => void;
}

export function Navbar({ lang, currentPage, onNavigate, onToggleLanguage }: NavbarProps) {
  const hub = getHubCopy(lang);
  const isActive = (page: AppPage) => {
    if (page === 'scan') return currentPage === 'scan' || currentPage === 'result';
    if (page === 'tools') {
      return (
        currentPage === 'tools' ||
        currentPage === 'guide' ||
        currentPage === 'experts' ||
        currentPage === 'dashboard'
      );
    }
    return currentPage === page;
  };

  const navItems: Array<{ id: AppPage; label: string; icon: typeof Home }> = [
    { id: 'home', label: hub.nav.home, icon: Home },
    { id: 'scan', label: hub.nav.scan, icon: Camera },
    { id: 'assistant', label: hub.nav.assistant, icon: MessageSquareText },
    { id: 'weather', label: hub.nav.weather, icon: CloudSun },
    { id: 'tools', label: hub.nav.tools, icon: Wrench },
  ];

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#DCE6DF]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Single-line brand mark */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 min-h-[44px] text-left focus-visible:outline-2 focus-visible:outline-offset-2 rounded-lg cursor-pointer"
            aria-label="பயிர் மொழி Paiyir Mozhi"
          >
            <BrandLogo className="w-8 h-8 shrink-0" />
            <span className="text-lg font-bold tracking-tight text-[#14231A] whitespace-nowrap shrink-0">
              {lang === 'ta' ? 'பயிர் மொழி' : 'Paiyir Mozhi'}
            </span>
          </button>

          {/* Zone 2: Clean single-line text navigation (desktop) */}
          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium"
            aria-label="Main navigation"
          >
            {navItems.map((item) => {
              const active = isActive(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`relative py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'text-[#15803D] font-semibold'
                      : 'text-[#4A5D51] hover:text-[#14231A]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#15803D] rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Multilingual language selector (5 Indian languages) */}
          <div className="shrink-0">
            <select
              value={lang}
              onChange={(e) => onToggleLanguage(e.target.value as Language)}
              aria-label="Select language"
              className="min-h-[40px] pl-3 pr-7 py-1.5 text-xs sm:text-sm font-semibold text-[#14532D] bg-[#F0FDF4] border border-[#BBF7D0] rounded-lg hover:bg-[#DCFCE7] transition-colors cursor-pointer"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      {/* Mobile bottom thumb-zone tab navigation */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#DCE6DF] pb-safe"
        aria-label="Mobile navigation"
      >
        <div className="grid grid-cols-5 h-16">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center justify-center min-h-[44px] px-1 transition-colors cursor-pointer ${
                  active ? 'text-[#15803D]' : 'text-[#5A6D61]'
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={active ? 2.4 : 1.8} />
                <span className="text-[11px] font-medium mt-1 truncate max-w-full leading-tight">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
