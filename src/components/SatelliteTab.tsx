import { useState } from 'react';
import { Compass, ExternalLink, Satellite } from 'lucide-react';
import { DISTRICTS } from '../data/districts';
import { getUiBaseLang } from '../data/hubTranslations';
import { Language } from '../types/app';

interface SatelliteTabProps {
  lang: Language;
}

export function SatelliteTab({ lang }: SatelliteTabProps) {
  const isTa = getUiBaseLang(lang) === 'ta';
  const [lat, setLat] = useState(DISTRICTS[0].latitude);
  const [lon, setLon] = useState(DISTRICTS[0].longitude);
  const [status, setStatus] = useState<string | null>(null);

  const useGps = () => {
    if (!navigator.geolocation) {
      setStatus('Geolocation unavailable.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLat(Number(pos.coords.latitude.toFixed(5)));
        setLon(Number(pos.coords.longitude.toFixed(5)));
        setStatus(isTa ? 'உங்கள் நிலத்தின் GPS இணைக்கப்பட்டது.' : 'GPS plot coordinates updated.');
      },
      () => setStatus(isTa ? 'GPS அனுமதி மறுக்கப்பட்டது.' : 'Location access denied.')
    );
  };

  const portals = [
    {
      name: 'Copernicus Browser (Sentinel-2 NDVI)',
      desc: isTa
        ? '10 மீட்டர் தெளிவுத்திறன் கொண்ட Sentinel-2 செயற்கைக்கோள் படங்கள் மூலம் பயிர் பசுமை (NDVI) மாற்றங்களைப் பார்க்கலாம்.'
        : 'View free Sentinel-2 multispectral imagery and NDVI vegetation health indices at 10m resolution.',
      url: `https://browser.dataspace.copernicus.eu/?zoom=14&lat=${lat}&lng=${lon}`,
    },
    {
      name: 'ISRO Bhuvan — Indian Geo-Platform',
      desc: isTa
        ? 'இந்திய விண்வெளி ஆராய்ச்சி நிறுவனத்தின் (ISRO) அதிகாரப்பூர்வ செயற்கைக்கோள் மற்றும் வேளாண் நிலத் தகவல்கள்.'
        : 'Official ISRO geoportal offering Indian satellite imagery, land use, and agricultural watershed layers.',
      url: 'https://bhuvan.nrsc.gov.in',
    },
    {
      name: 'NASA Worldview',
      desc: isTa
        ? 'மழை மேகம், வெப்பநிலை மற்றும் பெரிய அளவிலான பசுமை மாற்றங்களைத் தினமும் கண்காணிக்க உதவும் தளம்.'
        : 'Inspect daily near-real-time global satellite layers for cloud cover, surface temperature, and vegetation.',
      url: `https://worldview.earthdata.nasa.gov/?v=${(lon - 0.5).toFixed(3)},${(lat - 0.5).toFixed(3)},${(lon + 0.5).toFixed(3)},${(lat + 0.5).toFixed(3)}`,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-[#DCE6DF] p-5 sm:p-6 space-y-4">
        <div className="flex items-start gap-3">
          <Satellite className="w-6 h-6 text-[#15803D] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-xl font-bold text-[#14231A]">
              {isTa ? 'செயற்கைக்கோள் பயிர் கண்காணிப்பு' : 'Satellite-Based Crop Monitoring'}
            </h2>
            <p className="text-sm text-[#4A5D51] mt-1">
              {isTa
                ? 'உண்மையான செயற்கைக்கோள் NDVI படங்களைப் பார்க்க கீழே உள்ள அதிகாரப்பூர்வ தளங்களை உங்கள் நிலத்தின் GPS இடத்துடன் நேரடியாகத் திறக்கவும். (போலி வெப்ப வரைபடங்கள் இங்கு காட்டப்படுவதில்லை.)'
                : 'Open official satellite platforms pre-centered on your plot coordinates to inspect genuine NDVI imagery. No simulated satellite heatmaps are shown.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end pt-2">
          <div>
            <label className="block text-xs font-semibold text-[#4A5D51] mb-1">Latitude</label>
            <input
              type="number"
              step="0.0001"
              value={lat}
              onChange={(e) => setLat(Number(e.target.value))}
              className="w-full min-h-[44px] px-3 rounded-xl border border-[#CBD8CF] text-sm tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#4A5D51] mb-1">Longitude</label>
            <input
              type="number"
              step="0.0001"
              value={lon}
              onChange={(e) => setLon(Number(e.target.value))}
              className="w-full min-h-[44px] px-3 rounded-xl border border-[#CBD8CF] text-sm tabular-nums"
            />
          </div>
          <button
            type="button"
            onClick={useGps}
            className="min-h-[44px] px-4 rounded-xl bg-[#15803D] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Compass className="w-4 h-4" />
            <span>{isTa ? 'என் நில GPS எடு' : 'Use My Plot GPS'}</span>
          </button>
        </div>

        {status && <p className="text-xs sm:text-sm text-[#15803D] font-medium">{status}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {portals.map((p) => (
          <div
            key={p.name}
            className="bg-white rounded-2xl border border-[#DCE6DF] p-5 flex flex-col justify-between gap-4"
          >
            <div>
              <h3 className="text-base font-bold text-[#14231A] mb-2">{p.name}</h3>
              <p className="text-sm text-[#4A5D51] leading-relaxed">{p.desc}</p>
            </div>
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] text-[#14532D] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#DCFCE7]"
            >
              <span>{isTa ? 'தளத்தைத் திற' : 'Open Portal'}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
