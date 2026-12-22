import { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  CloudRain,
  Compass,
  Droplets,
  Loader2,
  MapPin,
  RefreshCw,
  Thermometer,
  Wind,
} from 'lucide-react';
import { DISTRICTS } from '../data/districts';
import { getHubCopy, getUiBaseLang } from '../data/hubTranslations';
import { Language, ScoutingReport, WeatherResponse } from '../types/app';

interface WeatherRiskPageProps {
  lang: Language;
  onReportProblem: () => void;
}

export function WeatherRiskPage({ lang, onReportProblem }: WeatherRiskPageProps) {
  const baseLang = getUiBaseLang(lang);
  const hub = getHubCopy(lang);
  const [districtId, setDistrictId] = useState(DISTRICTS[0].id);
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [reports, setReports] = useState<ScoutingReport[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedDistrict = DISTRICTS.find((d) => d.id === districtId) || DISTRICTS[0];

  const loadWeather = useCallback(
    async (opts?: { lat?: number; lon?: number }) => {
      setLoading(true);
      setError(null);
      try {
        const params =
          opts?.lat !== undefined && opts?.lon !== undefined
            ? `lat=${encodeURIComponent(String(opts.lat))}&lon=${encodeURIComponent(String(opts.lon))}`
            : `district=${encodeURIComponent(districtId)}`;
        const [wRes, rRes] = await Promise.all([
          fetch(`/api/weather?${params}`),
          fetch(`/api/scouting?district=${encodeURIComponent(selectedDistrict.nameEn)}`),
        ]);
        if (!wRes.ok) {
          throw new Error('Weather unavailable');
        }
        const wData = (await wRes.json()) as WeatherResponse;
        setWeather(wData);
        if (rRes.ok) {
          const rData = (await rRes.json()) as { items?: ScoutingReport[] };
          setReports(Array.isArray(rData.items) ? rData.items : []);
        }
      } catch {
        setError(
          baseLang === 'ta'
            ? 'வானிலைத் தகவலைப் பெற முடியவில்லை. மீண்டும் முயற்சிக்கவும்.'
            : 'Unable to fetch live weather right now. Please try again.'
        );
      } finally {
        setLoading(false);
      }
    },
    [districtId, selectedDistrict.nameEn, baseLang]
  );

  useEffect(() => {
    loadWeather();
  }, [loadWeather]);

  const useGpsLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported in this browser.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => loadWeather({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
      () =>
        setError(
          baseLang === 'ta'
            ? 'GPS இருப்பிட அனுமதி மறுக்கப்பட்டது.'
            : 'Location permission denied. Select a district instead.'
        )
    );
  };

  const riskBadgeText = (level: 'low' | 'moderate' | 'high') =>
    level === 'high'
      ? { text: hub.weather.riskHigh, cls: 'text-[#991B1B]', bar: 'bg-[#DC2626]' }
      : level === 'moderate'
        ? { text: hub.weather.riskModerate, cls: 'text-[#92400E]', bar: 'bg-[#D97706]' }
        : { text: hub.weather.riskLow, cls: 'text-[#15803D]', bar: 'bg-[#16A34A]' };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#14231A] mb-2">
            {hub.weather.title}
          </h1>
          <p className="text-sm sm:text-base text-[#4A5D51]">{hub.weather.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <MapPin className="w-4 h-4 text-[#15803D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={districtId}
              onChange={(e) => setDistrictId(e.target.value)}
              className="min-h-[44px] pl-9 pr-4 rounded-xl bg-white border border-[#CBD8CF] text-sm font-medium text-[#14231A]"
            >
              {DISTRICTS.map((d) => (
                <option key={d.id} value={d.id}>
                  {baseLang === 'ta' ? d.nameTa : d.nameEn}
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            onClick={useGpsLocation}
            className="min-h-[44px] px-4 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] text-[#14532D] text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Compass className="w-4 h-4" />
            <span>{hub.weather.useGps}</span>
          </button>
          <button
            type="button"
            onClick={() => loadWeather()}
            className="min-h-[44px] px-3.5 rounded-xl bg-white border border-[#CBD8CF] text-[#4A5D51] text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">{hub.weather.refresh}</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] p-4 text-sm text-[#991B1B]">
          {error}
        </div>
      )}

      {loading && !weather ? (
        <div className="bg-white rounded-2xl border border-[#DCE6DF] p-12 text-center">
          <Loader2 className="w-7 h-7 animate-spin text-[#15803D] mx-auto" />
        </div>
      ) : (
        weather && (
          <>
            {/* Current conditions summary */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-white rounded-2xl border border-[#DCE6DF] p-5">
                <div className="flex items-center gap-2 text-xs text-[#5A6D61] mb-1">
                  <Thermometer className="w-4 h-4 text-[#15803D]" />
                  <span>{hub.weather.temp}</span>
                </div>
                <p className="text-2xl sm:text-3xl font-bold text-[#14231A] tabular-nums">
                  {Math.round(weather.current.temp)}°C
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-[#DCE6DF] p-5">
                <div className="flex items-center gap-2 text-xs text-[#5A6D61] mb-1">
                  <Droplets className="w-4 h-4 text-[#15803D]" />
                  <span>{hub.weather.humidity}</span>
                </div>
                <p className="text-2xl sm:text-3xl font-bold text-[#14231A] tabular-nums">
                  {Math.round(weather.current.humidity)}%
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-[#DCE6DF] p-5">
                <div className="flex items-center gap-2 text-xs text-[#5A6D61] mb-1">
                  <Wind className="w-4 h-4 text-[#15803D]" />
                  <span>{hub.weather.wind}</span>
                </div>
                <p className="text-2xl sm:text-3xl font-bold text-[#14231A] tabular-nums">
                  {Math.round(weather.current.windSpeed)} km/h
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-[#DCE6DF] p-5">
                <div className="flex items-center gap-2 text-xs text-[#5A6D61] mb-1">
                  <CloudRain className="w-4 h-4 text-[#15803D]" />
                  <span>{hub.weather.rain}</span>
                </div>
                <p className="text-2xl sm:text-3xl font-bold text-[#14231A] tabular-nums">
                  {weather.current.rainMm.toFixed(1)} mm
                </p>
              </div>
            </div>

            {/* Weather Alerts */}
            <div className="bg-white rounded-2xl border border-[#DCE6DF] p-6 space-y-3">
              <h2 className="text-lg font-bold text-[#14231A]">{hub.weather.alertsTitle}</h2>
              {weather.alerts.length === 0 ? (
                <p className="text-sm text-[#4A5D51]">{hub.weather.noAlerts}</p>
              ) : (
                <div className="space-y-3">
                  {weather.alerts.map((alert, i) => (
                    <div
                      key={i}
                      className={`rounded-xl border p-4 flex items-start gap-3 ${
                        alert.severity === 'alert'
                          ? 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
                          : 'bg-[#FFFBEB] border-[#FDE68A] text-[#92400E]'
                      }`}
                    >
                      <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-bold">
                          {baseLang === 'ta' ? alert.titleTa : alert.titleEn}
                        </p>
                        <p className="text-sm mt-0.5">
                          {baseLang === 'ta' ? alert.messageTa : alert.messageEn}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 7-day Forecast */}
            <div className="bg-white rounded-2xl border border-[#DCE6DF] p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#14231A]">{hub.weather.forecastTitle}</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                {weather.daily.map((day) => (
                  <div
                    key={day.date}
                    className="rounded-xl bg-[#F7F9F7] border border-[#E6EEE8] p-3 text-center space-y-1.5"
                  >
                    <p className="text-xs font-semibold text-[#4A5D51]">
                      {new Date(day.date).toLocaleDateString(baseLang === 'ta' ? 'ta-IN' : 'en-IN', {
                        weekday: 'short',
                        day: 'numeric',
                      })}
                    </p>
                    <p className="text-base font-bold text-[#14231A] tabular-nums">
                      {Math.round(day.tempMax)}° / {Math.round(day.tempMin)}°
                    </p>
                    <p className="text-xs text-[#15803D] font-medium tabular-nums">
                      {Math.round(day.rainProb)}% · {day.rainMm.toFixed(1)}mm
                    </p>
                    <p className="text-[11px] text-[#5A6D61] tabular-nums">
                      {Math.round(day.humidityMean)}% RH
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Disease Risk + Pest Life-Cycle Forecast */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-[#DCE6DF] p-6 space-y-4">
                <h2 className="text-lg font-bold text-[#14231A]">{hub.weather.diseaseRiskTitle}</h2>
                <div className="space-y-4">
                  {weather.diseaseRisks.map((risk) => {
                    const style = riskBadgeText(risk.level);
                    return (
                      <div key={risk.id} className="space-y-1.5 pb-4 border-b border-[#EBF1ED] last:border-b-0 last:pb-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-bold text-[#14231A]">
                            {baseLang === 'ta' ? risk.nameTa : risk.nameEn}
                          </p>
                          <span className={`text-xs font-semibold tabular-nums whitespace-nowrap ${style.cls}`}>
                            {style.text} · {risk.score}%
                          </span>
                        </div>
                        <div className="h-2 bg-[#E6EEE8] rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${style.bar}`} style={{ width: `${risk.score}%` }} />
                        </div>
                        <p className="text-xs text-[#5A6D61]">{baseLang === 'ta' ? risk.reasonTa : risk.reasonEn}</p>
                        <p className="text-xs sm:text-sm text-[#3B4E42]">{baseLang === 'ta' ? risk.actionTa : risk.actionEn}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-[#DCE6DF] p-6 space-y-4">
                <h2 className="text-lg font-bold text-[#14231A]">{hub.weather.pestRiskTitle}</h2>
                <div className="space-y-4">
                  {weather.pestRisks.map((risk) => {
                    const style = riskBadgeText(risk.level);
                    return (
                      <div key={risk.id} className="space-y-1.5 pb-4 border-b border-[#EBF1ED] last:border-b-0 last:pb-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-bold text-[#14231A]">
                            {baseLang === 'ta' ? risk.nameTa : risk.nameEn}
                          </p>
                          <span className={`text-xs font-semibold tabular-nums whitespace-nowrap ${style.cls}`}>
                            {style.text} · {risk.score}%
                          </span>
                        </div>
                        <div className="h-2 bg-[#E6EEE8] rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${style.bar}`} style={{ width: `${risk.score}%` }} />
                        </div>
                        <p className="text-xs text-[#5A6D61]">{baseLang === 'ta' ? risk.reasonTa : risk.reasonEn}</p>
                        <p className="text-xs sm:text-sm text-[#3B4E42]">{baseLang === 'ta' ? risk.actionTa : risk.actionEn}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* District Outbreak Surveillance */}
            <div className="bg-white rounded-2xl border border-[#DCE6DF] p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-[#14231A]">
                    {hub.weather.surveillanceTitle}
                  </h2>
                  <p className="text-xs text-[#5A6D61]">{hub.weather.surveillanceNote}</p>
                </div>
                <button
                  type="button"
                  onClick={onReportProblem}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#15803D] text-white text-sm font-semibold hover:bg-[#166534] cursor-pointer whitespace-nowrap"
                >
                  {hub.weather.reportProblemBtn}
                </button>
              </div>

              {reports.length === 0 ? (
                <p className="text-sm text-[#4A5D51]">{hub.weather.surveillanceEmpty}</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {reports.slice(0, 6).map((r) => (
                    <div key={r.id} className="rounded-xl bg-[#F7F9F7] border border-[#E6EEE8] p-4 space-y-1">
                      <p className="text-xs text-[#5A6D61]">
                        {r.district} · {r.crop} · {r.issueType} · {r.severity}
                      </p>
                      <p className="text-sm text-[#14231A] font-medium">{r.notes}</p>
                      <p className="text-xs text-[#5A6D61] tabular-nums">
                        {new Date(r.createdAt).toLocaleDateString(baseLang === 'ta' ? 'ta-IN' : 'en-IN')}
                        {r.latitude !== undefined && r.longitude !== undefined
                          ? ` · ${r.latitude.toFixed(3)}, ${r.longitude.toFixed(3)}`
                          : ''}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )
      )}
    </div>
  );
}
