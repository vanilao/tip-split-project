export interface CalculationResult {
  tipAmount: number;
  totalAmount: number;
  perPersonAmount: number;
}

export interface CalculationInputs {
  billAmount: number;
  numberOfPeople: number;
  tipPercentage: number;
}

export interface CalculationHistoryItem {
  id: string;
  timestamp: number;
  inputs: CalculationInputs;
  result: CalculationResult;
  currency: string;
}

export interface Currency {
  symbol: string;
  code: string;
  name: string;
}

export const currencies: Currency[] = [
  { symbol: '฿', code: 'THB', name: 'Thai Baht' },
  { symbol: '$', code: 'USD', name: 'US Dollar' },
  { symbol: '€', code: 'EUR', name: 'Euro' },
  { symbol: '¥', code: 'JPY', name: 'Japanese Yen' },
];
