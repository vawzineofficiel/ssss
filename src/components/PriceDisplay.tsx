import { useCurrency } from '@/contexts/CurrencyContext';

interface PriceDisplayProps {
  priceInAED: number;
  className?: string;
}

const PriceDisplay = ({
  priceInAED,
  className = '',
}: PriceDisplayProps) => {
  const { formatPrice, displayCurrency, isLoading } = useCurrency();

  // Always show in local currency (or AED if loading/same currency)
  const displayPrice = isLoading || displayCurrency === 'AED'
    ? `${priceInAED.toLocaleString()} د.إ`
    : formatPrice(priceInAED);

  return (
    <span className={className}>
      {displayPrice}
    </span>
  );
};

export default PriceDisplay;
