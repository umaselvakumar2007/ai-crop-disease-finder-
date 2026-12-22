import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Bug,
  Camera,
  CheckCircle2,
  FlaskConical,
  Leaf,
  Loader2,
  RefreshCw,
  ShieldAlert,
  Sprout,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { getHubCopy, getUiBaseLang } from '../data/hubTranslations';
import { UI_COPY } from '../data/translations';
import { Language, PredictionResult, ScanMode, SmartScanResult } from '../types/app';

interface ScanPageProps {
  lang: Language;
  initialMode: 'upload' | 'camera';
  onResult: (result: PredictionResult) => void;
}

const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png'];
const MAX_FILE_BYTES = 5 * 1024 * 1024;

export function ScanPage({ lang, initialMode, onResult }: ScanPageProps) {
  const baseLang = getUiBaseLang(lang);
  const t = UI_COPY[baseLang];
  const hub = getHubCopy(lang);

  const [scanMode, setScanMode] = useState<ScanMode>('disease');
  const [inputMode, setInputMode] = useState<'upload' | 'camera'>(initialMode);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [smartResult, setSmartResult] = useState<SmartScanResult | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const mobileCaptureRef = useRef<HTMLInputElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const stopCameraStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  }, []);

  useEffect(() => {
    setInputMode(initialMode);
  }, [initialMode]);

  useEffect(() => () => stopCameraStream(), [stopCameraStream]);

  useEffect(() => {
    if (inputMode !== 'camera') stopCameraStream();
  }, [inputMode, stopCameraStream]);

  const validateAndLoadFile = (file: File) => {
    setError(null);
    setSmartResult(null);
    const lowerName = file.name.toLowerCase();
    const validExt =
      lowerName.endsWith('.jpg') || lowerName.endsWith('.jpeg') || lowerName.endsWith('.png');
    if (!ALLOWED_TYPES.includes(file.type) && !validExt) {
      setError(t.scan.errorType);
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setError(t.scan.errorSize);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSelectedFile(file);
        setPreviewUrl(reader.result);
        stopCameraStream();
      }
    };
    reader.onerror = () => setError(t.scan.errorType);
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) validateAndLoadFile(file);
    e.target.value = '';
  };

  const startCamera = async () => {
    setError(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      mobileCaptureRef.current?.click();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 960 } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraActive(true);
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      });
    } catch (err) {
      const domErr = err as DOMException;
      setError(
        domErr?.name === 'NotAllowedError' || domErr?.name === 'PermissionDeniedError'
          ? t.scan.errorCameraDenied
          : t.scan.errorCamera
      );
    }
  };

  const captureFromVideo = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth) {
      setError(t.scan.errorCamera);
      return;
    }
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        validateAndLoadFile(new File([blob], `crop_leaf_${Date.now()}.jpg`, { type: 'image/jpeg' }));
      },
      'image/jpeg',
      0.92
    );
  };

  const clearSelection = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setSmartResult(null);
    setError(null);
  };

  const analyzeImage = async () => {
    if (!selectedFile || !previewUrl) return;
    setError(null);
    setSmartResult(null);
    setIsAnalyzing(true);

    try {
      const formData = new FormData();
      formData.append('image', selectedFile);
      formData.append('lang', lang);

      if (scanMode === 'disease') {
        const res = await fetch('/api/predict', { method: 'POST', body: formData });
        const payload = await res.json().catch(() => null);
        if (!res.ok || !payload) {
          setError(payload?.error?.[baseLang] || payload?.detail || t.scan.errorApi);
          return;
        }
        onResult({ ...payload, imageDataUrl: previewUrl });
      } else {
        formData.append('mode', scanMode);
        const res = await fetch('/api/analyze', { method: 'POST', body: formData });
        const payload = await res.json().catch(() => null);
        if (!res.ok || !payload) {
          setError(payload?.error || t.scan.errorApi);
          return;
        }
        setSmartResult({ ...payload, imageDataUrl: previewUrl });
      }
    } catch {
      setError(t.scan.errorNetwork);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const modeButtons: Array<{ id: ScanMode; label: string; icon: typeof Leaf }> = [
    { id: 'disease', label: hub.scanModes.disease, icon: Leaf },
    { id: 'pest', label: hub.scanModes.pest, icon: Bug },
    { id: 'nutrient', label: hub.scanModes.nutrient, icon: FlaskConical },
    { id: 'health_stage', label: hub.scanModes.health_stage, icon: Sprout },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#14231A] mb-2">{t.scan.title}</h1>
        <p className="text-base text-[#4A5D51]">{t.scan.subtitle}</p>
      </div>

      {/* Diagnostic Mode Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {modeButtons.map((m) => {
          const Icon = m.icon;
          const active = scanMode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setScanMode(m.id);
                setSmartResult(null);
              }}
              className={`min-h-[48px] px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                active
                  ? 'bg-[#15803D] border-[#15803D] text-white'
                  : 'bg-white border-[#DCE6DF] text-[#3B4E42] hover:bg-[#F0FDF4]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{m.label}</span>
            </button>
          );
        })}
      </div>

      {scanMode === 'disease' && (
        <p className="text-xs sm:text-sm text-[#15803D] font-medium">{t.scan.supportedLabel}</p>
      )}

      {/* Upload vs Camera toggle */}
      <div className="inline-flex items-center p-1 bg-[#EAF2EC] rounded-xl">
        <button
          type="button"
          onClick={() => setInputMode('upload')}
          className={`min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-semibold inline-flex items-center gap-2 cursor-pointer ${
            inputMode === 'upload' ? 'bg-white text-[#14532D] shadow-sm' : 'text-[#4A5D51]'
          }`}
        >
          <Upload className="w-4 h-4" />
          <span>{t.scan.uploadTab}</span>
        </button>
        <button
          type="button"
          onClick={() => setInputMode('camera')}
          className={`min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-semibold inline-flex items-center gap-2 cursor-pointer ${
            inputMode === 'camera' ? 'bg-white text-[#14532D] shadow-sm' : 'text-[#4A5D51]'
          }`}
        >
          <Camera className="w-4 h-4" />
          <span>{t.scan.cameraTab}</span>
        </button>
      </div>

      <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,.jpg,.jpeg,.png" onChange={handleFileChange} className="hidden" />
      <input ref={mobileCaptureRef} type="file" accept="image/jpeg,image/png" capture="environment" onChange={handleFileChange} className="hidden" />

      {/* Main Upload/Camera Card */}
      <div className="bg-white rounded-2xl border border-[#DCE6DF] p-5 sm:p-8">
        {previewUrl && selectedFile ? (
          <div className="space-y-5">
            <div className="relative rounded-xl overflow-hidden bg-[#F1F6F2] max-h-[380px] flex items-center justify-center">
              <img src={previewUrl} alt={t.scan.title} className="w-full max-h-[380px] object-contain" />
              {!isAnalyzing && (
                <button
                  type="button"
                  onClick={clearSelection}
                  className="absolute top-3 right-3 min-h-[44px] min-w-[44px] rounded-full bg-white/95 text-[#14231A] shadow-md flex items-center justify-center cursor-pointer"
                  aria-label={t.scan.removeImage}
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {isAnalyzing ? (
              <div className="rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] p-6 text-center">
                <Loader2 className="w-8 h-8 text-[#15803D] animate-spin mx-auto mb-3" />
                <p className="text-base font-semibold text-[#14532D]">{t.scan.analyzing}</p>
                <p className="text-sm text-[#4A5D51] mt-1">{t.scan.analyzingSub}</p>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={analyzeImage}
                  className="flex-1 min-h-[52px] px-6 py-3 rounded-xl bg-[#15803D] text-white font-semibold text-base hover:bg-[#166534] inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  <span>{t.scan.analyzeBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={clearSelection}
                  className="min-h-[52px] px-5 py-3 rounded-xl bg-white text-[#4A5D51] border border-[#CBD8CF] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>{t.scan.removeImage}</span>
                </button>
              </div>
            )}
          </div>
        ) : inputMode === 'upload' ? (
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              const f = e.dataTransfer.files?.[0];
              if (f) validateAndLoadFile(f);
            }}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            className={`rounded-xl border-2 border-dashed p-8 sm:p-12 text-center cursor-pointer transition-colors ${
              isDragging
                ? 'border-[#15803D] bg-[#F0FDF4]'
                : 'border-[#BFD1C4] bg-[#F9FBF9] hover:border-[#15803D]'
            }`}
          >
            <div className="w-14 h-14 rounded-2xl bg-[#DCFCE7] text-[#15803D] flex items-center justify-center mx-auto mb-4">
              <Upload className="w-7 h-7" />
            </div>
            <p className="text-lg font-semibold text-[#14231A] mb-2">{t.scan.dropTitle}</p>
            <p className="text-sm text-[#4A5D51] mb-5">{t.scan.dropSubtitle}</p>
            <span className="inline-flex min-h-[46px] items-center justify-center px-6 py-2 rounded-xl bg-[#15803D] text-white font-semibold text-sm">
              {t.scan.chooseFile}
            </span>
          </div>
        ) : (
          <div className="space-y-4">
            {cameraActive ? (
              <>
                <div className="rounded-xl overflow-hidden bg-[#0C2617] aspect-[4/3] max-h-[380px] flex items-center justify-center">
                  <video ref={videoRef} playsInline muted autoPlay className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={captureFromVideo}
                    className="flex-1 min-h-[48px] px-6 py-2.5 rounded-xl bg-[#15803D] text-white font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Camera className="w-5 h-5" />
                    <span>{t.scan.capturePhoto}</span>
                  </button>
                  <button
                    type="button"
                    onClick={stopCameraStream}
                    className="min-h-[48px] px-5 py-2.5 rounded-xl bg-white border border-[#CBD8CF] text-[#4A5D51] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>{t.scan.stopCamera}</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="rounded-xl border-2 border-dashed border-[#BFD1C4] bg-[#F9FBF9] p-10 text-center">
                <Camera className="w-10 h-10 text-[#15803D] mx-auto mb-3" />
                <button
                  type="button"
                  onClick={startCamera}
                  className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#15803D] text-white font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Camera className="w-5 h-5" />
                  <span>{t.scan.openCamera}</span>
                </button>
              </div>
            )}
          </div>
        )}

        {error && (
          <div role="alert" className="mt-5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] p-4 flex items-start gap-3 text-[#991B1B]">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <p className="text-sm">{error}</p>
          </div>
        )}
      </div>

      {/* Multi-mode Analysis Result */}
      {smartResult && (
        <div className="bg-white rounded-2xl border border-[#DCE6DF] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E6EEE8] pb-4">
            <div>
              <p className="text-xs text-[#5A6D61] mb-1">
                {smartResult.cropDetected}
                {smartResult.growthStage ? ` · ${smartResult.growthStage}` : ''}
                {` · ${Math.round(smartResult.confidence * 100)}%`}
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-[#14231A]">{smartResult.title}</h2>
            </div>
            <span
              className={`text-sm font-semibold inline-flex items-center gap-1.5 ${
                smartResult.status === 'healthy'
                  ? 'text-[#15803D]'
                  : smartResult.status === 'attention'
                    ? 'text-[#991B1B]'
                    : 'text-[#92400E]'
              }`}
            >
              {smartResult.status === 'healthy' ? (
                <CheckCircle2 className="w-4 h-4" />
              ) : (
                <AlertTriangle className="w-4 h-4" />
              )}
              <span>
                {smartResult.status === 'healthy'
                  ? baseLang === 'ta' ? 'ஆரோக்கியம்' : 'Healthy'
                  : smartResult.status === 'attention'
                    ? baseLang === 'ta' ? 'கவனம் தேவை' : 'Needs Attention'
                    : baseLang === 'ta' ? 'உறுதியற்றது' : 'Uncertain'}
              </span>
            </span>
          </div>

          <p className="text-base text-[#3B4E42] leading-relaxed">{smartResult.summary}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-bold text-[#14231A] mb-2">
                {baseLang === 'ta' ? 'கண்டறியப்பட்ட அறிகுறிகள்' : 'Observations'}
              </h3>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3B4E42]">
                {smartResult.observations.map((o, i) => <li key={i}>{o}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#14231A] mb-2">
                {baseLang === 'ta' ? 'பாதுகாப்பான தீர்வு வழிகாட்டுதல்' : 'Safe Treatment Approaches'}
              </h3>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3B4E42]">
                {smartResult.treatmentGuidance.map((o, i) => <li key={i}>{o}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#14231A] mb-2">
                {baseLang === 'ta' ? 'தடுப்பு நடவடிக்கைகள்' : 'Preventive Measures'}
              </h3>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3B4E42]">
                {smartResult.preventiveMeasures.map((o, i) => <li key={i}>{o}</li>)}
              </ul>
            </div>
            {smartResult.soilHealthNote && (
              <div>
                <h3 className="text-sm font-bold text-[#14231A] mb-2">
                  {baseLang === 'ta' ? 'மண் வள ஆலோசனை' : 'Soil Health Guidance'}
                </h3>
                <p className="text-sm text-[#3B4E42] leading-relaxed">{smartResult.soilHealthNote}</p>
              </div>
            )}
          </div>

          <div className="rounded-xl bg-[#FFFBEB] border border-[#FDE68A] p-4 flex items-start gap-3 text-[#92400E]">
            <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
            <div className="text-sm space-y-1">
              <p className="font-bold">{hub.safePesticideTitle}</p>
              <p>{smartResult.safePesticideAwareness}</p>
              <p className="font-medium pt-1">{smartResult.consultExpertWhen}</p>
            </div>
          </div>
        </div>
      )}

      {/* Always-accessible Safe Pesticide Awareness block */}
      <div className="bg-white rounded-2xl border border-[#DCE6DF] p-6">
        <h2 className="text-base font-bold text-[#14231A] mb-3">{hub.safePesticideTitle}</h2>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#4A5D51]">
          {hub.safePesticidePoints.map((pt, i) => <li key={i}>{pt}</li>)}
        </ul>
      </div>
    </div>
  );
}
