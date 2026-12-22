import { useEffect, useState } from 'react';
import { AssistantPage } from './components/AssistantPage';
import { DashboardPage } from './components/DashboardPage';
import { ExpertsPage } from './components/ExpertsPage';
import { GuidePage } from './components/GuidePage';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { ResultPage } from './components/ResultPage';
import { ScanPage } from './components/ScanPage';
import { ToolsHubPage } from './components/ToolsHubPage';
import { WeatherRiskPage } from './components/WeatherRiskPage';
import { getUiBaseLang } from './data/hubTranslations';
import { UI_COPY } from './data/translations';
import {
  AppPage,
  CropKey,
  HealthResponse,
  Language,
  PredictionResult,
  ToolsTab,
} from './types/app';

const LANG_STORAGE_KEY = 'paiyir_mozhi_lang_v1';
const HISTORY_STORAGE_KEY = 'paiyir_mozhi_history_v1';

function loadInitialLanguage(): Language {
  try {
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === 'ta' || stored === 'en' || stored === 'hi' || stored === 'te' || stored === 'kn') {
      return stored;
    }
  } catch {
    // Ignore storage read errors
  }
  return 'ta';
}

function loadInitialHistory(): PredictionResult[] {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(loadInitialLanguage);
  const [page, setPage] = useState<AppPage>('home');
  const [toolsTab, setToolsTab] = useState<ToolsTab>('planner');
  const [scanMode, setScanMode] = useState<'upload' | 'camera'>('upload');
  const [guideCropFilter, setGuideCropFilter] = useState<CropKey | 'All'>('All');
  const [history, setHistory] = useState<PredictionResult[]>(loadInitialHistory);
  const [currentResult, setCurrentResult] = useState<PredictionResult | null>(null);
  const [cloudConnected, setCloudConnected] = useState(false);

  const baseLang = getUiBaseLang(lang);
  const t = UI_COPY[baseLang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history.slice(0, 25)));
    } catch {
      try {
        localStorage.setItem(
          HISTORY_STORAGE_KEY,
          JSON.stringify(history.slice(0, 25).map((item) => ({ ...item, imageDataUrl: '' })))
        );
      } catch {
        // Ignore
      }
    }
  }, [history]);

  useEffect(() => {
    let active = true;
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: HealthResponse | null) => {
        if (active && data) setCloudConnected(Boolean(data.supabaseConfigured));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const navigate = (nextPage: AppPage, cropFilter?: CropKey, nextToolsTab?: ToolsTab) => {
    if (cropFilter) {
      setGuideCropFilter(cropFilter);
    } else if (nextPage === 'guide' || nextToolsTab === 'guide') {
      setGuideCropFilter('All');
    }
    if (nextToolsTab) {
      setToolsTab(nextToolsTab);
    }
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenScan = (mode: 'upload' | 'camera') => {
    setScanMode(mode);
    setPage('scan');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePredictionResult = (result: PredictionResult) => {
    setCurrentResult(result);
    setHistory((prev) => [result, ...prev.filter((item) => item.id !== result.id)].slice(0, 25));
    setPage('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSave = (id: string) => {
    setHistory((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, savedGuidance: !item.savedGuidance } : item
      )
    );
    setCurrentResult((prev) =>
      prev && prev.id === id ? { ...prev, savedGuidance: !prev.savedGuidance } : prev
    );
  };

  const handleDeleteHistory = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
    setCurrentResult((prev) => (prev && prev.id === id ? null : prev));
  };

  const handleClearHistory = () => {
    setHistory([]);
    setCurrentResult(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9F7] text-[#14231A]">
      <Navbar
        lang={lang}
        currentPage={page}
        onNavigate={(p) => navigate(p)}
        onToggleLanguage={setLang}
      />

      <main className="flex-1 pb-20 md:pb-12">
        {page === 'home' && (
          <HomePage
            lang={lang}
            onChangeLanguage={setLang}
            onOpenScan={handleOpenScan}
            onNavigate={navigate}
          />
        )}

        {page === 'scan' && (
          <ScanPage lang={lang} initialMode={scanMode} onResult={handlePredictionResult} />
        )}

        {page === 'result' && (
          <ResultPage
            lang={lang}
            result={currentResult}
            onNavigate={(p) => navigate(p)}
            onToggleSave={handleToggleSave}
          />
        )}

        {page === 'assistant' && <AssistantPage lang={lang} />}

        {page === 'weather' && (
          <WeatherRiskPage
            lang={lang}
            onReportProblem={() => navigate('tools', undefined, 'records')}
          />
        )}

        {page === 'tools' && (
          <ToolsHubPage
            lang={lang}
            activeTab={toolsTab}
            onChangeTab={setToolsTab}
            guideCropFilter={guideCropFilter}
            history={history}
            cloudConnected={cloudConnected}
            onViewResult={(item) => {
              setCurrentResult(item);
              setPage('result');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onToggleSave={handleToggleSave}
            onDelete={handleDeleteHistory}
            onClearAll={handleClearHistory}
            onStartScan={() => handleOpenScan('upload')}
          />
        )}

        {page === 'guide' && <GuidePage lang={lang} initialCropFilter={guideCropFilter} />}
        {page === 'experts' && <ExpertsPage lang={lang} />}
        {page === 'dashboard' && (
          <DashboardPage
            lang={lang}
            history={history}
            cloudConnected={cloudConnected}
            onViewResult={(item) => {
              setCurrentResult(item);
              setPage('result');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onToggleSave={handleToggleSave}
            onDelete={handleDeleteHistory}
            onClearAll={handleClearHistory}
            onStartScan={() => handleOpenScan('upload')}
          />
        )}
      </main>

      <footer className="hidden md:block border-t border-[#DCE6DF] bg-white">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#4A5D51]">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.disclaimer}</p>
        </div>
      </footer>
    </div>
  );
}
