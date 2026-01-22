import { useCurrency } from '@/contexts/CurrencyContext';
import { useLanguage } from '@/contexts/LanguageContext';

interface PriceDisplayProps {
  priceInAED: number;
  showOriginal?: boolean;
  className?: string;
  originalClassName?: string;
  convertedClassName?: string;
}

const PriceDisplay = ({
  priceInAED,
  showOriginal = false,
  className = '',
  originalClassName = '',
  convertedClassName = '',
}: PriceDisplayProps) => {
  const { formatPrice, displayCurrency, isLoading } = useCurrency();
  const { isRTL } = useLanguage();

  // Format AED price
  const aedPrice = `AED ${priceInAED.toLocaleString()}`;
  
  // Get converted price if different currency
  const showConverted = displayCurrency !== 'AED' && !isLoading;
  const convertedPrice = showConverted ? formatPrice(priceInAED) : null;

  if (showOriginal && convertedPrice) {
    return (
      <div className={`flex flex-col ${className}`}>
        <span className={convertedClassName || 'font-medium'}>
          {convertedPrice}
        </span>
        <span className={originalClassName || 'text-sm text-muted-foreground'}>
          ({aedPrice})
        </span>
      </div>
    );
  }

  // Show converted price or AED
  return (
    <span className={className}>
      {convertedPrice || aedPrice}
    </span>
  );
};

export default PriceDisplay;
