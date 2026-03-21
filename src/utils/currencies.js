export const CURRENCIES = {
  BRL: { symbol: 'R$', locale: 'pt-BR', name: 'Real Brasileiro' },
  USD: { symbol: '$', locale: 'en-US', name: 'Dólar Americano' },
  EUR: { symbol: '€', locale: 'de-DE', name: 'Euro' },
  GBP: { symbol: '£', locale: 'en-GB', name: 'Libra Esterlina' },
  JPY: { symbol: '¥', locale: 'ja-JP', name: 'Iene Japonês' },
};

export const formatCurrencyCustom = (value, currencyCode = 'BRL') => {
  const currency = CURRENCIES[currencyCode] || CURRENCIES.BRL;
  return new Intl.NumberFormat(currency.locale, {
    style: 'currency',
    currency: currencyCode
  }).format(value);
};
