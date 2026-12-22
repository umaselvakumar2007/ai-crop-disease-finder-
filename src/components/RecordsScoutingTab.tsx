import { useCallback, useEffect, useState } from 'react';
import { Camera, Compass, Loader2, Mic, Plus, Square, Trash2 } from 'lucide-react';
import { DISTRICTS } from '../data/districts';
import { getUiBaseLang } from '../data/hubTranslations';
import { useVoiceRecorder } from '../hooks/useVoiceRecorder';
import { FarmPlot, Language, ScoutingReport } from '../types/app';

const PLOTS_KEY = 'paiyir_mozhi_plots_v1';

interface RecordsScoutingTabProps {
  lang: Language;
}

export function RecordsScoutingTab({ lang }: RecordsScoutingTabProps) {
  const isTa = getUiBaseLang(lang) === 'ta';

  const [plots, setPlots] = useState<FarmPlot[]>(() => {
    try {
      const raw = localStorage.getItem(PLOTS_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // Ignore
    }
    return [];
  });
  const [plotName, setPlotName] = useState('');
  const [plotCrop, setPlotCrop] = useState('Tomato');
  const [plotAcres, setPlotAcres] = useState(1);

  const [reports, setReports] = useState<ScoutingReport[]>([]);
  const [district, setDistrict] = useState(DISTRICTS[0].nameEn);
  const [crop, setCrop] = useState('Tomato');
  const [issueType, setIssueType] = useState<ScoutingReport['issueType']>('disease');
  const [severity, setSeverity] = useState<ScoutingReport['severity']>('moderate');
  const [notes, setNotes] = useState('');
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const [coords, setCoords] = useState<{ lat: number; lon: number } | null>(null);
  const [imgData, setImgData] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const handleVoiceTranscript = useCallback((text: string) => {
    setVoiceTranscript(text);
    setNotes((prev) => (prev ? `${prev} ${text}` : text));
    setStatusMsg(isTa ? 'குரல் குறிப்பு சேர்க்கப்பட்டது.' : 'Voice note transcribed and added.');
  }, [isTa]);

  const handleVoiceError = useCallback((msg: string) => {
    setStatusMsg(msg);
  }, []);

  const { isRecording, isTranscribing, toggleRecording } = useVoiceRecorder({
    lang,
    onTranscript: handleVoiceTranscript,
    onError: handleVoiceError,
  });

  useEffect(() => {
    try {
      localStorage.setItem(PLOTS_KEY, JSON.stringify(plots));
    } catch {
      // Ignore
    }
  }, [plots]);

  useEffect(() => {
    fetch('/api/scouting')
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { items?: ScoutingReport[] } | null) => {
        if (d?.items) setReports(d.items);
      })
      .catch(() => {});
  }, []);

  const captureGps = () => {
    if (!navigator.geolocation) {
      setStatusMsg('Geolocation unavailable.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lon: pos.coords.longitude });
        setStatusMsg(
          isTa
            ? `GPS இணைக்கப்பட்டது: ${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`
            : `GPS attached: ${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`
        );
      },
      () => setStatusMsg(isTa ? 'GPS அனுமதி மறுக்கப்பட்டது.' : 'GPS permission denied.')
    );
  };

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f || !['image/jpeg', 'image/png'].includes(f.type)) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string' && reader.result.length <= 270_000) {
        setImgData(reader.result);
      } else {
        setStatusMsg(
          isTa
            ? 'சிறிய அளவிலான படத்தைத் தேர்ந்தெடுக்கவும்.'
            : 'Please choose a smaller image (< 200 KB) for the scouting log.'
        );
      }
    };
    reader.readAsDataURL(f);
  };

  const submitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!notes.trim()) return;
    setSubmitting(true);
    setStatusMsg(null);
    try {
      const res = await fetch('/api/scouting', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          district,
          plotName: plotName || 'Field Plot',
          crop,
          issueType,
          severity,
          notes,
          voiceTranscript: voiceTranscript || undefined,
          latitude: coords?.lat,
          longitude: coords?.lon,
          imageDataUrl: imgData || undefined,
        }),
      });
      if (!res.ok) throw new Error('Save failed');
      const created = (await res.json()) as ScoutingReport;
      setReports((prev) => [created, ...prev]);
      setNotes('');
      setVoiceTranscript('');
      setImgData('');
      setStatusMsg(
        isTa
          ? 'வயல் அறிக்கை சேமிக்கப்பட்டு மாவட்ட கண்காணிப்பில் இணைக்கப்பட்டது.'
          : 'Scouting report saved and shared with district outbreak monitoring.'
      );
    } catch {
      setStatusMsg(isTa ? 'அறிக்கையைச் சேமிக்க முடியவில்லை.' : 'Could not save report.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Digital Farm Records (Plots) */}
      <div className="bg-white rounded-2xl border border-[#DCE6DF] p-5 sm:p-6 space-y-4">
        <h2 className="text-xl font-bold text-[#14231A]">
          {isTa ? 'எனது பண்ணை நிலப் பதிவுகள்' : 'Digital Farm Records (Plots)'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <input
            type="text"
            value={plotName}
            onChange={(e) => setPlotName(e.target.value)}
            placeholder={isTa ? 'நிலத்தின் பெயர்' : 'Plot name'}
            className="min-h-[44px] px-3 rounded-xl border border-[#CBD8CF] text-sm"
          />
          <select
            value={plotCrop}
            onChange={(e) => setPlotCrop(e.target.value)}
            className="min-h-[44px] px-3 rounded-xl border border-[#CBD8CF] bg-white text-sm"
          >
            <option value="Tomato">{isTa ? 'தக்காளி' : 'Tomato'}</option>
            <option value="Potato">{isTa ? 'உருளைக்கிழங்கு' : 'Potato'}</option>
            <option value="Pepper">{isTa ? 'குடைமிளகாய்' : 'Pepper'}</option>
          </select>
          <input
            type="number"
            min={0.1}
            step={0.1}
            value={plotAcres}
            onChange={(e) => setPlotAcres(Number(e.target.value))}
            placeholder="Acres"
            className="min-h-[44px] px-3 rounded-xl border border-[#CBD8CF] text-sm tabular-nums"
          />
          <button
            type="button"
            onClick={() => {
              if (!plotName.trim()) return;
              setPlots((prev) => [
                {
                  id: `p_${Date.now()}`,
                  name: plotName.trim(),
                  crop: plotCrop,
                  areaAcres: Number(plotAcres) || 1,
                  soilType: 'Loam',
                  sowingDate: new Date().toISOString().slice(0, 10),
                  district,
                },
                ...prev,
              ]);
              setPlotName('');
            }}
            className="min-h-[44px] px-4 rounded-xl bg-[#15803D] text-white font-semibold text-sm inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{isTa ? 'நிலம் சேர்' : 'Add Plot'}</span>
          </button>
        </div>

        {plots.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
            {plots.map((p) => (
              <div
                key={p.id}
                className="rounded-xl bg-[#F7F9F7] border border-[#E6EEE8] p-4 flex items-start justify-between gap-2"
              >
                <div>
                  <p className="text-sm font-bold text-[#14231A]">{p.name}</p>
                  <p className="text-xs text-[#5A6D61] tabular-nums">
                    {p.crop} · {p.areaAcres} acres · {p.sowingDate}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPlots((prev) => prev.filter((x) => x.id !== p.id))}
                  className="text-[#5A6D61] hover:text-[#991B1B] p-1 cursor-pointer"
                  aria-label="Delete plot"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Geotagged Digital Scouting Report Form */}
      <form
        onSubmit={submitReport}
        className="bg-white rounded-2xl border border-[#DCE6DF] p-5 sm:p-6 space-y-4"
      >
        <div>
          <h2 className="text-xl font-bold text-[#14231A]">
            {isTa ? 'GPS & குரல் வயல் அறிக்கை' : 'Geotagged Digital Scouting Report'}
          </h2>
          <p className="text-sm text-[#4A5D51] mt-1">
            {isTa
              ? 'படம், குரல் குறிப்பு மற்றும் GPS இருப்பிடத்துடன் பயிர் பிரச்சினையைப் பதிவு செய்யுங்கள்.'
              : 'Log crop problems with GPS coordinates, voice notes, and an optional photo to alert your district.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <select
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="min-h-[44px] px-3 rounded-xl border border-[#CBD8CF] bg-white text-sm"
          >
            {DISTRICTS.map((d) => (
              <option key={d.id} value={d.nameEn}>
                {isTa ? d.nameTa : d.nameEn}
              </option>
            ))}
          </select>
          <select
            value={crop}
            onChange={(e) => setCrop(e.target.value)}
            className="min-h-[44px] px-3 rounded-xl border border-[#CBD8CF] bg-white text-sm"
          >
            <option value="Tomato">{isTa ? 'தக்காளி' : 'Tomato'}</option>
            <option value="Potato">{isTa ? 'உருளைக்கிழங்கு' : 'Potato'}</option>
            <option value="Pepper">{isTa ? 'குடைமிளகாய்' : 'Pepper'}</option>
          </select>
          <select
            value={issueType}
            onChange={(e) => setIssueType(e.target.value as ScoutingReport['issueType'])}
            className="min-h-[44px] px-3 rounded-xl border border-[#CBD8CF] bg-white text-sm"
          >
            <option value="disease">{isTa ? 'நோய்' : 'Disease'}</option>
            <option value="pest">{isTa ? 'பூச்சி' : 'Pest'}</option>
            <option value="nutrient">{isTa ? 'ஊட்டச்சத்து' : 'Nutrient'}</option>
            <option value="water">{isTa ? 'நீர் பிரச்சினை' : 'Water'}</option>
            <option value="other">{isTa ? 'பிற' : 'Other'}</option>
          </select>
          <select
            value={severity}
            onChange={(e) => setSeverity(e.target.value as ScoutingReport['severity'])}
            className="min-h-[44px] px-3 rounded-xl border border-[#CBD8CF] bg-white text-sm"
          >
            <option value="low">{isTa ? 'குறைவு' : 'Low'}</option>
            <option value="moderate">{isTa ? 'மிதமானது' : 'Moderate'}</option>
            <option value="high">{isTa ? 'அதிகம்' : 'High'}</option>
          </select>
        </div>

        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={
            isTa
              ? 'நீங்கள் கண்ட அறிகுறிகளை எழுதுங்கள் அல்லது பேசிப் பதிவு செய்யுங்கள்...'
              : 'Describe field symptoms or use the voice button below...'
          }
          className="w-full p-3.5 rounded-xl border border-[#CBD8CF] text-sm"
          required
        />

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={captureGps}
            className="min-h-[44px] px-4 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] text-[#14532D] text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Compass className="w-4 h-4" />
            <span>
              {coords ? `${coords.lat.toFixed(3)}, ${coords.lon.toFixed(3)}` : isTa ? 'GPS சேர்' : 'Attach GPS'}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleRecording}
            disabled={isTranscribing}
            className={`min-h-[44px] px-4 rounded-xl border text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60 ${
              isRecording
                ? 'bg-[#DC2626] border-[#DC2626] text-white'
                : 'bg-white border-[#CBD8CF] text-[#14532D]'
            }`}
          >
            {isTranscribing ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isRecording ? (
              <Square className="w-3.5 h-3.5 fill-current" />
            ) : (
              <Mic className="w-4 h-4" />
            )}
            <span>
              {isTranscribing
                ? isTa ? 'மாற்றுகிறது...' : 'Transcribing...'
                : isRecording
                  ? isTa ? 'நிறுத்து' : 'Stop'
                  : isTa ? 'குரல் குறிப்பு' : 'Voice Note'}
            </span>
          </button>

          <label className="min-h-[44px] px-4 rounded-xl bg-white border border-[#CBD8CF] text-[#14532D] text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer">
            <Camera className="w-4 h-4" />
            <span>
              {imgData ? (isTa ? 'படம் இணைக்கப்பட்டது' : 'Photo Ready') : isTa ? 'படம் சேர்' : 'Add Photo'}
            </span>
            <input type="file" accept="image/jpeg,image/png" onChange={handlePhoto} className="hidden" />
          </label>

          <button
            type="submit"
            disabled={submitting || isRecording || isTranscribing}
            className="ml-auto min-h-[44px] px-5 rounded-xl bg-[#15803D] text-white font-semibold text-sm hover:bg-[#166534] disabled:opacity-60 cursor-pointer"
          >
            {isTa ? 'அறிக்கையைச் சமர்ப்பி' : 'Submit Report'}
          </button>
        </div>

        {statusMsg && <p className="text-sm text-[#15803D] font-medium">{statusMsg}</p>}
      </form>

      {reports.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-base font-bold text-[#14231A]">
            {isTa ? 'சமீபத்திய வயல் அறிக்கைகள்' : 'Recent Scouting Reports'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {reports.slice(0, 8).map((r) => (
              <div key={r.id} className="bg-white rounded-2xl border border-[#DCE6DF] p-4 flex gap-3">
                {r.imageDataUrl && (
                  <img src={r.imageDataUrl} alt={r.crop} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                )}
                <div className="min-w-0 space-y-1">
                  <p className="text-xs text-[#5A6D61] tabular-nums">
                    {r.district} · {r.crop} · {r.issueType} · {r.severity}
                  </p>
                  <p className="text-sm text-[#14231A]">{r.notes}</p>
                  {r.latitude !== undefined && r.longitude !== undefined && (
                    <p className="text-xs text-[#15803D] tabular-nums">
                      GPS: {r.latitude.toFixed(4)}, {r.longitude.toFixed(4)}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
