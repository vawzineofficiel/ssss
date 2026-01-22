import { useState, useEffect, useCallback } from 'react';
import { useGeolocation } from './useGeolocation';
import { supabase } from '@/integrations/supabase/client';

interface ExchangeRates {
  [currency: string]: number;
}

interface CurrencyState {
  rates: ExchangeRates;
  isLoading: boolean;
  error: string | null;
  lastUpdated: Date | null;
}

// Cache duration: 1 hour
const CACHE_KEY = 'suqa-currency-rates';
const CACHE_DURATION = 60 * 60 * 1000;

interface CachedRates {
  rates: ExchangeRates;
  timestamp: number;
}

const getCachedRates = (): ExchangeRates | null => {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (!cached) return null;
    
    const { rates, timestamp }: CachedRates = JSON.parse(cached);
    if (Date.now() - timestamp > CACHE_DURATION) {
      localStorage.removeItem(CACHE_KEY);
      return null;
    }
    
    return rates;
  } catch {
    return null;
  }
};

const setCachedRates = (rates: ExchangeRates): void => {
  const cacheData: CachedRates = { rates, timestamp: Date.now() };
  localStorage.setItem(CACHE_KEY, JSON.stringify(cacheData));
};

// Currency symbols
export const currencySymbols: Record<string, string> = {
  AED: 'د.إ',
  USD: '$',
  SAR: 'ر.س',
  KWD: 'د.ك',
  QAR: 'ر.ق',
  BHD: 'د.ب',
  OMR: 'ر.ع',
  GBP: '£',
  EUR: '€',
  JPY: '¥',
  CNY: '¥',
  INR: '₹',
  EGP: 'ج.م',
  JOD: 'د.أ',
  TRY: '₺',
  PKR: 'Rs',
  AUD: 'A$',
  CAD: 'C$',
  SGD: 'S$',
  MYR: 'RM',
};

export const useCurrencyConverter = () => {
  const { currency: userCurrency, countryCode } = useGeolocation();
  const [state, setState] = useState<CurrencyState>({
    rates: { AED: 1 },
    isLoading: true,
    error: null,
    lastUpdated: null,
  });
  const [displayCurrency, setDisplayCurrency] = useState<string>('AED');

  // Fetch exchange rates
  const fetchRates = useCallback(async () => {
    // Check cache first
    const cached = getCachedRates();
    if (cached) {
      setState({
        rates: cached,
        isLoading: false,
        error: null,
        lastUpdated: new Date(),
      });
      return;
    }

    setState(prev => ({ ...prev, isLoading: true }));

    try {
      const { data, error } = await supabase.functions.invoke('currency-rates');
      
      if (error) {
        console.error('Currency rates fetch error:', error);
        setState(prev => ({
          ...prev,
          isLoading: false,
          error: 'Failed to fetch rates',
        }));
        return;
      }

      if (data?.rates) {
        setCachedRates(data.rates);
        setState({
          rates: data.rates,
          isLoading: false,
          error: null,
          lastUpdated: new Date(),
        });
      }
    } catch (error) {
      console.error('Currency converter error:', error);
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      }));
    }
  }, []);

  // Update display currency when user's location changes
  useEffect(() => {
    if (userCurrency && userCurrency !== 'USD') {
      setDisplayCurrency(userCurrency);
    }
  }, [userCurrency]);

  // Fetch rates on mount
  useEffect(() => {
    fetchRates();
  }, [fetchRates]);

  // Convert price from AED to target currency
  const convertPrice = useCallback((priceInAED: number, targetCurrency?: string): number => {
    const currency = targetCurrency || displayCurrency;
    const rate = state.rates[currency];
    
    if (!rate || currency === 'AED') {
      return priceInAED;
    }
    
    return priceInAED * rate;
  }, [state.rates, displayCurrency]);

  // Get decimal places based on currency rules
  const getCurrencyDecimals = useCallback((currency: string): number => {
    // Currencies with 3 decimal places
    if (['KWD', 'BHD', 'OMR'].includes(currency)) return 3;
    // Currencies with no decimal places
    if (['JPY', 'KRW', 'VND'].includes(currency)) return 0;
    // All others use 2 decimal places
    return 2;
  }, []);

  // Format price with currency symbol
  const formatPrice = useCallback((priceInAED: number, targetCurrency?: string): string => {
    const currency = targetCurrency || displayCurrency;
    const convertedPrice = convertPrice(priceInAED, currency);
    const symbol = currencySymbols[currency] || currency;
    const decimals = getCurrencyDecimals(currency);
    
    // Format based on currency rules
    const formattedAmount = convertedPrice.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });

    // For Arabic currencies, put symbol after
    if (['AED', 'SAR', 'KWD', 'QAR', 'BHD', 'OMR', 'EGP', 'JOD'].includes(currency)) {
      return `${formattedAmount} ${symbol}`;
    }
    
    return `${symbol}${formattedAmount}`;
  }, [convertPrice, displayCurrency, getCurrencyDecimals]);

  // Get both original and converted price
  const getPriceDisplay = useCallback((priceInAED: number): {
    original: string;
    converted: string | null;
    currency: string;
  } => {
    const original = `${priceInAED.toLocaleString()} AED`;
    
    if (displayCurrency === 'AED' || !state.rates[displayCurrency]) {
      return { original, converted: null, currency: 'AED' };
    }
    
    return {
      original,
      converted: formatPrice(priceInAED),
      currency: displayCurrency,
    };
  }, [displayCurrency, state.rates, formatPrice]);

  return {
    ...state,
    displayCurrency,
    setDisplayCurrency,
    convertPrice,
    formatPrice,
    getPriceDisplay,
    refreshRates: fetchRates,
    availableCurrencies: Object.keys(state.rates),
  };
};
