import { useMemo, useState } from 'react';
import { Bookmark, BookmarkCheck, Camera, Trash2 } from 'lucide-react';
import { getUiBaseLang } from '../data/hubTranslations';
import { UI_COPY } from '../data/translations';
import { Language, PredictionResult } from '../types/app';
import { SafeImage } from './SafeImage';

interface DashboardPageProps {
  lang: Language;
  history: PredictionResult[];
  cloudConnected: boolean;
  onViewResult: (item: PredictionResult) => void;
  onToggleSave: (id: string) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
  onStartScan: () => void;
  embedded?: boolean;
}

export function DashboardPage({
  lang,
  history,
  cloudConnected,
  onViewResult,
  onToggleSave,
  onDelete,
  onClearAll,
  onStartScan,
  embedded = false,
}: DashboardPageProps) {
  const baseLang = getUiBaseLang(lang);
  const t = UI_COPY[baseLang];
  const [tab, setTab] = useState<'all' | 'saved'>('all');
  const [confirmClear, setConfirmClear] = useState(false);

  const stats = useMemo(() => ({
    total: history.length,
    healthy: history.filter((h) => h.status === 'healthy').length,
    disease: history.filter((h) => h.status === 'disease').length,
    uncertain: history.filter((h) => h.status === 'uncertain').length,
  }), [history]);

  const items = useMemo(
    () => (tab === 'saved' ? history.filter((h) => Boolean(h.savedGuidance)) : history),
    [history, tab]
  );

  return (
    <div className={embedded ? 'space-y-6' : 'max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8'}>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#14231A] mb-1">{t.dashboard.title}</h2>
          <p className="text-sm sm:text-base text-[#4A5D51]">{t.dashboard.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={onStartScan}
          className="self-start sm:self-auto min-h-[44px] px-5 py-2 rounded-xl bg-[#15803D] text-white font-semibold text-sm hover:bg-[#166534] inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
        >
          <Camera className="w-4 h-4" />
          <span>{t.result.backToScan}</span>
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: t.dashboard.totalScans, value: stats.total, tone: 'text-[#14231A]' },
          { label: t.dashboard.healthyCount, value: stats.healthy, tone: 'text-[#15803D]' },
          { label: t.dashboard.flaggedCount, value: stats.disease, tone: 'text-[#991B1B]' },
          { label: t.dashboard.uncertainCount, value: stats.uncertain, tone: 'text-[#92400E]' },
        ].map((metric) => (
          <div key={metric.label} className="bg-white rounded-2xl border border-[#DCE6DF] p-5">
            <p className="text-xs text-[#5A6D61] mb-1">{metric.label}</p>
            <p className={`text-2xl sm:text-3xl font-bold tabular-nums ${metric.tone}`}>{metric.value}</p>
          </div>
        ))}
      </div>

      <p className="text-xs sm:text-sm text-[#4A5D51]">
        {cloudConnected ? t.dashboard.storageNoticeCloud : t.dashboard.storageNoticeLocal}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center p-1 bg-[#EAF2EC] rounded-xl">
          <button
            type="button"
            onClick={() => setTab('all')}
            className={`min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap cursor-pointer ${
              tab === 'all' ? 'bg-white text-[#14532D] shadow-sm' : 'text-[#4A5D51]'
            }`}
          >
            {t.dashboard.allTab}
          </button>
          <button
            type="button"
            onClick={() => setTab('saved')}
            className={`min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap cursor-pointer ${
              tab === 'saved' ? 'bg-white text-[#14532D] shadow-sm' : 'text-[#4A5D51]'
            }`}
          >
            {t.dashboard.savedTab}
          </button>
        </div>

        {history.length > 0 && (
          <div className="flex items-center gap-2">
            {confirmClear ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    onClearAll();
                    setConfirmClear(false);
                  }}
                  className="min-h-[40px] px-4 py-1.5 rounded-lg bg-[#DC2626] text-white text-xs sm:text-sm font-semibold cursor-pointer"
                >
                  {t.dashboard.confirmClear}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="min-h-[40px] px-3 py-1.5 rounded-lg border border-[#CBD8CF] bg-white text-[#4A5D51] text-xs sm:text-sm font-medium cursor-pointer"
                >
                  {t.dashboard.cancel}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="min-h-[40px] px-3 py-1.5 text-xs sm:text-sm font-medium text-[#5A6D61] hover:text-[#991B1B] cursor-pointer"
              >
                {t.dashboard.clearHistory}
              </button>
            )}
          </div>
        )}
      </div>

      {items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#DCE6DF] p-10 text-center space-y-4">
          <p className="text-base text-[#4A5D51]">
            {tab === 'saved' ? t.dashboard.emptySaved : t.dashboard.emptyHistory}
          </p>
          <button
            type="button"
            onClick={onStartScan}
            className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#15803D] text-white font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
          >
            <Camera className="w-4 h-4" />
            <span>{t.dashboard.startFirstScan}</span>
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => {
            const pct = Math.round(Math.max(0, Math.min(100, item.confidence * 100)));
            const dateText = new Date(item.createdAt).toLocaleDateString(
              baseLang === 'ta' ? 'ta-IN' : 'en-IN',
              { day: 'numeric', month: 'short', year: 'numeric' }
            );
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-[#DCE6DF] p-4 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <button
                  type="button"
                  onClick={() => onViewResult(item)}
                  className="flex items-center gap-4 flex-1 text-left min-w-0 cursor-pointer"
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0">
                    <SafeImage
                      src={item.imageDataUrl || ''}
                      alt={item.diseaseName[baseLang]}
                      wrapperClassName="w-full h-full"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6D61] mb-1">
                      <span>{item.cropName[baseLang]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{dateText}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums font-medium">{pct}%</span>
                    </div>
                    <p
                      className={`text-base font-bold truncate ${
                        item.status === 'healthy'
                          ? 'text-[#14532D]'
                          : item.status === 'uncertain'
                            ? 'text-[#92400E]'
                            : 'text-[#991B1B]'
                      }`}
                    >
                      {item.diseaseName[baseLang]}
                    </p>
                  </div>
                </button>
                <div className="flex items-center gap-2 shrink-0 justify-end">
                  <button
                    type="button"
                    onClick={() => onViewResult(item)}
                    className="min-h-[40px] px-3.5 py-1.5 rounded-lg bg-[#F0FDF4] text-[#14532D] border border-[#BBF7D0] text-xs sm:text-sm font-semibold cursor-pointer"
                  >
                    {t.dashboard.viewResult}
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleSave(item.id)}
                    className="min-h-[40px] min-w-[40px] rounded-lg border border-[#DCE6DF] text-[#4A5D51] flex items-center justify-center cursor-pointer"
                    aria-label={item.savedGuidance ? t.dashboard.saved : t.dashboard.save}
                  >
                    {item.savedGuidance ? (
                      <BookmarkCheck className="w-4 h-4 text-[#15803D]" />
                    ) : (
                      <Bookmark className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(item.id)}
                    className="min-h-[40px] min-w-[40px] rounded-lg border border-[#DCE6DF] text-[#5A6D61] hover:text-[#991B1B] flex items-center justify-center cursor-pointer"
                    aria-label={t.dashboard.deleteItem}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
