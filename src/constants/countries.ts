export interface TippingInfo {
  country: string;
  flag: string;
  standard: string;
  notes: string;
  context: string;
}

export const tippingGuide: TippingInfo[] = [
  {
    country: 'Thailand',
    flag: '🇹🇭',
    standard: '10% considered generous',
    notes: 'Service charge often included',
    context: 'Not mandatory but appreciated',
  },
  {
    country: 'United States',
    flag: '🇺🇸',
    standard: '15-20%',
    notes: '18% is the most common baseline',
    context: 'Servers rely heavily on tips for income',
  },
  {
    country: 'Japan',
    flag: '🇯🇵',
    standard: 'No tipping expected',
    notes: 'Can be considered rude/confusing',
    context: 'Excellent service is standard expectation',
  },
  {
    country: 'United Kingdom',
    flag: '🇬🇧',
    standard: '10-12.5%',
    notes: 'Often included as service charge',
    context: 'Check bill before adding tip',
  },
  {
    country: 'Europe (General)',
    flag: '🇪🇺',
    standard: '5-10%',
    notes: 'Varies significantly by country',
    context: 'Service charge commonly included',
  },
  {
    country: 'Australia',
    flag: '🇦🇺',
    standard: '10% for exceptional service',
    notes: 'Not expected for regular service',
    context: 'Workers receive minimum wage',
  },
];
