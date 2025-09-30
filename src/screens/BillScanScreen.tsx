import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Image, Alert, Platform } from 'react-native';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { CurrencySelector } from '../components/CurrencySelector';
import { useLocalization } from '../contexts/LocalizationContext';
import { showScanOptions, ScanResult } from '../utils/billScanningService';
import { currencies } from '../types';

interface BillScanScreenProps {
  navigation: any;
  route?: {
    params?: {
      onAmountScanned?: (amount: number, currency: string) => void;
    };
  };
}

export const BillScanScreen: React.FC<BillScanScreenProps> = ({ navigation, route }) => {
  const { t } = useLocalization();
  const [scannedAmount, setScannedAmount] = useState('');
  const [selectedCurrency, setSelectedCurrency] = useState(currencies[0]);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [scannedImage, setScannedImage] = useState<string | null>(null);

  const handleScanBill = async () => {
    try {
      setIsScanning(true);
      const result = await showScanOptions();
      setScanResult(result);

      if (result.success && result.amount) {
        setScannedAmount(result.amount.toString());
        if (result.currency) {
          const currency = currencies.find(c => c.symbol === result.currency);
          if (currency) {
            setSelectedCurrency(currency);
          }
        }
        Alert.alert(
          t('success.scanSuccess') || 'Scan Successful',
          `${t('calculator.billAmount') || 'Bill Amount'}: ${result.currency || selectedCurrency.symbol}${result.amount.toFixed(2)}`
        );
      } else if (result.error) {
        Alert.alert(
          t('error.scanFailed') || 'Scan Failed',
          result.error
        );
      }
    } catch (error) {
      console.error('Error scanning bill:', error);
      Alert.alert(
        t('error.scanFailed') || 'Scan Failed',
        t('error.scanFailed') || 'Unable to scan the bill'
      );
    } finally {
      setIsScanning(false);
    }
  };

  const handleUseScannedAmount = () => {
    if (scannedAmount && parseFloat(scannedAmount) > 0) {
      if (route?.params?.onAmountScanned) {
        route.params.onAmountScanned(parseFloat(scannedAmount), selectedCurrency.symbol);
      }
      navigation.goBack();
    } else {
      Alert.alert(
        t('error.invalidAmount') || 'Invalid Amount',
        t('validation.billAmountRequired') || 'Please enter a valid bill amount'
      );
    }
  };

  const handleManualEntry = () => {
    setScannedAmount('');
    setScanResult(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Text style={styles.title}>📸 สแกนบิล</Text>
        <Text style={styles.subtitle}>ถ่ายรูปหรือเลือกภาพบิลเพื่อสกัดยอดเงินอัตโนมัติ</Text>

        <View style={styles.scanSection}>
          {Platform.OS === 'web' ? (
            <View style={styles.webNotice}>
              <Text style={styles.webNoticeTitle}>🌐 Web Platform Notice</Text>
              <Text style={styles.webNoticeText}>
                Bill scanning with camera is only available on mobile devices. 
                On web, you can still select images from your computer, but text recognition may not work.
              </Text>
            </View>
          ) : null}
          
          <Button
            title={isScanning ? "กำลังสแกน..." : "📷 สแกนบิล"}
            onPress={handleScanBill}
            disabled={isScanning}
            style={styles.scanButton}
          />

          {scanResult && (
            <View style={styles.resultCard}>
              <Text style={styles.resultTitle}>ผลการสแกน</Text>
              
              {scanResult.success ? (
                <View style={styles.successResult}>
                  <Text style={styles.successText}>✅ สแกนสำเร็จ!</Text>
                  <Text style={styles.amountText}>
                    {scanResult.currency || selectedCurrency.symbol}{scanResult.amount?.toFixed(2)}
                  </Text>
                  {scanResult.rawText && (
                    <Text style={styles.rawTextLabel}>ข้อความที่พบ:</Text>
                  )}
                  {scanResult.rawText && (
                    <Text style={styles.rawText}>{scanResult.rawText}</Text>
                  )}
                </View>
              ) : (
                <View style={styles.errorResult}>
                  <Text style={styles.errorText}>❌ {scanResult.error}</Text>
                </View>
              )}
            </View>
          )}

          <View style={styles.manualSection}>
            <Text style={styles.manualTitle}>หรือกรอกเอง</Text>
            
            <CurrencySelector
              selectedCurrency={selectedCurrency}
              onCurrencyChange={setSelectedCurrency}
              currencies={currencies}
            />

            <Input
              label={`${t('calculator.billAmount') || 'ยอดบิล'} (${selectedCurrency.symbol})`}
              value={scannedAmount}
              onChangeText={setScannedAmount}
              placeholder="0.00"
              keyboardType="numeric"
              accessibilityLabel={t('calculator.billAmount') || 'ยอดบิล'}
              accessibilityHint={t('calculator.billAmountHint') || 'กรอกยอดเงินที่ต้องการคำนวณทิป'}
            />

            <View style={styles.buttons}>
              <Button
                title="ใช้ยอดนี้"
                onPress={handleUseScannedAmount}
                disabled={!scannedAmount || parseFloat(scannedAmount) <= 0}
                style={styles.useButton}
              />
              
              <Button
                title="กรอกใหม่"
                onPress={handleManualEntry}
                variant="secondary"
                style={styles.resetButton}
              />
            </View>
          </View>
        </View>

        <View style={styles.tipsSection}>
          <Text style={styles.tipsTitle}>💡 เคล็ดลับการสแกน</Text>
          <Text style={styles.tipText}>• วางบิลบนพื้นหลังเรียบ</Text>
          <Text style={styles.tipText}>• ใช้แสงสว่างเพียงพอ</Text>
          <Text style={styles.tipText}>• ให้บิลอยู่ในกรอบภาพ</Text>
          <Text style={styles.tipText}>• หลีกเลี่ยงเงาและสะท้อน</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#4B5563',
    textAlign: 'center',
    marginBottom: 32,
  },
  scanSection: {
    marginBottom: 32,
  },
  scanButton: {
    width: '100%',
    marginBottom: 24,
  },
  resultCard: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  successResult: {
    alignItems: 'center',
  },
  successText: {
    fontSize: 16,
    color: '#10B981',
    fontWeight: '600',
    marginBottom: 8,
  },
  amountText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#3B82F6',
    marginBottom: 16,
  },
  rawTextLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  rawText: {
    fontSize: 12,
    color: '#4B5563',
    textAlign: 'center',
    lineHeight: 18,
  },
  errorResult: {
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#EF4444',
    fontWeight: '600',
  },
  manualSection: {
    marginTop: 16,
  },
  manualTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  buttons: {
    marginTop: 24,
    gap: 12,
  },
  useButton: {
    width: '100%',
  },
  resetButton: {
    width: '100%',
  },
  tipsSection: {
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E40AF',
    marginBottom: 12,
  },
  tipText: {
    fontSize: 14,
    color: '#1E40AF',
    marginBottom: 4,
    lineHeight: 20,
  },
  webNotice: {
    backgroundColor: '#FEF3C7',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
  },
  webNoticeTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#92400E',
    marginBottom: 8,
  },
  webNoticeText: {
    fontSize: 14,
    color: '#92400E',
    lineHeight: 20,
  },
});
