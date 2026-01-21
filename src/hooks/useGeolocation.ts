import { useState, useEffect, useCallback } from 'react';

export interface LocationData {
  country: string;
  countryCode: string;
  flag: string;
  currency: string;
  isLoading: boolean;
  error: string | null;
}

// Cache duration: 30 minutes
const CACHE_DURATION = 30 * 60 * 1000;

// Country flags using country codes
const getCountryFlag = (countryCode: string): string => {
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map(char => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
};

// Currency mapping
const currencyMap: Record<string, string> = {
  US: 'USD',
  AE: 'AED',
  SA: 'SAR',
  KW: 'KWD',
  QA: 'QAR',
  BH: 'BHD',
  OM: 'OMR',
  GB: 'GBP',
  FR: 'EUR',
  DE: 'EUR',
  IT: 'EUR',
  ES: 'EUR',
  JP: 'JPY',
  CN: 'CNY',
  IN: 'INR',
  EG: 'EGP',
  LB: 'LBP',
  JO: 'JOD',
  MA: 'MAD',
  TN: 'TND',
  TR: 'TRY',
  PK: 'PKR',
  AU: 'AUD',
  CA: 'CAD',
  NZ: 'NZD',
  SG: 'SGD',
  MY: 'MYR',
  ID: 'IDR',
};

export const countries = [
  { code: 'AE', name: 'United Arab Emirates', nameAr: 'الإمارات العربية المتحدة' },
  { code: 'SA', name: 'Saudi Arabia', nameAr: 'المملكة العربية السعودية' },
  { code: 'KW', name: 'Kuwait', nameAr: 'الكويت' },
  { code: 'QA', name: 'Qatar', nameAr: 'قطر' },
  { code: 'BH', name: 'Bahrain', nameAr: 'البحرين' },
  { code: 'OM', name: 'Oman', nameAr: 'عُمان' },
  { code: 'US', name: 'United States', nameAr: 'الولايات المتحدة' },
  { code: 'GB', name: 'United Kingdom', nameAr: 'المملكة المتحدة' },
  { code: 'FR', name: 'France', nameAr: 'فرنسا' },
  { code: 'DE', name: 'Germany', nameAr: 'ألمانيا' },
  { code: 'IT', name: 'Italy', nameAr: 'إيطاليا' },
  { code: 'ES', name: 'Spain', nameAr: 'إسبانيا' },
  { code: 'JP', name: 'Japan', nameAr: 'اليابان' },
  { code: 'AU', name: 'Australia', nameAr: 'أستراليا' },
  { code: 'CA', name: 'Canada', nameAr: 'كندا' },
  { code: 'EG', name: 'Egypt', nameAr: 'مصر' },
  { code: 'LB', name: 'Lebanon', nameAr: 'لبنان' },
  { code: 'JO', name: 'Jordan', nameAr: 'الأردن' },
  { code: 'MA', name: 'Morocco', nameAr: 'المغرب' },
  { code: 'TR', name: 'Turkey', nameAr: 'تركيا' },
  { code: 'IN', name: 'India', nameAr: 'الهند' },
  { code: 'PK', name: 'Pakistan', nameAr: 'باكستان' },
  { code: 'SG', name: 'Singapore', nameAr: 'سنغافورة' },
  { code: 'MY', name: 'Malaysia', nameAr: 'ماليزيا' },
];

interface CachedLocation {
  data: LocationData;
  timestamp: number;
}

// Get cached location if still valid
const getCachedLocation = (): LocationData | null => {
  try {
    const cached = localStorage.getItem('suqa-country-v2');
    if (!cached) {
      console.log('📍 No cached location found');
      return null;
    }
    
    const { data, timestamp }: CachedLocation = JSON.parse(cached);
    const isExpired = Date.now() - timestamp > CACHE_DURATION;
    
    if (isExpired) {
      console.log('⏰ Cache expired, will re-detect location');
      localStorage.removeItem('suqa-country-v2');
      return null;
    }
    
    console.log('✅ Using cached location:', data.country, data.flag);
    return data;
  } catch {
    console.log('⚠️ Failed to parse cached location');
    localStorage.removeItem('suqa-country-v2');
    return null;
  }
};

// Save location to cache with timestamp
const setCachedLocation = (location: LocationData): void => {
  const cacheData: CachedLocation = {
    data: location,
    timestamp: Date.now()
  };
  localStorage.setItem('suqa-country-v2', JSON.stringify(cacheData));
  console.log('💾 Location cached:', location.country, location.flag);
};

// Multiple geolocation APIs for fallback
const geolocationApis = [
  {
    name: 'ipapi.co',
    url: 'https://ipapi.co/json/',
    parse: (data: any) => ({ 
      code: data.country_code, 
      name: data.country_name 
    })
  },
  {
    name: 'ip-api.com',
    url: 'https://ip-api.com/json/?fields=countryCode,country',
    parse: (data: any) => ({ 
      code: data.countryCode, 
      name: data.country 
    })
  },
  {
    name: 'ipwho.is',
    url: 'https://ipwho.is/',
    parse: (data: any) => ({ 
      code: data.country_code, 
      name: data.country 
    })
  }
];

// Detect location using multiple APIs with fallback
const detectLocationFromIP = async (): Promise<{ code: string; name: string } | null> => {
  console.log('🔍 Starting IP-based location detection...');
  
  for (const api of geolocationApis) {
    try {
      console.log(`🌐 Trying ${api.name}...`);
      
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);
      
      const response = await fetch(api.url, { 
        signal: controller.signal,
        headers: { 'Accept': 'application/json' }
      });
      clearTimeout(timeoutId);
      
      if (!response.ok) {
        console.warn(`❌ ${api.name} returned ${response.status}`);
        continue;
      }
      
      const data = await response.json();
      const result = api.parse(data);
      
      if (result.code && result.name) {
        console.log(`✅ ${api.name} success:`, result.name, `(${result.code})`);
        return result;
      }
      
      console.warn(`⚠️ ${api.name} returned incomplete data`);
    } catch (error) {
      console.warn(`❌ ${api.name} failed:`, error instanceof Error ? error.message : 'Unknown error');
    }
  }
  
  console.error('🚫 All geolocation APIs failed');
  return null;
};

export const useGeolocation = () => {
  const [location, setLocation] = useState<LocationData>({
    country: 'United States',
    countryCode: 'US',
    flag: '🇺🇸',
    currency: 'USD',
    isLoading: true,
    error: null,
  });

  const detectAndSetLocation = useCallback(async () => {
    console.log('🏳️ Geolocation Hook - Detection Started');
    
    // Check cache first
    const cached = getCachedLocation();
    if (cached) {
      setLocation({ ...cached, isLoading: false, error: null });
      return;
    }
    
    // Detect from IP
    const detected = await detectLocationFromIP();
    
    if (detected) {
      const newLocation: LocationData = {
        country: detected.name,
        countryCode: detected.code,
        flag: getCountryFlag(detected.code),
        currency: currencyMap[detected.code] || 'USD',
        isLoading: false,
        error: null,
      };
      
      console.log('🎯 Final location:', newLocation.country, newLocation.flag);
      setLocation(newLocation);
      setCachedLocation(newLocation);
    } else {
      // Fallback to US
      console.log('⚠️ Using fallback location: United States');
      setLocation(prev => ({
        ...prev,
        isLoading: false,
        error: 'Could not detect location',
      }));
    }
  }, []);

  useEffect(() => {
    detectAndSetLocation();
  }, [detectAndSetLocation]);

  const setCountry = useCallback((countryCode: string) => {
    const countryInfo = countries.find(c => c.code === countryCode);
    if (!countryInfo) return;

    const newLocation: LocationData = {
      country: countryInfo.name,
      countryCode: countryInfo.code,
      flag: getCountryFlag(countryInfo.code),
      currency: currencyMap[countryInfo.code] || 'USD',
      isLoading: false,
      error: null,
    };
    
    console.log('🔄 Country manually set:', newLocation.country, newLocation.flag);
    setLocation(newLocation);
    setCachedLocation(newLocation);
  }, []);

  // Force re-detect location (clears cache)
  const refreshLocation = useCallback(async () => {
    console.log('🔄 Force refreshing location...');
    localStorage.removeItem('suqa-country-v2');
    setLocation(prev => ({ ...prev, isLoading: true }));
    await detectAndSetLocation();
  }, [detectAndSetLocation]);

  return { 
    ...location, 
    setCountry, 
    refreshLocation,
    countries 
  };
};
