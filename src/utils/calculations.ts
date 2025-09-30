import { CalculationInputs, CalculationResult } from '../types';

export const calculateTip = (inputs: CalculationInputs): CalculationResult => {
  const { billAmount, numberOfPeople, tipPercentage } = inputs;
  
  // Validate inputs
  if (billAmount <= 0) {
    throw new Error('Bill amount must be greater than 0');
  }
  
  if (numberOfPeople < 1) {
    throw new Error('Number of people must be at least 1');
  }
  
  if (tipPercentage < 0 || tipPercentage > 100) {
    throw new Error('Tip percentage must be between 0 and 100');
  }
  
  // Calculate tip amount
  const tipAmount = billAmount * (tipPercentage / 100);
  
  // Calculate total amount
  const totalAmount = billAmount + tipAmount;
  
  // Calculate per person amount
  const perPersonAmount = totalAmount / numberOfPeople;
  
  return {
    tipAmount: Math.round(tipAmount * 100) / 100, // Round to 2 decimal places
    totalAmount: Math.round(totalAmount * 100) / 100,
    perPersonAmount: Math.round(perPersonAmount * 100) / 100,
  };
};

export const validateBillAmount = (value: string): boolean => {
  const num = parseFloat(value);
  return !isNaN(num) && num > 0;
};

export const validateNumberOfPeople = (value: string): boolean => {
  const num = parseInt(value, 10);
  return !isNaN(num) && num >= 1 && Number.isInteger(num);
};

export const validateTipPercentage = (value: string): boolean => {
  const num = parseFloat(value);
  return !isNaN(num) && num >= 0 && num <= 100;
};
