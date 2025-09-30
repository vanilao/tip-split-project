import * as Sharing from 'expo-sharing';
import { Platform, Alert } from 'react-native';
import { CalculationResult, CalculationInputs } from '../types';

export const shareCalculation = async (
  inputs: CalculationInputs,
  result: CalculationResult,
  currencySymbol: string = '฿'
): Promise<void> => {
  try {
    const shareText = generateShareText(inputs, result, currencySymbol);
    
    if (Platform.OS === 'web') {
      // For web, copy to clipboard
      await navigator.clipboard.writeText(shareText);
      Alert.alert('คัดลอกแล้ว', 'ผลการคำนวณถูกคัดลอกไปยังคลิปบอร์ดแล้ว');
    } else {
      // For mobile, use native sharing
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(shareText);
      } else {
        Alert.alert('ไม่สามารถแชร์ได้', 'ระบบแชร์ไม่พร้อมใช้งาน');
      }
    }
  } catch (error) {
    console.error('Error sharing calculation:', error);
    Alert.alert('เกิดข้อผิดพลาด', 'ไม่สามารถแชร์ผลการคำนวณได้');
  }
};

export const shareUnequalSplit = async (
  inputs: CalculationInputs,
  result: CalculationResult,
  perPersonResults: Array<{
    name: string;
    amount: number;
    tipShare: number;
    total: number;
  }>,
  currencySymbol: string = '฿'
): Promise<void> => {
  try {
    const shareText = generateUnequalSplitShareText(inputs, result, perPersonResults, currencySymbol);
    
    if (Platform.OS === 'web') {
      // For web, copy to clipboard
      await navigator.clipboard.writeText(shareText);
      Alert.alert('คัดลอกแล้ว', 'ผลการคำนวณถูกคัดลอกไปยังคลิปบอร์ดแล้ว');
    } else {
      // For mobile, use native sharing
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(shareText);
      } else {
        Alert.alert('ไม่สามารถแชร์ได้', 'ระบบแชร์ไม่พร้อมใช้งาน');
      }
    }
  } catch (error) {
    console.error('Error sharing unequal split:', error);
    Alert.alert('เกิดข้อผิดพลาด', 'ไม่สามารถแชร์ผลการคำนวณได้');
  }
};

const generateShareText = (
  inputs: CalculationInputs,
  result: CalculationResult,
  currencySymbol: string
): string => {
  return `💸 TipSplit - ผลการคำนวณทิป

📊 รายละเอียด:
• ยอดบิล: ${currencySymbol}${inputs.billAmount.toFixed(2)}
• จำนวนคน: ${inputs.numberOfPeople} คน
• เปอร์เซ็นต์ทิป: ${inputs.tipPercentage}%

💰 ผลการคำนวณ:
• ทิป: ${currencySymbol}${result.tipAmount.toFixed(2)}
• ยอดรวม: ${currencySymbol}${result.totalAmount.toFixed(2)}
• ต่อคน: ${currencySymbol}${result.perPersonAmount.toFixed(2)}

📱 คำนวณด้วย TipSplit App`;
};

const generateUnequalSplitShareText = (
  inputs: CalculationInputs,
  result: CalculationResult,
  perPersonResults: Array<{
    name: string;
    amount: number;
    tipShare: number;
    total: number;
  }>,
  currencySymbol: string
): string => {
  let text = `💸 TipSplit - แบ่งบิลไม่เท่ากัน

📊 รายละเอียด:
• ยอดบิลรวม: ${currencySymbol}${inputs.billAmount.toFixed(2)}
• เปอร์เซ็นต์ทิป: ${inputs.tipPercentage}%
• ทิปรวม: ${currencySymbol}${result.tipAmount.toFixed(2)}

👥 การแบ่งบิล:
`;

  perPersonResults.forEach((person, index) => {
    text += `• ${person.name}: ${currencySymbol}${person.amount.toFixed(2)} + ${currencySymbol}${person.tipShare.toFixed(2)} ทิป = ${currencySymbol}${person.total.toFixed(2)}\n`;
  });

  text += `\n📱 คำนวณด้วย TipSplit App`;
  return text;
};
