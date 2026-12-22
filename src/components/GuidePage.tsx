import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { DISEASE_DATABASE } from '../data/diseases';
import { getUiBaseLang } from '../data/hubTranslations';
import { UI_COPY } from '../data/translations';
import { CropKey, Language } from '../types/app';

interface GuidePageProps {
  lang: Language;
  initialCropFilter?: CropKey | 'All';
  embedded?: boolean;
}

export function GuidePage({ lang, initialCropFilter = 'All', embedded = false }: GuidePageProps) {
  const baseLang = getUiBaseLang(lang);
  const t = UI_COPY[baseLang];
  const [cropFilter, setCropFilter] = useState<CropKey | 'All'>(initialCropFilter);
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(DISEASE_DATABASE[0].id);

  useEffect(() => {
    setCropFilter(initialCropFilter);
  }, [initialCropFilter]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DISEASE_DATABASE.filter((item) => {
      const matchesCrop = cropFilter === 'All' || item.crop === cropFilter;
      if (!matchesCrop) return false;
      if (!q) return true;
      return (
        item.name.ta.toLowerCase().includes(q) ||
        item.name.en.toLowerCase().includes(q) ||
        item.cropName.ta.toLowerCase().includes(q) ||
        item.cropName.en.toLowerCase().includes(q)
      );
    });
  }, [cropFilter, query]);

  const cropTabs: Array<{ value: CropKey | 'All'; label: string }> = [
    { value: 'All', label: t.guide.allCrops },
    { value: 'Tomato', label: baseLang === 'ta' ? 'தக்காளி' : 'Tomato' },
    { value: 'Potato', label: baseLang === 'ta' ? 'உருளைக்கிழங்கு' : 'Potato' },
    { value: 'Pepper', label: baseLang === 'ta' ? 'குடைமிளகாய்' : 'Pepper' },
  ];

  return (
    <div className={embedded ? 'space-y-6' : 'max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6'}>
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#14231A] mb-1">{t.guide.title}</h2>
        <p className="text-sm sm:text-base text-[#4A5D51] max-w-2xl">{t.guide.subtitle}</p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-1 p-1 bg-[#EAF2EC] rounded-xl overflow-x-auto">
          {cropTabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setCropFilter(tab.value)}
              className={`min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                cropFilter === tab.value
                  ? 'bg-white text-[#14532D] shadow-sm'
                  : 'text-[#4A5D51] hover:text-[#14231A]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-[#5A6D61] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.guide.searchPlaceholder}
            className="w-full min-h-[44px] pl-10 pr-4 rounded-xl bg-white border border-[#CBD8CF] text-sm text-[#14231A] placeholder:text-[#6B7E72] focus:border-[#15803D]"
          />
        </div>
      </div>

      <p className="text-sm text-[#4A5D51] bg-[#F0FDF4] border border-[#BBF7D0] rounded-xl p-4">
        {t.guide.safetyBanner}
      </p>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#DCE6DF] p-10 text-center text-[#4A5D51]">
          {t.guide.noResults}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => {
            const open = expandedId === item.id;
            return (
              <div key={item.id} className="bg-white rounded-2xl border border-[#DCE6DF] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setExpandedId(open ? null : item.id)}
                  className="w-full min-h-[64px] px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#F9FBF9] transition-colors cursor-pointer"
                  aria-expanded={open}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6D61] mb-0.5">
                      <span>{item.cropName[baseLang]}</span>
                      <span aria-hidden="true">·</span>
                      <span className={item.isHealthy ? 'text-[#15803D] font-semibold' : 'text-[#991B1B] font-semibold'}>
                        {item.isHealthy ? t.guide.healthyTag : t.guide.diseaseTag}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-[#14231A] truncate">
                      {item.name[baseLang]}
                    </h3>
                  </div>
                  {open ? (
                    <ChevronUp className="w-5 h-5 text-[#4A5D51] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#4A5D51] shrink-0" />
                  )}
                </button>

                {open && (
                  <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-[#EBF1ED] space-y-5">
                    <p className="text-sm sm:text-base text-[#3B4E42] leading-relaxed">
                      {item.overview[baseLang]}
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      <div>
                        <h4 className="text-sm font-bold text-[#14231A] mb-2">{t.guide.symptoms}</h4>
                        <ul className="space-y-1.5 text-sm text-[#4A5D51] list-disc pl-4">
                          {item.symptoms[baseLang].map((line, i) => <li key={i}>{line}</li>)}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-[#14231A] mb-2">{t.guide.prevention}</h4>
                        <ul className="space-y-1.5 text-sm text-[#4A5D51] list-disc pl-4">
                          {item.preventivePractices[baseLang].map((line, i) => <li key={i}>{line}</li>)}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-[#14231A] mb-2">{t.guide.hygiene}</h4>
                        <ul className="space-y-1.5 text-sm text-[#4A5D51] list-disc pl-4">
                          {item.farmHygiene[baseLang].map((line, i) => <li key={i}>{line}</li>)}
                        </ul>
                      </div>
                    </div>
                    <div className="pt-4 border-t border-[#EBF1ED]">
                      <p className="text-xs font-bold text-[#14532D] mb-1">{t.guide.expertWhen}</p>
                      <p className="text-sm text-[#3B4E42] leading-relaxed">
                        {item.whenToContactExpert[baseLang]}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
