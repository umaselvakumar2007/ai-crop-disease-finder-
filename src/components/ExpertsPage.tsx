import { useMemo, useState } from 'react';
import { ExternalLink, MapPin, PhoneCall, ShieldCheck } from 'lucide-react';
import { REGION_OPTIONS, VERIFIED_EXPERT_RESOURCES } from '../data/experts';
import { getUiBaseLang } from '../data/hubTranslations';
import { UI_COPY } from '../data/translations';
import { Language } from '../types/app';
import { CommunitySection } from './CommunitySection';

interface ExpertsPageProps {
  lang: Language;
  embedded?: boolean;
}

export function ExpertsPage({ lang, embedded = false }: ExpertsPageProps) {
  const baseLang = getUiBaseLang(lang);
  const t = UI_COPY[baseLang];
  const [region, setRegion] = useState<string>('Tamil Nadu');

  const selectedRegionLabel =
    REGION_OPTIONS.find((r) => r.value === region)?.label[baseLang] || region;

  const filteredResources = useMemo(() => {
    if (region === 'All India') return VERIFIED_EXPERT_RESOURCES;
    return VERIFIED_EXPERT_RESOURCES.filter(
      (res) => res.regions.includes('All India') || res.regions.includes('Tamil Nadu')
    );
  }, [region]);

  return (
    <div className={embedded ? 'space-y-8' : 'max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8'}>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h2 className="text-xl sm:text-2xl font-bold text-[#14231A] mb-1">{t.experts.title}</h2>
          <p className="text-sm sm:text-base text-[#4A5D51]">{t.experts.subtitle}</p>
        </div>

        <div className="w-full md:w-64">
          <label htmlFor="region-select" className="block text-xs font-semibold text-[#4A5D51] mb-1.5">
            {t.experts.regionLabel}
          </label>
          <div className="relative">
            <MapPin className="w-4 h-4 text-[#15803D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              id="region-select"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="w-full min-h-[44px] pl-9 pr-4 rounded-xl bg-white border border-[#CBD8CF] text-sm font-medium text-[#14231A]"
            >
              {REGION_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label[baseLang]}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] p-4 sm:p-5 flex items-start gap-3 text-[#14532D]">
        <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5" />
        <div className="space-y-1 text-sm leading-relaxed">
          <p className="font-medium">{t.experts.honestyNote}</p>
          <p className="text-[#1E3B28]">{t.experts.localOfficeHint(selectedRegionLabel)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredResources.map((resource) => (
          <div key={resource.id} className="bg-white rounded-2xl border border-[#DCE6DF] p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs text-[#15803D] font-semibold">
                <span>{t.experts.verifiedLabel}</span>
                <span aria-hidden="true" className="text-[#9AB0A1]">·</span>
                <span className="text-[#5A6D61] font-normal">
                  {resource.verifiedSourceNote[baseLang]}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#14231A] leading-snug">
                  {resource.name[baseLang]}
                </h3>
                <p className="text-sm text-[#4A5D51] mt-1">{resource.organization[baseLang]}</p>
              </div>
              <p className="text-sm text-[#3B4E42] leading-relaxed">
                {resource.description[baseLang]}
              </p>
              <div className="text-xs sm:text-sm text-[#4A5D51] space-y-1 pt-2 border-t border-[#EBF1ED]">
                <p>
                  <span className="font-semibold text-[#14231A]">{t.experts.languagesLabel}: </span>
                  {resource.languages[baseLang]}
                </p>
                {resource.hours && (
                  <p>
                    <span className="font-semibold text-[#14231A]">{t.experts.hoursLabel}: </span>
                    {resource.hours[baseLang]}
                  </p>
                )}
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              {resource.phone && (
                <a
                  href={`tel:${resource.phone.replace(/[^0-9+]/g, '')}`}
                  className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#15803D] text-white font-semibold text-sm hover:bg-[#166534] inline-flex items-center gap-2 tabular-nums whitespace-nowrap"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>{t.experts.callNow}: {resource.phone}</span>
                </a>
              )}
              {resource.website && (
                <a
                  href={resource.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-5 py-2.5 rounded-xl bg-white text-[#14532D] border border-[#15803D]/35 font-semibold text-sm hover:bg-[#F0FDF4] inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <span>{t.experts.visitPortal}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Farmer Community Q&A Network */}
      <CommunitySection lang={lang} />
    </div>
  );
}
