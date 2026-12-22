import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Camera,
  CheckCircle2,
  HelpCircle,
  PhoneCall,
  ShieldAlert,
} from 'lucide-react';
import { DISEASE_MAP } from '../data/diseases';
import { getUiBaseLang } from '../data/hubTranslations';
import { UI_COPY } from '../data/translations';
import { AppPage, Language, ModelClassName, PredictionResult } from '../types/app';
import { SafeImage } from './SafeImage';

interface ResultPageProps {
  lang: Language;
  result: PredictionResult | null;
  onNavigate: (page: AppPage) => void;
  onToggleSave: (id: string) => void;
}

export function ResultPage({ lang, result, onNavigate, onToggleSave }: ResultPageProps) {
  const baseLang = getUiBaseLang(lang);
  const t = UI_COPY[baseLang];

  if (!result) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
        <p className="text-base text-[#4A5D51] mb-6">{t.result.emptyState}</p>
        <button
          type="button"
          onClick={() => onNavigate('scan')}
          className="min-h-[48px] px-6 py-3 rounded-xl bg-[#15803D] text-white font-semibold hover:bg-[#166534] inline-flex items-center gap-2 cursor-pointer"
        >
          <Camera className="w-5 h-5" />
          <span>{t.result.backToScan}</span>
        </button>
      </div>
    );
  }

  const diseaseInfo =
    result.classId !== 'UNKNOWN' ? DISEASE_MAP[result.classId as ModelClassName] : undefined;

  const isHealthy = result.status === 'healthy';
  const isUncertain = result.status === 'uncertain';
  const confidencePct = Math.round(Math.max(0, Math.min(100, result.confidence * 100)));

  const engineLabel =
    result.analysisMode === 'keras-fastapi'
      ? t.result.engineKeras
      : result.analysisMode === 'gemini-vision'
        ? t.result.engineGemini
        : t.result.engineDemo;

  const statusTone = isHealthy
    ? {
        bg: 'bg-[#F0FDF4]',
        border: 'border-[#BBF7D0]',
        text: 'text-[#14532D]',
        icon: CheckCircle2,
      }
    : isUncertain
      ? {
          bg: 'bg-[#FFFBEB]',
          border: 'border-[#FDE68A]',
          text: 'text-[#92400E]',
          icon: HelpCircle,
        }
      : {
          bg: 'bg-[#FEF2F2]',
          border: 'border-[#FECACA]',
          text: 'text-[#991B1B]',
          icon: AlertTriangle,
        };

  const StatusIcon = statusTone.icon;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('scan')}
          className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#15803D] hover:text-[#166534] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.result.backToScan}</span>
        </button>

        <div className="flex items-center gap-2 text-xs text-[#4A5D51] tabular-nums">
          <span>{engineLabel}</span>
          <span aria-hidden="true">·</span>
          <span>
            {new Date(result.createdAt).toLocaleDateString(baseLang === 'ta' ? 'ta-IN' : 'en-IN', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            })}
          </span>
        </div>
      </div>

      {/* Demo mode clear disclosure banner */}
      {result.analysisMode === 'demo' && (
        <div className="rounded-xl bg-[#FFFBEB] border border-[#FDE68A] p-4 flex items-start gap-3 text-[#92400E]">
          <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
          <p className="text-sm font-medium leading-snug">{t.result.demoModeNotice}</p>
        </div>
      )}

      {/* Main Summary Card */}
      <div className="bg-white rounded-2xl border border-[#DCE6DF] overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
        <div className="md:col-span-5 bg-[#F1F6F2] min-h-[240px]">
          <SafeImage
            src={result.imageDataUrl || ''}
            alt={result.diseaseName[baseLang]}
            wrapperClassName="w-full h-full min-h-[240px]"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div
              className={`rounded-xl border p-4 flex items-start gap-3 ${statusTone.bg} ${statusTone.border} ${statusTone.text}`}
            >
              <StatusIcon className="w-6 h-6 shrink-0 mt-0.5" />
              <div>
                <p className="text-base font-bold leading-snug">
                  {isHealthy
                    ? t.result.healthyTitle
                    : isUncertain
                      ? result.diseaseName[baseLang]
                      : result.diseaseName[baseLang]}
                </p>
                <p className="text-sm mt-1 leading-relaxed">
                  {isHealthy
                    ? t.result.healthyMessage
                    : isUncertain
                      ? t.result.uncertainMessage
                      : result.analysisSummary[baseLang]}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2 border-t border-[#E6EEE8]">
              <div>
                <p className="text-xs text-[#5A6D61] mb-1">{t.result.cropLabel}</p>
                <p className="text-base font-bold text-[#14231A]">{result.cropName[baseLang]}</p>
              </div>
              <div>
                <p className="text-xs text-[#5A6D61] mb-1">{t.result.predictionLabel}</p>
                <p className="text-base font-bold text-[#14231A]">{result.diseaseName[baseLang]}</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-xs text-[#5A6D61] mb-1">{t.result.confidenceLabel}</p>
                <p className="text-base font-bold text-[#14231A] tabular-nums">
                  {confidencePct}%
                </p>
                <div className="h-2 w-full bg-[#E6EEE8] rounded-full overflow-hidden mt-1.5">
                  <div
                    className={`h-full rounded-full ${
                      isHealthy
                        ? 'bg-[#16A34A]'
                        : isUncertain
                          ? 'bg-[#D97706]'
                          : 'bg-[#DC2626]'
                    }`}
                    style={{ width: `${confidencePct}%` }}
                  />
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#4A5D51] leading-relaxed">
              {t.result.preliminaryNotice}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onToggleSave(result.id)}
              className={`min-h-[48px] px-5 py-2.5 rounded-xl font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                result.savedGuidance
                  ? 'bg-[#14532D] text-white'
                  : 'bg-[#F0FDF4] text-[#14532D] border border-[#BBF7D0] hover:bg-[#DCFCE7]'
              }`}
            >
              {result.savedGuidance ? (
                <BookmarkCheck className="w-4 h-4" />
              ) : (
                <Bookmark className="w-4 h-4" />
              )}
              <span>{result.savedGuidance ? t.result.guidanceSaved : t.result.saveGuidance}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('experts')}
              className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#15803D] text-white font-semibold text-sm hover:bg-[#166534] inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <PhoneCall className="w-4 h-4" />
              <span>{t.result.contactExpertBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('scan')}
              className="min-h-[48px] px-5 py-2.5 rounded-xl bg-white text-[#4A5D51] border border-[#CBD8CF] font-semibold text-sm hover:bg-[#F7F9F7] inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Camera className="w-4 h-4" />
              <span>{t.result.scanAnother}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Detailed Preventive Guidance */}
      {diseaseInfo && !isUncertain && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-[#DCE6DF] p-6 space-y-3 md:col-span-2">
            <h2 className="text-lg font-bold text-[#14231A]">{t.result.overviewTitle}</h2>
            <p className="text-sm sm:text-base text-[#3B4E42] leading-relaxed">
              {diseaseInfo.overview[baseLang]}
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-[#DCE6DF] p-6 space-y-3">
            <h2 className="text-lg font-bold text-[#14231A]">{t.result.symptomsTitle}</h2>
            <ul className="space-y-2 text-sm sm:text-base text-[#3B4E42] list-disc pl-5">
              {diseaseInfo.symptoms[baseLang].map((item, idx) => (
                <li key={idx} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-[#DCE6DF] p-6 space-y-3">
            <h2 className="text-lg font-bold text-[#14231A]">{t.result.preventionTitle}</h2>
            <ul className="space-y-2 text-sm sm:text-base text-[#3B4E42] list-disc pl-5">
              {diseaseInfo.preventivePractices[baseLang].map((item, idx) => (
                <li key={idx} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-[#DCE6DF] p-6 space-y-3">
            <h2 className="text-lg font-bold text-[#14231A]">{t.result.hygieneTitle}</h2>
            <ul className="space-y-2 text-sm sm:text-base text-[#3B4E42] list-disc pl-5">
              {diseaseInfo.farmHygiene[baseLang].map((item, idx) => (
                <li key={idx} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#F0FDF4] rounded-2xl border border-[#BBF7D0] p-6 space-y-3">
            <h2 className="text-lg font-bold text-[#14532D]">{t.result.whenExpertTitle}</h2>
            <p className="text-sm sm:text-base text-[#1E3B28] leading-relaxed">
              {diseaseInfo.whenToContactExpert[baseLang]}
            </p>
            <a
              href="tel:18001801551"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-[#15803D] hover:text-[#166534] tabular-nums"
            >
              <PhoneCall className="w-4 h-4" />
              <span>1800-180-1551</span>
            </a>
          </div>
        </div>
      )}

      {/* Safety reminder */}
      <div className="rounded-xl bg-white border border-[#DCE6DF] p-4 sm:p-5 text-sm text-[#4A5D51] leading-relaxed">
        {t.result.safetyNote}
      </div>
    </div>
  );
}
