import { useMemo, useState } from 'react';
import { Droplets, Sprout } from 'lucide-react';
import { getUiBaseLang } from '../data/hubTranslations';
import { Language } from '../types/app';

interface PlannerTabProps {
  lang: Language;
}

const CROP_BASE_PER_ACRE: Record<
  string,
  {
    ta: string;
    en: string;
    compostTons: number;
    nKg: number;
    pKg: number;
    kKg: number;
    waterMmPerDay: { seedling: number; vegetative: number; flowering: number; fruiting: number };
  }
> = {
  Tomato: {
    ta: 'தக்காளி',
    en: 'Tomato',
    compostTons: 8,
    nKg: 60,
    pKg: 40,
    kKg: 50,
    waterMmPerDay: { seedling: 3.0, vegetative: 4.5, flowering: 5.5, fruiting: 6.0 },
  },
  Potato: {
    ta: 'உருளைக்கிழங்கு',
    en: 'Potato',
    compostTons: 8,
    nKg: 55,
    pKg: 45,
    kKg: 60,
    waterMmPerDay: { seedling: 2.8, vegetative: 4.2, flowering: 5.0, fruiting: 4.5 },
  },
  Pepper: {
    ta: 'குடைமிளகாய்',
    en: 'Bell Pepper / Chilli',
    compostTons: 6,
    nKg: 48,
    pKg: 35,
    kKg: 45,
    waterMmPerDay: { seedling: 2.5, vegetative: 4.0, flowering: 5.0, fruiting: 5.2 },
  },
};

export function PlannerTab({ lang }: PlannerTabProps) {
  const isTa = getUiBaseLang(lang) === 'ta';
  const [crop, setCrop] = useState('Tomato');
  const [areaValue, setAreaValue] = useState(1);
  const [areaUnit, setAreaUnit] = useState<'acre' | 'hectare' | 'cent'>('acre');
  const [soilType, setSoilType] = useState<'red' | 'black' | 'sandy' | 'loam'>('loam');
  const [stage, setStage] = useState<'seedling' | 'vegetative' | 'flowering' | 'fruiting'>('vegetative');
  const [method, setMethod] = useState<'drip' | 'furrow'>('drip');

  const calc = useMemo(() => {
    const safeArea = Math.max(0.01, Math.min(500, Number(areaValue) || 1));
    const acres =
      areaUnit === 'hectare' ? safeArea * 2.47105 : areaUnit === 'cent' ? safeArea / 100 : safeArea;

    const spec = CROP_BASE_PER_ACRE[crop] || CROP_BASE_PER_ACRE.Tomato;
    const soilWaterFactor = soilType === 'sandy' ? 1.2 : soilType === 'black' ? 0.85 : 1.0;
    const methodEfficiency = method === 'drip' ? 0.78 : 1.25;
    const baseMm = spec.waterMmPerDay[stage];

    // 1 mm over 1 acre (4046.86 m²) = 4,047 liters
    const litersPerDay = Math.round(baseMm * soilWaterFactor * methodEfficiency * 4047 * acres);
    const intervalDays =
      method === 'drip' ? 1 : soilType === 'sandy' ? 3 : soilType === 'black' ? 7 : 5;

    return {
      acres: acres.toFixed(2),
      compostTons: (spec.compostTons * acres).toFixed(1),
      nKg: Math.round(spec.nKg * acres),
      pKg: Math.round(spec.pKg * acres),
      kKg: Math.round(spec.kKg * acres),
      litersPerDay,
      litersPerTurn: litersPerDay * intervalDays,
      intervalDays,
    };
  }, [crop, areaValue, areaUnit, soilType, stage, method]);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-[#DCE6DF] p-5 sm:p-6 space-y-5">
        <div>
          <h2 className="text-xl font-bold text-[#14231A]">
            {isTa ? 'நில அளவுக்கேற்ற உரம் & நீர் பாசனக் கணக்கு' : 'Fertilizer & Irrigation Planner'}
          </h2>
          <p className="text-sm text-[#4A5D51] mt-1">
            {isTa
              ? 'பொதுவான திட்டமிடல் மதிப்பீடு மட்டுமே — துல்லிய அளவுக்கு மண் பரிசோதனை (Soil Health Card) செய்யவும்.'
              : 'General planning estimate only — confirm exact nutrient doses with a local soil health test.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#4A5D51] mb-1.5">
              {isTa ? 'பயிர்' : 'Crop'}
            </label>
            <select
              value={crop}
              onChange={(e) => setCrop(e.target.value)}
              className="w-full min-h-[44px] px-3 rounded-xl border border-[#CBD8CF] bg-white text-sm"
            >
              {Object.entries(CROP_BASE_PER_ACRE).map(([k, v]) => (
                <option key={k} value={k}>
                  {isTa ? v.ta : v.en}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-semibold text-[#4A5D51] mb-1.5">
                {isTa ? 'நில அளவு' : 'Field Size'}
              </label>
              <input
                type="number"
                min={0.1}
                step={0.1}
                value={areaValue}
                onChange={(e) => setAreaValue(Number(e.target.value))}
                className="w-full min-h-[44px] px-3 rounded-xl border border-[#CBD8CF] text-sm tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4A5D51] mb-1.5">
                {isTa ? 'அலகு' : 'Unit'}
              </label>
              <select
                value={areaUnit}
                onChange={(e) => setAreaUnit(e.target.value as 'acre' | 'hectare' | 'cent')}
                className="w-full min-h-[44px] px-3 rounded-xl border border-[#CBD8CF] bg-white text-sm"
              >
                <option value="acre">{isTa ? 'ஏக்கர்' : 'Acres'}</option>
                <option value="hectare">{isTa ? 'ஹெக்டேர்' : 'Hectares'}</option>
                <option value="cent">{isTa ? 'சென்ட்' : 'Cents'}</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4A5D51] mb-1.5">
              {isTa ? 'மண் வகை' : 'Soil Type'}
            </label>
            <select
              value={soilType}
              onChange={(e) => setSoilType(e.target.value as 'red' | 'black' | 'sandy' | 'loam')}
              className="w-full min-h-[44px] px-3 rounded-xl border border-[#CBD8CF] bg-white text-sm"
            >
              <option value="loam">{isTa ? 'வண்டல் / செம்மண் கலவை' : 'Loam Soil'}</option>
              <option value="red">{isTa ? 'செம்மண்' : 'Red Soil'}</option>
              <option value="black">{isTa ? 'கரிசல் மண்' : 'Black Cotton Soil'}</option>
              <option value="sandy">{isTa ? 'மணல் பாங்கான மண்' : 'Sandy Soil'}</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4A5D51] mb-1.5">
              {isTa ? 'வளர்ச்சி நிலை' : 'Growth Stage'}
            </label>
            <select
              value={stage}
              onChange={(e) =>
                setStage(e.target.value as 'seedling' | 'vegetative' | 'flowering' | 'fruiting')
              }
              className="w-full min-h-[44px] px-3 rounded-xl border border-[#CBD8CF] bg-white text-sm"
            >
              <option value="seedling">{isTa ? 'நாற்று / இளம் நிலை' : 'Seedling'}</option>
              <option value="vegetative">{isTa ? 'வளர்ச்சி நிலை' : 'Vegetative'}</option>
              <option value="flowering">{isTa ? 'பூக்கும் நிலை' : 'Flowering'}</option>
              <option value="fruiting">{isTa ? 'காய்க்கும் நிலை' : 'Fruiting'}</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4A5D51] mb-1.5">
              {isTa ? 'பாசன முறை' : 'Irrigation Method'}
            </label>
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value as 'drip' | 'furrow')}
              className="w-full min-h-[44px] px-3 rounded-xl border border-[#CBD8CF] bg-white text-sm"
            >
              <option value="drip">{isTa ? 'சொட்டு நீர் பாசனம்' : 'Drip Irrigation'}</option>
              <option value="furrow">{isTa ? 'சால் / வாய்க்கால் பாசனம்' : 'Furrow / Surface'}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Split */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-[#DCE6DF] p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#15803D]">
            <Sprout className="w-5 h-5" />
            <h3 className="text-lg font-bold text-[#14231A]">
              {isTa ? `உரக் கணக்கு (${calc.acres} ஏக்கர்)` : `Nutrient Estimate (${calc.acres} acres)`}
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-1">
            <div>
              <p className="text-xs text-[#5A6D61]">{isTa ? 'மக்கிய தொழு உரம்' : 'Organic Compost / FYM'}</p>
              <p className="text-2xl font-bold text-[#14231A] tabular-nums">{calc.compostTons} t</p>
            </div>
            <div>
              <p className="text-xs text-[#5A6D61]">{isTa ? 'தழைச்சத்து (N)' : 'Nitrogen (N)'}</p>
              <p className="text-2xl font-bold text-[#14231A] tabular-nums">{calc.nKg} kg</p>
            </div>
            <div>
              <p className="text-xs text-[#5A6D61]">{isTa ? 'மணிச்சத்து (P)' : 'Phosphorus (P)'}</p>
              <p className="text-2xl font-bold text-[#14231A] tabular-nums">{calc.pKg} kg</p>
            </div>
            <div>
              <p className="text-xs text-[#5A6D61]">{isTa ? 'சாம்பல் சத்து (K)' : 'Potassium (K)'}</p>
              <p className="text-2xl font-bold text-[#14231A] tabular-nums">{calc.kKg} kg</p>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-[#4A5D51] leading-relaxed">
            {isTa
              ? 'தழைச்சத்தை ஒரே முறையில் இடாமல் 2–3 பிரிவுகளாக (அடி உரம் + பூக்கும்/காய்க்கும் நிலை) பிரித்து இடுவது சிறந்தது.'
              : 'Apply total nitrogen in 2–3 split doses (basal, vegetative, and flowering/fruiting) rather than all at once.'}
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#DCE6DF] p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#15803D]">
            <Droplets className="w-5 h-5" />
            <h3 className="text-lg font-bold text-[#14231A]">
              {isTa ? 'நீர் பாசன வழிகாட்டுதல்' : 'Irrigation Guidance'}
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-1">
            <div>
              <p className="text-xs text-[#5A6D61]">{isTa ? 'நாளொன்றுக்குத் தேவை' : 'Est. Daily Water'}</p>
              <p className="text-2xl font-bold text-[#14231A] tabular-nums">
                {calc.litersPerDay.toLocaleString()} L
              </p>
            </div>
            <div>
              <p className="text-xs text-[#5A6D61]">{isTa ? 'இடைவெளி' : 'Watering Interval'}</p>
              <p className="text-2xl font-bold text-[#14231A] tabular-nums">
                {calc.intervalDays === 1
                  ? isTa ? 'தினமும்' : 'Daily'
                  : isTa ? `${calc.intervalDays} நாட்களுக்கு ஒருமுறை` : `Every ${calc.intervalDays} days`}
              </p>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-[#4A5D51] leading-relaxed">
            {isTa
              ? `ஒரு பாசனத்திற்கு சுமார் ${calc.litersPerTurn.toLocaleString()} லிட்டர். காலை நேரத்தில் வேர் பகுதியில் மட்டும் பாய்ச்சவும்; மழை முன்னறிவிப்பு இருந்தால் பாசனத்தை ஒத்திவைக்கவும்.`
              : `Approx. ${calc.litersPerTurn.toLocaleString()} L per watering turn. Irrigate at the root zone during morning hours and pause when rain is forecast.`}
          </p>
        </div>
      </div>
    </div>
  );
}
