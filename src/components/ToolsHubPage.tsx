import { getHubCopy, getUiBaseLang } from '../data/hubTranslations';
import { CropKey, Language, PredictionResult, ToolsTab } from '../types/app';
import { DashboardPage } from './DashboardPage';
import { ExpertsPage } from './ExpertsPage';
import { GuidePage } from './GuidePage';
import { MarketPage } from './MarketPage';
import { PlannerTab } from './PlannerTab';
import { RecordsScoutingTab } from './RecordsScoutingTab';
import { SatelliteTab } from './SatelliteTab';
import { ScheduleTab } from './ScheduleTab';

interface ToolsHubPageProps {
  lang: Language;
  activeTab: ToolsTab;
  onChangeTab: (tab: ToolsTab) => void;
  guideCropFilter: CropKey | 'All';
  history: PredictionResult[];
  cloudConnected: boolean;
  onViewResult: (item: PredictionResult) => void;
  onToggleSave: (id: string) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
  onStartScan: () => void;
}

export function ToolsHubPage({
  lang,
  activeTab,
  onChangeTab,
  guideCropFilter,
  history,
  cloudConnected,
  onViewResult,
  onToggleSave,
  onDelete,
  onClearAll,
  onStartScan,
}: ToolsHubPageProps) {
  const hub = getHubCopy(lang);
  const isTa = getUiBaseLang(lang) === 'ta';

  const tabs: Array<{ id: ToolsTab; label: string }> = [
    { id: 'planner', label: hub.toolsTabs.planner },
    { id: 'schedule', label: hub.toolsTabs.schedule },
    { id: 'records', label: hub.toolsTabs.records },
    { id: 'satellite', label: hub.toolsTabs.satellite },
    { id: 'market', label: hub.toolsTabs.market },
    { id: 'guide', label: hub.toolsTabs.guide },
    { id: 'experts', label: hub.toolsTabs.experts },
    { id: 'history', label: hub.toolsTabs.history },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#14231A] mb-1">
          {isTa ? 'பண்ணை கருவிகள் & வளங்கள்' : 'Farm Tools & Resources'}
        </h1>
        <p className="text-sm sm:text-base text-[#4A5D51]">{hub.hubSubtitle}</p>
      </div>

      {/* Scrollable clean segmented tab bar */}
      <div className="flex items-center gap-1.5 p-1.5 bg-[#EAF2EC] rounded-xl overflow-x-auto">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeTab(tab.id)}
              className={`min-h-[40px] px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'bg-white text-[#14532D] shadow-sm'
                  : 'text-[#4A5D51] hover:text-[#14231A]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'planner' && <PlannerTab lang={lang} />}
        {activeTab === 'schedule' && <ScheduleTab lang={lang} />}
        {activeTab === 'records' && <RecordsScoutingTab lang={lang} />}
        {activeTab === 'satellite' && <SatelliteTab lang={lang} />}
        {activeTab === 'market' && <MarketPage lang={lang} />}
        {activeTab === 'guide' && <GuidePage lang={lang} initialCropFilter={guideCropFilter} embedded />}
        {activeTab === 'experts' && <ExpertsPage lang={lang} embedded />}
        {activeTab === 'history' && (
          <DashboardPage
            lang={lang}
            history={history}
            cloudConnected={cloudConnected}
            onViewResult={onViewResult}
            onToggleSave={onToggleSave}
            onDelete={onDelete}
            onClearAll={onClearAll}
            onStartScan={onStartScan}
            embedded
          />
        )}
      </div>
    </div>
  );
}
