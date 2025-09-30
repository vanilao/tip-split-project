import * as ImagePicker from 'expo-image-picker';
import { Alert, Platform } from 'react-native';

// Import TextRecognition only for native platforms
let TextRecognition: any = null;
if (Platform.OS !== 'web') {
  try {
    TextRecognition = require('expo-text-recognition');
  } catch (error) {
    console.warn('expo-text-recognition not available on this platform');
  }
}

export interface ScanResult {
  success: boolean;
  amount?: number;
  currency?: string;
  rawText?: string;
  error?: string;
}

export const requestCameraPermissions = async (): Promise<boolean> => {
  try {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        'Permission Required',
        'Camera permission is required to scan bills. Please enable it in your device settings.',
        [{ text: 'OK' }]
      );
      return false;
    }
    return true;
  } catch (error) {
    console.error('Error requesting camera permissions:', error);
    return false;
  }
};

export const requestMediaLibraryPermissions = async (): Promise<boolean> => {
  try {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        'Permission Required',
        'Photo library permission is required to select bill images.',
        [{ text: 'OK' }]
      );
      return false;
    }
    return true;
  } catch (error) {
    console.error('Error requesting media library permissions:', error);
    return false;
  }
};

export const takePicture = async (): Promise<ScanResult> => {
  try {
    const hasPermission = await requestCameraPermissions();
    if (!hasPermission) {
      return { success: false, error: 'Camera permission denied' };
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (result.canceled || !result.assets?.[0]) {
      return { success: false, error: 'Camera capture canceled' };
    }

    return await processImage(result.assets[0].uri);
  } catch (error) {
    console.error('Error taking picture:', error);
    return { success: false, error: 'Failed to take picture' };
  }
};

export const pickImageFromLibrary = async (): Promise<ScanResult> => {
  try {
    const hasPermission = await requestMediaLibraryPermissions();
    if (!hasPermission) {
      return { success: false, error: 'Media library permission denied' };
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (result.canceled || !result.assets?.[0]) {
      return { success: false, error: 'Image selection canceled' };
    }

    return await processImage(result.assets[0].uri);
  } catch (error) {
    console.error('Error picking image:', error);
    return { success: false, error: 'Failed to pick image' };
  }
};

const processImage = async (imageUri: string): Promise<ScanResult> => {
  try {
    // Check if TextRecognition is available (native platforms only)
    if (!TextRecognition) {
      return { 
        success: false, 
        error: Platform.OS === 'web' 
          ? 'Text recognition not available on web. Please enter amount manually.' 
          : 'Text recognition not available on this platform' 
      };
    }

    const result = await TextRecognition.recognizeTextAsync(imageUri);
    
    if (!result || result.length === 0) {
      return { success: false, error: 'No text found in image' };
    }

    // Combine all text blocks
    const fullText = result.map(block => block.text).join(' ');
    
    // Extract amount and currency
    const extractedData = extractAmountAndCurrency(fullText);
    
    return {
      success: true,
      amount: extractedData.amount,
      currency: extractedData.currency,
      rawText: fullText,
    };
  } catch (error) {
    console.error('Error processing image:', error);
    return { success: false, error: 'Failed to process image' };
  }
};

const extractAmountAndCurrency = (text: string): { amount?: number; currency?: string } => {
  // Common currency symbols and patterns
  const currencyPatterns = [
    { symbol: '฿', pattern: /฿\s*(\d+(?:\.\d{2})?)/g },
    { symbol: '$', pattern: /\$\s*(\d+(?:\.\d{2})?)/g },
    { symbol: '€', pattern: /€\s*(\d+(?:\.\d{2})?)/g },
    { symbol: '¥', pattern: /¥\s*(\d+(?:\.\d{2})?)/g },
    { symbol: '£', pattern: /£\s*(\d+(?:\.\d{2})?)/g },
  ];

  // Look for total amount patterns
  const totalPatterns = [
    /total[:\s]*(\d+(?:\.\d{2})?)/gi,
    /ยอดรวม[:\s]*(\d+(?:\.\d{2})?)/gi,
    /amount[:\s]*(\d+(?:\.\d{2})?)/gi,
    /ยอด[:\s]*(\d+(?:\.\d{2})?)/gi,
  ];

  let bestMatch = { amount: 0, currency: '฿' };

  // Try currency patterns first
  for (const { symbol, pattern } of currencyPatterns) {
    const matches = [...text.matchAll(pattern)];
    for (const match of matches) {
      const amount = parseFloat(match[1]);
      if (amount > bestMatch.amount) {
        bestMatch = { amount, currency: symbol };
      }
    }
  }

  // If no currency found, try total patterns
  if (bestMatch.amount === 0) {
    for (const pattern of totalPatterns) {
      const matches = [...text.matchAll(pattern)];
      for (const match of matches) {
        const amount = parseFloat(match[1]);
        if (amount > bestMatch.amount) {
          bestMatch = { amount, currency: '฿' }; // Default to Thai Baht
        }
      }
    }
  }

  // Look for any number that could be a bill amount (between 1 and 10000)
  if (bestMatch.amount === 0) {
    const numberPattern = /(\d+(?:\.\d{2})?)/g;
    const matches = [...text.matchAll(numberPattern)];
    for (const match of matches) {
      const amount = parseFloat(match[1]);
      if (amount >= 1 && amount <= 10000) {
        if (amount > bestMatch.amount) {
          bestMatch = { amount, currency: '฿' };
        }
      }
    }
  }

  return bestMatch.amount > 0 ? bestMatch : {};
};

export const showScanOptions = (): Promise<ScanResult> => {
  return new Promise((resolve) => {
    const options = [
      {
        text: 'Choose from Gallery',
        onPress: async () => {
          const result = await pickImageFromLibrary();
          resolve(result);
        },
      },
      {
        text: 'Cancel',
        style: 'cancel' as const,
        onPress: () => resolve({ success: false, error: 'Scan canceled' }),
      },
    ];

    // Only show camera option on native platforms
    if (Platform.OS !== 'web') {
      options.unshift({
        text: 'Take Photo',
        onPress: async () => {
          const result = await takePicture();
          resolve(result);
        },
      });
    }

    Alert.alert(
      Platform.OS === 'web' ? 'Select Bill Image' : 'Scan Bill',
      Platform.OS === 'web' 
        ? 'Choose a bill image from your computer (text recognition may not work on web)'
        : 'Choose how you want to scan the bill',
      options
    );
  });
};
