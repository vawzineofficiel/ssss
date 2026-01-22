import React, { createContext, useContext, ReactNode } from 'react';
import { useCurrencyConverter, currencySymbols } from '@/hooks/useCurrencyConverter';

interface CurrencyContextValue {
  rates: Record<string, number>;
  isLoading: boolean;
  error: string | null;
  lastUpdated: Date | null;
  displayCurrency: string;
  setDisplayCurrency: (currency: string) => void;
  convertPrice: (priceInAED: number, targetCurrency?: string) => number;
  formatPrice: (priceInAED: number, targetCurrency?: string) => string;
  getPriceDisplay: (priceInAED: number) => {
    original: string;
    converted: string | null;
    currency: string;
  };
  refreshRates: () => Promise<void>;
  availableCurrencies: string[];
  currencySymbols: Record<string, string>;
}

const CurrencyContext = createContext<CurrencyContextValue | undefined>(undefined);

export const CurrencyProvider = ({ children }: { children: ReactNode }) => {
  const currencyConverter = useCurrencyConverter();

  return (
    <CurrencyContext.Provider value={{ ...currencyConverter, currencySymbols }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = (): CurrencyContextValue => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};
