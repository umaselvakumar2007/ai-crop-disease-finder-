export interface DistrictLocation {
  id: string;
  nameTa: string;
  nameEn: string;
  latitude: number;
  longitude: number;
}

export const DISTRICTS: DistrictLocation[] = [
  { id: 'coimbatore', nameTa: 'கோயம்புத்தூர்', nameEn: 'Coimbatore', latitude: 11.0168, longitude: 76.9558 },
  { id: 'erode', nameTa: 'ஈரோடு', nameEn: 'Erode', latitude: 11.341, longitude: 77.7172 },
  { id: 'salem', nameTa: 'சேலம்', nameEn: 'Salem', latitude: 11.6643, longitude: 78.146 },
  { id: 'dindigul', nameTa: 'திண்டுக்கல்', nameEn: 'Dindigul', latitude: 10.3673, longitude: 77.9803 },
  { id: 'madurai', nameTa: 'மதுரை', nameEn: 'Madurai', latitude: 9.9252, longitude: 78.1198 },
  { id: 'krishnagiri', nameTa: 'கிருஷ்ணகிரி', nameEn: 'Krishnagiri', latitude: 12.5186, longitude: 78.2137 },
  { id: 'nilgiris', nameTa: 'நீலகிரி (ஊட்டி)', nameEn: 'The Nilgiris (Ooty)', latitude: 11.4102, longitude: 76.695 },
  { id: 'thanjavur', nameTa: 'தஞ்சாவூர்', nameEn: 'Thanjavur', latitude: 10.787, longitude: 79.1378 },
  { id: 'trichy', nameTa: 'திருச்சிராப்பள்ளி', nameEn: 'Tiruchirappalli', latitude: 10.7905, longitude: 78.7047 },
  { id: 'tirunelveli', nameTa: 'திருநெல்வேலி', nameEn: 'Tirunelveli', latitude: 8.7139, longitude: 77.7567 },
];

export const LANGUAGE_OPTIONS = [
  { code: 'ta' as const, label: 'தமிழ்', speechCode: 'ta-IN', englishName: 'Tamil' },
  { code: 'en' as const, label: 'English', speechCode: 'en-IN', englishName: 'English' },
  { code: 'hi' as const, label: 'हिंदी', speechCode: 'hi-IN', englishName: 'Hindi' },
  { code: 'te' as const, label: 'తెలుగు', speechCode: 'te-IN', englishName: 'Telugu' },
  { code: 'kn' as const, label: 'ಕನ್ನಡ', speechCode: 'kn-IN', englishName: 'Kannada' },
];
