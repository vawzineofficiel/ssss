import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check, RefreshCw } from 'lucide-react';
import { useCurrency } from '@/contexts/CurrencyContext';
import { useLanguage } from '@/contexts/LanguageContext';

const CurrencySelector = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { 
    displayCurrency, 
    setDisplayCurrency, 
    availableCurrencies, 
    currencySymbols,
    isLoading,
    refreshRates 
  } = useCurrency();
  const { language } = useLanguage();

  // Currency names
  const currencyNames: Record<string, { en: string; ar: string }> = {
    AED: { en: 'UAE Dirham', ar: 'درهم إماراتي' },
    USD: { en: 'US Dollar', ar: 'دولار أمريكي' },
    SAR: { en: 'Saudi Riyal', ar: 'ريال سعودي' },
    KWD: { en: 'Kuwaiti Dinar', ar: 'دينار كويتي' },
    QAR: { en: 'Qatari Riyal', ar: 'ريال قطري' },
    BHD: { en: 'Bahraini Dinar', ar: 'دينار بحريني' },
    OMR: { en: 'Omani Rial', ar: 'ريال عماني' },
    GBP: { en: 'British Pound', ar: 'جنيه إسترليني' },
    EUR: { en: 'Euro', ar: 'يورو' },
    JPY: { en: 'Japanese Yen', ar: 'ين ياباني' },
    INR: { en: 'Indian Rupee', ar: 'روبية هندية' },
    EGP: { en: 'Egyptian Pound', ar: 'جنيه مصري' },
    JOD: { en: 'Jordanian Dinar', ar: 'دينار أردني' },
    TRY: { en: 'Turkish Lira', ar: 'ليرة تركية' },
    AUD: { en: 'Australian Dollar', ar: 'دولار أسترالي' },
    CAD: { en: 'Canadian Dollar', ar: 'دولار كندي' },
  };

  // Priority currencies (GCC first)
  const priorityCurrencies = ['AED', 'SAR', 'KWD', 'QAR', 'BHD', 'OMR'];
  
  const sortedCurrencies = availableCurrencies.sort((a, b) => {
    const aIndex = priorityCurrencies.indexOf(a);
    const bIndex = priorityCurrencies.indexOf(b);
    if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex;
    if (aIndex !== -1) return -1;
    if (bIndex !== -1) return 1;
    return a.localeCompare(b);
  });

  const handleSelect = (currency: string) => {
    setDisplayCurrency(currency);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted/50 transition-colors text-sm font-medium"
        disabled={isLoading}
      >
        <span className="text-lg">{currencySymbols[displayCurrency] || displayCurrency}</span>
        <span>{displayCurrency}</span>
        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />

            {/* Dropdown */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute right-0 rtl:right-auto rtl:left-0 top-full mt-2 w-56 bg-background rounded-xl shadow-xl border border-border z-50 overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/30">
                <span className="text-sm font-medium">
                  {language === 'ar' ? 'اختر العملة' : 'Select Currency'}
                </span>
                <button
                  onClick={() => refreshRates()}
                  className="p-1.5 hover:bg-muted rounded-full transition-colors"
                  title={language === 'ar' ? 'تحديث الأسعار' : 'Refresh rates'}
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Currency List */}
              <div className="max-h-64 overflow-y-auto py-2">
                {sortedCurrencies.map((currency) => (
                  <button
                    key={currency}
                    onClick={() => handleSelect(currency)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 transition-colors ${
                      displayCurrency === currency
                        ? 'bg-primary/10 text-primary'
                        : 'hover:bg-muted'
                    }`}
                  >
                    <span className="text-lg w-6">
                      {currencySymbols[currency] || currency}
                    </span>
                    <div className="flex-1 text-left rtl:text-right">
                      <div className="font-medium text-sm">{currency}</div>
                      <div className="text-xs text-muted-foreground">
                        {currencyNames[currency]?.[language === 'ar' ? 'ar' : 'en'] || currency}
                      </div>
                    </div>
                    {displayCurrency === currency && (
                      <Check className="h-4 w-4 text-primary" />
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CurrencySelector;
