import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Alert, Platform } from 'react-native';
import { TerminalLayout } from '../components/TerminalLayout';
import { TerminalWindow } from '../components/TerminalWindow';
import { TerminalButton } from '../components/TerminalButton';
import { TerminalText } from '../components/TerminalText';
import { TerminalInput } from '../components/TerminalInput';
import { CurrencySelector } from '../components/CurrencySelector';
import { useLocalization } from '../contexts/LocalizationContext';
import { showScanOptions, ScanResult } from '../utils/billScanningService';
import { currencies } from '../types';
import { terminalColors, ascii, terminalFonts, terminalLayout } from '../constants/terminalColors';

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
    <TerminalLayout statusText="BILL SCANNING">
      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={true}
        bounces={true}
      >
        <TerminalWindow title="BILL SCANNING MODULE" variant="double">
          <TerminalText size="h3" glow>
            OPTICAL CHARACTER RECOGNITION SYSTEM
          </TerminalText>

          <View style={styles.scanSection}>
            {Platform.OS === 'web' ? (
              <TerminalWindow title="PLATFORM NOTICE" variant="single">
                <TerminalText size="small" type="warning" glow>
                  🌐 WEB PLATFORM DETECTED
                </TerminalText>
                <TerminalText size="small" type="dim">
                  &gt; CAMERA ACCESS LIMITED ON WEB PLATFORM
                </TerminalText>
                <TerminalText size="small" type="dim">
                  &gt; IMAGE SELECTION AVAILABLE BUT OCR MAY FAIL
                </TerminalText>
                <TerminalText size="small" type="dim">
                  &gt; RECOMMENDATION: USE MOBILE DEVICE FOR OPTIMAL SCANNING
                </TerminalText>
              </TerminalWindow>
            ) : null}
            
            <TerminalButton
              title={isScanning ? "[SCANNING...]" : "[📷 SCAN BILL]"}
              onPress={handleScanBill}
              disabled={isScanning}
              style={styles.scanButton}
            />

            {scanResult && (
              <TerminalWindow title="SCAN RESULTS" variant="single">
                {scanResult.success ? (
                  <View style={styles.successResult}>
                    <TerminalText size="body" type="success" glow>
                      ✅ SCAN SUCCESSFUL
                    </TerminalText>
                    <TerminalText size="h2" type="bright" glow>
                      {scanResult.currency || selectedCurrency.symbol}{scanResult.amount?.toFixed(2)}
                    </TerminalText>
                    {scanResult.rawText && (
                      <View style={styles.rawTextContainer}>
                        <TerminalText size="small" type="dim">
                          DETECTED TEXT:
                        </TerminalText>
                        <TerminalText size="small" type="dim">
                          {scanResult.rawText}
                        </TerminalText>
                      </View>
                    )}
                  </View>
                ) : (
                  <View style={styles.errorResult}>
                    <TerminalText size="body" type="error">
                      ❌ SCAN FAILED: {scanResult.error}
                    </TerminalText>
                  </View>
                )}
              </TerminalWindow>
            )}

            <TerminalWindow title="MANUAL ENTRY" variant="single">
              <TerminalText size="body" type="bright">
                OR ENTER AMOUNT MANUALLY
              </TerminalText>
              
              <CurrencySelector
                selectedCurrency={selectedCurrency}
                onCurrencyChange={setSelectedCurrency}
                currencies={currencies}
              />

              <View style={styles.inputSection}>
                <TerminalText size="small" type="dim">
                  BILL AMOUNT ({selectedCurrency.symbol})
                </TerminalText>
                <TerminalInput
                  value={scannedAmount}
                  onChangeText={setScannedAmount}
                  placeholder="0.00"
                  keyboardType="numeric"
                  accessibilityLabel={t('calculator.billAmount') || 'ยอดบิล'}
                  accessibilityHint={t('calculator.billAmountHint') || 'กรอกยอดเงินที่ต้องการคำนวณทิป'}
                />
              </View>

              <View style={styles.actionButtons}>
                <TerminalButton
                  title="[USE AMOUNT]"
                  onPress={handleUseScannedAmount}
                  disabled={!scannedAmount || parseFloat(scannedAmount) <= 0}
                  style={styles.actionButton}
                />
                
                <TerminalButton
                  title="[CLEAR]"
                  onPress={handleManualEntry}
                  variant="secondary"
                  style={styles.actionButton}
                />
              </View>
            </TerminalWindow>
          </View>
        </TerminalWindow>

        <TerminalWindow title="SCANNING PROTOCOLS" variant="single">
          <TerminalText size="body" type="bright" glow>
            OPTIMAL SCANNING PROCEDURES:
          </TerminalText>
          <TerminalText size="small" type="dim">
            {ascii.bullet} PLACE BILL ON FLAT SURFACE
          </TerminalText>
          <TerminalText size="small" type="dim">
            {ascii.bullet} ENSURE ADEQUATE LIGHTING
          </TerminalText>
          <TerminalText size="small" type="dim">
            {ascii.bullet} KEEP BILL WITHIN FRAME
          </TerminalText>
          <TerminalText size="small" type="dim">
            {ascii.bullet} AVOID SHADOWS AND REFLECTIONS
          </TerminalText>
          <TerminalText size="small" type="dim">
            {ascii.bullet} HOLD DEVICE STEADY
          </TerminalText>
        </TerminalWindow>

        <TerminalButton
          title="⮌ BACK TO CALCULATOR"
          onPress={() => navigation.goBack()}
          variant="secondary"
          style={styles.backButton}
        />
      </ScrollView>
    </TerminalLayout>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: terminalColors.terminal.bg,
  },
  content: {
    padding: terminalLayout.padding.section,
    flexGrow: 1,
  },
  scanSection: {
    marginVertical: terminalLayout.spacing.lg,
  },
  scanButton: {
    marginBottom: terminalLayout.spacing.lg,
  },
  successResult: {
    alignItems: 'center',
    padding: terminalLayout.spacing.md,
  },
  rawTextContainer: {
    marginTop: terminalLayout.spacing.md,
    backgroundColor: terminalColors.terminal.bgDark,
    borderWidth: 1,
    borderColor: terminalColors.terminal.dark,
    padding: terminalLayout.spacing.sm,
  },
  errorResult: {
    alignItems: 'center',
    padding: terminalLayout.spacing.md,
  },
  inputSection: {
    marginVertical: terminalLayout.spacing.md,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: terminalLayout.spacing.sm,
    marginTop: terminalLayout.spacing.lg,
  },
  actionButton: {
    flex: 1,
  },
  backButton: {
    marginTop: terminalLayout.spacing.lg,
  },
});
