import {
  ArrowRight,
  Calculator,
  Camera,
  CloudSun,
  MessageSquareText,
  PhoneCall,
  Store,
  Upload,
  Users,
} from 'lucide-react';
import { SUPPORTED_CROPS } from '../data/diseases';
import { LANGUAGE_OPTIONS } from '../data/districts';
import { getHubCopy, getUiBaseLang } from '../data/hubTranslations';
import { UI_COPY } from '../data/translations';
import { AppPage, CropKey, Language, ToolsTab } from '../types/app';
import { SafeImage } from './SafeImage';

interface HomePageProps {
  lang: Language;
  onChangeLanguage: (lang: Language) => void;
  onOpenScan: (mode: 'upload' | 'camera') => void;
  onNavigate: (page: AppPage, cropFilter?: CropKey, toolsTab?: ToolsTab) => void;
}

export function HomePage({ lang, onChangeLanguage, onOpenScan, onNavigate }: HomePageProps) {
  const baseLang = getUiBaseLang(lang);
  const t = UI_COPY[baseLang];
  const hub = getHubCopy(lang);

  const hubItems = [
    {
      icon: Camera,
      title: hub.hubCards.scan.title,
      desc: hub.hubCards.scan.desc,
      action: () => onOpenScan('upload'),
    },
    {
      icon: MessageSquareText,
      title: hub.hubCards.assistant.title,
      desc: hub.hubCards.assistant.desc,
      action: () => onNavigate('assistant'),
    },
    {
      icon: CloudSun,
      title: hub.hubCards.weather.title,
      desc: hub.hubCards.weather.desc,
      action: () => onNavigate('weather'),
    },
    {
      icon: Calculator,
      title: hub.hubCards.planner.title,
      desc: hub.hubCards.planner.desc,
      action: () => onNavigate('tools', undefined, 'planner'),
    },
    {
      icon: Store,
      title: hub.hubCards.market.title,
      desc: hub.hubCards.market.desc,
      action: () => onNavigate('tools', undefined, 'market'),
    },
    {
      icon: Users,
      title: hub.hubCards.community.title,
      desc: hub.hubCards.community.desc,
      action: () => onNavigate('tools', undefined, 'experts'),
    },
  ];

  return (
    <div className="space-y-14 sm:space-y-20 pb-8">
      {/* Hero section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Explicit 5-language choice right on the home screen */}
            <div
              className="flex flex-wrap items-center self-start gap-1 p-1 rounded-lg bg-[#EAF2EC] mb-6"
              role="group"
              aria-label={t.hero.languagePrompt}
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onChangeLanguage(opt.code)}
                  className={`min-h-[38px] px-3 py-1.5 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    lang === opt.code
                      ? 'bg-white text-[#14532D] shadow-sm'
                      : 'text-[#4A5D51] hover:text-[#14231A]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <p className="text-sm font-semibold text-[#15803D] mb-2">
              {t.brand} ({t.brandEn})
            </p>

            <h1 className="text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.18] tracking-tight text-[#14231A] mb-4">
              {t.hero.headline}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#3B4E42] max-w-xl mb-3">
              {t.hero.instruction}
            </p>

            <p className="text-sm text-[#5A6D61] mb-8">{t.hero.disclaimerShort}</p>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => onOpenScan('upload')}
                className="min-h-[52px] px-6 py-3 rounded-xl bg-[#15803D] text-white font-semibold text-base hover:bg-[#166534] active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2.5 shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Upload className="w-5 h-5" />
                <span>{t.hero.uploadBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenScan('camera')}
                className="min-h-[52px] px-6 py-3 rounded-xl bg-white text-[#14532D] border border-[#15803D]/35 font-semibold text-base hover:bg-[#F0FDF4] active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Camera className="w-5 h-5" />
                <span>{t.hero.cameraBtn}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-64 sm:h-80 lg:h-full lg:min-h-[420px] rounded-2xl overflow-hidden shadow-sm">
              <SafeImage
                src="/src/assets/images/hero_tamil_crops_1797899852164.jpg"
                alt={t.hero.heroImageAlt}
                loading="eager"
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C2617]/75 via-[#0C2617]/15 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-white">
                <p className="text-sm sm:text-base font-medium leading-snug max-w-md">
                  {t.taglineSecondary}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Smart Farming Suite Hub (All 25 Features organized cleanly) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="border-t border-[#DCE6DF] pt-12 sm:pt-14">
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#14231A] mb-2">{hub.hubTitle}</h2>
            <p className="text-base text-[#4A5D51]">{hub.hubSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {hubItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={item.action}
                  className="group text-left bg-white rounded-2xl p-6 border border-[#DCE6DF] hover:border-[#15803D]/60 transition-colors flex flex-col justify-between gap-4 cursor-pointer"
                >
                  <div className="space-y-3">
                    <div className="w-11 h-11 rounded-xl bg-[#F0FDF4] text-[#15803D] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-[#14231A] leading-snug">{item.title}</h3>
                    <p className="text-sm text-[#4A5D51] leading-relaxed">{item.desc}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] group-hover:translate-x-0.5 transition-transform">
                    <span>{baseLang === 'ta' ? 'திற' : 'Open'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Supported Crops */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#14231A] mb-2">{t.crops.title}</h2>
            <p className="text-base text-[#4A5D51]">{t.crops.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('tools', undefined, 'guide')}
            className="self-start sm:self-auto min-h-[44px] text-sm font-semibold text-[#15803D] hover:text-[#166534] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{t.crops.viewGuide}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SUPPORTED_CROPS.map((crop) => (
            <button
              key={crop.key}
              type="button"
              onClick={() => onNavigate('tools', crop.key, 'guide')}
              className="group text-left bg-white rounded-2xl overflow-hidden border border-[#DCE6DF] hover:border-[#15803D]/50 transition-colors flex flex-col cursor-pointer"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <SafeImage
                  src={crop.image}
                  alt={crop.name[baseLang]}
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-baseline justify-between gap-2 mb-1.5">
                  <h3 className="text-lg font-bold text-[#14231A]">{crop.name[baseLang]}</h3>
                  <span className="text-xs text-[#4A5D51] tabular-nums whitespace-nowrap shrink-0">
                    {t.crops.supportedCount(crop.categoriesCount)}
                  </span>
                </div>
                <p className="text-sm text-[#4A5D51] leading-relaxed">
                  {crop.description[baseLang]}
                </p>
              </div>
            </button>
          ))}
        </div>
        <p className="text-sm text-[#4A5D51] mt-5">{t.crops.note}</p>
      </section>

      {/* Agricultural Expert Assistance Banner */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl border border-[#DCE6DF] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto">
            <SafeImage
              src="/src/assets/images/farmer_inspection_1797899851946.jpg"
              alt={t.expertBanner.imageAlt}
              wrapperClassName="w-full h-full"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#14231A] mb-3">
              {t.expertBanner.title}
            </h2>
            <p className="text-base text-[#4A5D51] leading-relaxed max-w-xl mb-4">
              {t.expertBanner.desc}
            </p>
            <p className="text-sm font-semibold text-[#14532D] mb-6 tabular-nums">
              {t.expertBanner.helplineLabel}
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('tools', undefined, 'experts')}
                className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#15803D] text-white font-semibold text-sm sm:text-base hover:bg-[#166534] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.expertBanner.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="tel:18001801551"
                className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#F0FDF4] text-[#14532D] border border-[#BBF7D0] font-semibold text-sm sm:text-base hover:bg-[#DCFCE7] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 tabular-nums"
              >
                <PhoneCall className="w-4 h-4" />
                <span>1800-180-1551</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
