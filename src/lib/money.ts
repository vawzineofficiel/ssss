export type SupportedLanguage = 'en' | 'ar' | string;

export function formatMoney(
  amount: string | number,
  currencyCode: string,
  language: SupportedLanguage = 'en'
): string {
  const num = typeof amount === 'number' ? amount : Number(amount);
  const safeAmount = Number.isFinite(num) ? num : 0;
  const locale = language === 'ar' ? 'ar' : 'en';

  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currencyCode,
      maximumFractionDigits: safeAmount % 1 === 0 ? 0 : 2,
    }).format(safeAmount);
  } catch {
    // Fallback if an unknown currency code is provided
    return `${currencyCode} ${safeAmount.toFixed(safeAmount % 1 === 0 ? 0 : 2)}`;
  }
}
