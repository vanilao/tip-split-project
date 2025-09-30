import AsyncStorage from '@react-native-async-storage/async-storage';
import { CalculationHistoryItem, CalculationInputs, CalculationResult } from '../types';

const HISTORY_KEY = 'tipsplit_calculation_history';
const MAX_HISTORY_ITEMS = 50;

export const saveCalculation = async (
  inputs: CalculationInputs,
  result: CalculationResult,
  currency: string = '฿'
): Promise<void> => {
  try {
    const historyItem: CalculationHistoryItem = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      inputs,
      result,
      currency,
    };

    const existingHistory = await getCalculationHistory();
    const updatedHistory = [historyItem, ...existingHistory].slice(0, MAX_HISTORY_ITEMS);

    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
  } catch (error) {
    console.error('Error saving calculation:', error);
  }
};

export const getCalculationHistory = async (): Promise<CalculationHistoryItem[]> => {
  try {
    const historyJson = await AsyncStorage.getItem(HISTORY_KEY);
    return historyJson ? JSON.parse(historyJson) : [];
  } catch (error) {
    console.error('Error loading calculation history:', error);
    return [];
  }
};

export const clearCalculationHistory = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(HISTORY_KEY);
  } catch (error) {
    console.error('Error clearing calculation history:', error);
  }
};

export const deleteCalculation = async (id: string): Promise<void> => {
  try {
    const existingHistory = await getCalculationHistory();
    const updatedHistory = existingHistory.filter(item => item.id !== id);
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
  } catch (error) {
    console.error('Error deleting calculation:', error);
  }
};

export const formatHistoryDate = (timestamp: number): string => {
  const date = new Date(timestamp);
  const now = new Date();
  const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

  if (diffInHours < 1) {
    return 'เมื่อสักครู่';
  } else if (diffInHours < 24) {
    return `${Math.floor(diffInHours)} ชั่วโมงที่แล้ว`;
  } else if (diffInHours < 168) { // 7 days
    return `${Math.floor(diffInHours / 24)} วันที่แล้ว`;
  } else {
    return date.toLocaleDateString('th-TH', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
};
