import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, Loader2, MapPin, RefreshCw, Search } from 'lucide-react';
import { DISTRICTS } from '../data/districts';
import { getHubCopy, getUiBaseLang } from '../data/hubTranslations';
import { Language, MarketPriceResponse } from '../types/app';

interface MarketPageProps {
  lang: Language;
}

const MARKET_CROPS = [
  { value: 'Tomato', ta: 'தக்காளி', en: 'Tomato' },
  { value: 'Potato', ta: 'உருளைக்கிழங்கு', en: 'Potato' },
  { value: 'Capsicum / Bell Pepper', ta: 'குடைமிளகாய்', en: 'Bell Pepper / Capsicum' },
  { value: 'Green Chilli', ta: 'பச்சை மிளகாய்', en: 'Green Chilli' },
  { value: 'Onion', ta: 'வெங்காயம்', en: 'Onion' },
];

const OFFICIAL_PORTALS = [
  { name: 'Agmarknet (Govt. of India)', url: 'https://agmarknet.gov.in' },
  { name: 'e-NAM National Market', url: 'https://enam.gov.in' },
];

export function MarketPage({ lang }: MarketPageProps) {
  const baseLang = getUiBaseLang(lang);
  const isTa = baseLang === 'ta';
  const hub = getHubCopy(lang);

  const [district, setDistrict] = useState(DISTRICTS[0].nameEn);
  const [filterQuery, setFilterQuery] = useState('');
  const [listLoading, setListLoading] = useState(false);
  const [listError, setListError] = useState<string | null>(null);
  const [priceList, setPriceList] = useState<MarketPriceResponse | null>(null);

  // Single-crop quick lookup
  const [crop, setCrop] = useState(MARKET_CROPS[0].value);
  const [singleLoading, setSingleLoading] = useState(false);
  const [singleError, setSingleError] = useState<string | null>(null);
  const [singleData, setSingleData] = useState<MarketPriceResponse | null>(null);

  const reqIdRef = useRef(0);

  const selectedDistrictLabel = useMemo(() => {
    const found = DISTRICTS.find((d) => d.nameEn === district);
    if (!found) return district;
    return isTa ? found.nameTa : found.nameEn;
  }, [district, isTa]);

  const loadPriceList = useCallback(
    async (targetDistrict: string, force = false) => {
      const myReqId = ++reqIdRef.current;
      setListLoading(true);
      setListError(null);
      try {
        const res = await fetch('/api/market-price-list', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ district: targetDistrict, lang, force }),
        });
        const json = await res.json().catch(() => null);
        if (myReqId !== reqIdRef.current) return;
        if (!res.ok || !json) {
          setListError(
            json?.error ||
              (isTa
                ? 'சந்தை விலை பட்டியலைப் பெற முடியவில்லை.'
                : 'Could not load market price list right now.')
          );
          return;
        }
        setPriceList(json as MarketPriceResponse);
      } catch {
        if (myReqId !== reqIdRef.current) return;
        setListError(
          isTa
            ? 'இணைய இணைப்புச் சிக்கல். மீண்டும் முயற்சிக்கவும்.'
            : 'Network error while checking market prices.'
        );
      } finally {
        if (myReqId === reqIdRef.current) {
          setListLoading(false);
        }
      }
    },
    [lang, isTa]
  );

  useEffect(() => {
    loadPriceList(district, false);
  }, [district, loadPriceList]);

  const filteredItems = useMemo(() => {
    const items = priceList?.items || [];
    const q = filterQuery.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.crop.toLowerCase().includes(q) ||
        item.cropTa.toLowerCase().includes(q) ||
        item.market.toLowerCase().includes(q)
    );
  }, [priceList, filterQuery]);

  const fetchSinglePrice = async () => {
    setSingleLoading(true);
    setSingleError(null);
    try {
      const res = await fetch('/api/market-prices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ crop, district, lang }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json) {
        setSingleError(json?.error || 'Could not retrieve market prices.');
        return;
      }
      setSingleData(json as MarketPriceResponse);
    } catch {
      setSingleError('Network error while checking market rates.');
    } finally {
      setSingleLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#14231A] mb-1">{hub.market.title}</h2>
          <p className="text-sm sm:text-base text-[#4A5D51]">{hub.market.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <MapPin className="w-4 h-4 text-[#15803D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              aria-label={hub.market.districtLabel}
              className="min-h-[44px] pl-9 pr-4 rounded-xl border border-[#CBD8CF] bg-white text-sm font-medium text-[#14231A]"
            >
              {DISTRICTS.map((d) => (
                <option key={d.id} value={d.nameEn}>
                  {isTa ? d.nameTa : d.nameEn}
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            onClick={() => loadPriceList(district, true)}
            disabled={listLoading}
            className="min-h-[44px] px-4 rounded-xl bg-[#15803D] text-white text-sm font-semibold hover:bg-[#166534] disabled:opacity-60 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <RefreshCw className={`w-4 h-4 ${listLoading ? 'animate-spin' : ''}`} />
            <span>{isTa ? 'புதுப்பி' : 'Refresh List'}</span>
          </button>
        </div>
      </div>

      {/* Main Google-Grounded Market Price List Card */}
      <div className="bg-white rounded-2xl border border-[#DCE6DF] overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-[#E6EEE8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-[#14231A]">
              {isTa
                ? `சந்தை விலை பட்டியல் — ${selectedDistrictLabel}`
                : `Market Price List — ${selectedDistrictLabel}`}
            </h3>
            {priceList && (
              <p className="text-xs text-[#5A6D61] tabular-nums mt-0.5">
                {isTa ? 'Google Search ஆதாரத் தேதி:' : 'Retrieved via Google Search:'}{' '}
                {new Date(priceList.fetchedAt).toLocaleString(isTa ? 'ta-IN' : 'en-IN')}
              </p>
            )}
          </div>
          <div className="relative w-full sm:w-60">
            <Search className="w-4 h-4 text-[#5A6D61] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder={isTa ? 'பயிர் பெயரைத் தேடு...' : 'Filter crop or market...'}
              className="w-full min-h-[40px] pl-9 pr-3 rounded-xl border border-[#CBD8CF] text-sm"
            />
          </div>
        </div>

        {listError && (
          <div className="m-4 rounded-xl bg-[#FEF2F2] border border-[#FECACA] p-3.5 text-sm text-[#991B1B]">
            {listError}
          </div>
        )}

        {listLoading ? (
          <div className="p-12 text-center space-y-3">
            <Loader2 className="w-7 h-7 animate-spin text-[#15803D] mx-auto" />
            <p className="text-sm text-[#4A5D51]">{hub.market.loading}</p>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="p-10 text-center text-sm text-[#4A5D51]">
            {isTa
              ? 'காண்பிக்க விலை பட்டியல் இல்லை. புதுப்பி பொத்தானை அழுத்தவும்.'
              : 'No matching crop prices available. Try refreshing the list.'}
          </div>
        ) : (
          <>
            {/* Desktop Clean Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F7F9F7] border-b border-[#E6EEE8] text-xs font-semibold text-[#4A5D51]">
                    <th className="py-3 px-5">{isTa ? 'பயிர்' : 'Crop'}</th>
                    <th className="py-3 px-4">{isTa ? 'சந்தை / மண்டி' : 'Market / Mandi'}</th>
                    <th className="py-3 px-4 text-right">{isTa ? 'கிலோ விலை' : 'Per kg'}</th>
                    <th className="py-3 px-4 text-right">{isTa ? 'குவிண்டால் விலை' : 'Per Quintal'}</th>
                    <th className="py-3 px-5">{isTa ? 'பதிவு தேதி' : 'Reported'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EEF3EF] text-sm">
                  {filteredItems.map((item) => (
                    <tr key={`${item.crop}-${item.market}`} className="hover:bg-[#F9FBF9]">
                      <td className="py-3.5 px-5">
                        <p className="font-bold text-[#14231A]">
                          {isTa ? item.cropTa || item.crop : item.crop}
                        </p>
                        {isTa && item.crop && (
                          <p className="text-xs text-[#5A6D61]">{item.crop}</p>
                        )}
                        {item.note && (
                          <p className="text-xs text-[#6B7D72] mt-0.5">{item.note}</p>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-[#3B4E42]">{item.market}</td>
                      <td className="py-3.5 px-4 text-right font-bold text-[#14532D] tabular-nums whitespace-nowrap">
                        {item.pricePerKg}
                      </td>
                      <td className="py-3.5 px-4 text-right text-[#3B4E42] tabular-nums whitespace-nowrap">
                        {item.pricePerQuintal}
                      </td>
                      <td className="py-3.5 px-5 text-xs text-[#5A6D61] tabular-nums">
                        {item.reportedDate}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked Rows */}
            <div className="md:hidden divide-y divide-[#EEF3EF]">
              {filteredItems.map((item) => (
                <div key={`${item.crop}-${item.market}`} className="p-4 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-base font-bold text-[#14231A]">
                      {isTa ? item.cropTa || item.crop : item.crop}
                    </p>
                    <p className="text-xs text-[#5A6D61] mt-0.5">
                      {item.market} · {item.reportedDate}
                    </p>
                    {item.note && (
                      <p className="text-xs text-[#6B7D72] mt-0.5">{item.note}</p>
                    )}
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-base font-bold text-[#14532D] tabular-nums">
                      {item.pricePerKg}
                    </p>
                    <p className="text-[11px] text-[#5A6D61] tabular-nums">
                      {item.pricePerQuintal}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Grounded Summary + Clickable Google Sources + Always-Available Official Portals */}
        <div className="p-5 bg-[#F9FBF9] border-t border-[#E6EEE8] space-y-3">
          {priceList?.summary && (
            <p className="text-sm text-[#3B4E42] leading-relaxed">{priceList.summary}</p>
          )}

          {priceList && priceList.sources.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-[#14231A]">
                {isTa ? 'Google Search ஆதார இணைப்புகள்' : 'Google Search Reference Sources'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {priceList.sources.map((src) => (
                  <a
                    key={src.url}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#15803D] hover:underline inline-flex items-center gap-1.5 truncate"
                  >
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{src.title || src.url}</span>
                  </a>
                ))}
              </div>
            </div>
          )}

          <div
            className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#5A6D61] ${
              priceList ? 'pt-2 border-t border-[#E6EEE8]' : ''
            }`}
          >
            <span>{isTa ? 'அதிகாரப்பூர்வ அரசு மண்டி தளங்கள்:' : 'Official mandi portals:'}</span>
            {OFFICIAL_PORTALS.map((p) => (
              <a
                key={p.url}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#14532D] font-medium hover:underline inline-flex items-center gap-1"
              >
                <span>{p.name}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed Single-Crop Lookup */}
      <div className="bg-white rounded-2xl border border-[#DCE6DF] p-5 sm:p-6 space-y-4">
        <h3 className="text-base font-bold text-[#14231A]">
          {isTa ? 'ஒரு பயிரின் விரிவான சந்தை விலை ஆய்வு' : 'Detailed Single-Crop Price Check'}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
          <div>
            <label className="block text-xs font-semibold text-[#4A5D51] mb-1.5">
              {hub.market.cropLabel}
            </label>
            <select
              value={crop}
              onChange={(e) => setCrop(e.target.value)}
              className="w-full min-h-[44px] px-3 rounded-xl border border-[#CBD8CF] bg-white text-sm text-[#14231A]"
            >
              {MARKET_CROPS.map((c) => (
                <option key={c.value} value={c.value}>
                  {isTa ? c.ta : c.en}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <button
              type="button"
              onClick={fetchSinglePrice}
              disabled={singleLoading}
              className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] text-[#14532D] font-semibold text-sm hover:bg-[#DCFCE7] disabled:opacity-60 inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              {singleLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
              <span>{singleLoading ? hub.market.loading : hub.market.fetchBtn}</span>
            </button>
          </div>
        </div>

        {singleError && <p className="text-sm text-[#991B1B]">{singleError}</p>}

        {singleData && (
          <div className="pt-3 border-t border-[#E6EEE8] space-y-3">
            <p className="text-sm text-[#14231A] leading-relaxed whitespace-pre-wrap">
              {singleData.summary}
            </p>
            {singleData.sources.length > 0 && (
              <div className="flex flex-col gap-1">
                {singleData.sources.map((src) => (
                  <a
                    key={src.url}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#15803D] hover:underline inline-flex items-center gap-1.5 truncate"
                  >
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{src.title || src.url}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        )}

        <p className="text-xs text-[#5A6D61]">{hub.market.disclaimer}</p>
      </div>
    </div>
  );
}
