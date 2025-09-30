import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, Platform } from 'react-native';
import { TerminalLayout } from '../components/TerminalLayout';
import { TerminalWindow } from '../components/TerminalWindow';
import { TerminalButton } from '../components/TerminalButton';
import { TerminalText } from '../components/TerminalText';
import { TerminalInput } from '../components/TerminalInput';
import { CurrencySelector } from '../components/CurrencySelector';
import { calculateTip, validateBillAmount, validateNumberOfPeople, validateTipPercentage } from '../utils/calculations';
import { formatNumber, formatPercentage } from '../utils/formatters';
import { saveCalculation } from '../utils/historyService';
import { shareCalculation } from '../utils/sharingService';
import { CalculationInputs, Currency, currencies } from '../types';
import { terminalColors, ascii, terminalFonts, terminalLayout } from '../constants/terminalColors';

interface CalculatorScreenProps {
  navigation: any;
}

export const CalculatorScreen: React.FC<CalculatorScreenProps> = ({ navigation }) => {
  const [billAmount, setBillAmount] = useState('');
  const [numberOfPeople, setNumberOfPeople] = useState('1');
  const [tipPercentage, setTipPercentage] = useState('10');
  const [selectedTipPercentage, setSelectedTipPercentage] = useState(10);
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>(currencies[0]);
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [result, setResult] = useState<{tipAmount: number; totalAmount: number; perPersonAmount: number} | null>(null);

  const quickTipPercentages = [10, 15, 18, 20];

  const handleBillAmountChange = (text: string) => {
    setBillAmount(text);
    if (errors.billAmount) {
      setErrors(prev => ({ ...prev, billAmount: '' }));
    }
  };

  const handleNumberOfPeopleChange = (text: string) => {
    setNumberOfPeople(text);
    if (errors.numberOfPeople) {
      setErrors(prev => ({ ...prev, numberOfPeople: '' }));
    }
  };

  const handleTipPercentageChange = (text: string) => {
    setTipPercentage(text);
    if (errors.tipPercentage) {
      setErrors(prev => ({ ...prev, tipPercentage: '' }));
    }
  };

  const handleQuickTipSelect = (percentage: number) => {
    setSelectedTipPercentage(percentage);
    setTipPercentage(percentage.toString());
    setErrors(prev => ({ ...prev, tipPercentage: '' }));
  };

  const handleCalculate = () => {
    const billAmountNum = parseFloat(billAmount);
    const numberOfPeopleNum = parseInt(numberOfPeople, 10);
    const tipPercentageNum = parseFloat(tipPercentage);

    const newErrors: {[key: string]: string} = {};

    if (!validateBillAmount(billAmount)) {
      newErrors.billAmount = 'Bill amount must be greater than 0';
    }

    if (!validateNumberOfPeople(numberOfPeople)) {
      newErrors.numberOfPeople = 'Number of people must be at least 1';
    }

    if (!validateTipPercentage(tipPercentage)) {
      newErrors.tipPercentage = 'Tip percentage must be between 0 and 100';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const calculationResult = calculateTip({
      billAmount: billAmountNum,
      numberOfPeople: numberOfPeopleNum,
      tipPercentage: tipPercentageNum,
    });
    setResult(calculationResult);
    setErrors({});
  };

  const handleSaveCalculation = async () => {
    if (!result || !billAmount || !numberOfPeople || !tipPercentage) {
      return;
    }

    try {
      await saveCalculation(
        {
          billAmount: parseFloat(billAmount),
          numberOfPeople: parseInt(numberOfPeople, 10),
          tipPercentage: parseFloat(tipPercentage),
        },
        result,
        selectedCurrency.symbol
      );

      Alert.alert('บันทึกสำเร็จ', 'การคำนวณถูกบันทึกในประวัติแล้ว');
    } catch (error) {
      console.error('Error saving calculation:', error);
      Alert.alert('เกิดข้อผิดพลาด', 'ไม่สามารถบันทึกการคำนวณได้');
    }
  };

  const handleShareCalculation = async () => {
    if (!result || !billAmount || !numberOfPeople || !tipPercentage) {
      return;
    }

    try {
      await shareCalculation(
        {
          billAmount: parseFloat(billAmount),
          numberOfPeople: parseInt(numberOfPeople, 10),
          tipPercentage: parseFloat(tipPercentage),
        },
        result,
        selectedCurrency.symbol
      );
    } catch (error) {
      console.error('Error sharing calculation:', error);
    }
  };

  const handleReset = () => {
    setBillAmount('');
    setNumberOfPeople('1');
    setTipPercentage('10');
    setSelectedTipPercentage(10);
    setErrors({});
    setResult(null);
  };

  return (
    <TerminalLayout statusText="CALCULATING">
      <ScrollView 
        style={{ flex: 1, backgroundColor: terminalColors.terminal.bg }}
        showsVerticalScrollIndicator={true}
        bounces={true}
        nestedScrollEnabled={true}
        scrollEnabled={true}
        contentContainerStyle={Platform.OS === 'web' ? { minHeight: '100%' } : undefined}
      >
        <View style={{ padding: terminalLayout.padding.section }}>
          <TerminalWindow title="BILL CALCULATION MODULE" variant="double">
          <TerminalText size="h3" glow>
            INPUT PARAMETERS
          </TerminalText>

          <CurrencySelector
            selectedCurrency={selectedCurrency}
            onCurrencyChange={setSelectedCurrency}
            currencies={currencies}
          />
          
          <View style={styles.inputSection}>
            <TerminalText size="small" type="dim">
              TOTAL BILL AMOUNT ({selectedCurrency.symbol})
            </TerminalText>
            <View style={styles.inputRow}>
              <TerminalInput
                value={billAmount}
                onChangeText={handleBillAmountChange}
                placeholder="0.00"
                keyboardType="numeric"
                error={errors.billAmount}
                accessibilityLabel="ยอดบิล"
                accessibilityHint="กรอกยอดเงินที่ต้องการคำนวณทิป"
                style={styles.billAmountInput}
              />
              <TerminalButton
                title="📷"
                onPress={() => navigation.navigate('BillScan', {
                  onAmountScanned: (amount: number, currency: string) => {
                    setBillAmount(amount.toString());
                    const currencyObj = currencies.find(c => c.symbol === currency);
                    if (currencyObj) {
                      setSelectedCurrency(currencyObj);
                    }
                  }
                })}
                variant="secondary"
                style={styles.scanButton}
                accessibilityLabel="สแกนบิล"
                accessibilityHint="ถ่ายรูปบิลเพื่อสกัดยอดเงินอัตโนมัติ"
              />
            </View>
          </View>
          
          <View style={styles.inputSection}>
            <TerminalText size="small" type="dim">
              NUMBER OF PEOPLE
            </TerminalText>
            <TerminalInput
              value={numberOfPeople}
              onChangeText={handleNumberOfPeopleChange}
              placeholder="1"
              keyboardType="numeric"
              error={errors.numberOfPeople}
              accessibilityLabel="จำนวนคน"
              accessibilityHint="กรอกจำนวนคนที่จะแบ่งบิล"
            />
          </View>

          <View style={styles.tipSection}>
            <TerminalText size="small" type="dim">
              TIP PERCENTAGE
            </TerminalText>

            <View style={styles.quickTipButtons}>
              {quickTipPercentages.map(percentage => (
                <TerminalButton
                  key={percentage}
                  title={`${percentage}%`}
                  onPress={() => handleQuickTipSelect(percentage)}
                  variant={selectedTipPercentage === percentage ? 'primary' : 'secondary'}
                  style={styles.tipButton}
                />
              ))}
            </View>

            <TerminalInput
              label="CUSTOM PERCENTAGE"
              value={tipPercentage}
              onChangeText={handleTipPercentageChange}
              placeholder="10"
              keyboardType="numeric"
              error={errors.tipPercentage}
              accessibilityLabel="เปอร์เซ็นต์ทิป"
              accessibilityHint="กรอกเปอร์เซ็นต์ทิปที่ต้องการ"
            />
          </View>

          <TerminalButton
            title="► EXECUTE CALCULATION"
            onPress={handleCalculate}
            style={styles.calculateButton}
          />
        </TerminalWindow>

        {result && (
          <TerminalWindow title="CALCULATION RESULTS" variant="double">
            <TerminalText size="h3" type="success" glow>
              CALCULATION STATUS: SUCCESS
            </TerminalText>

            <View style={styles.resultContainer}>
              <View style={styles.resultBox}>
                <TerminalText size="small" type="dim">
                  ORIGINAL BILL: {selectedCurrency.symbol}{billAmount}
                </TerminalText>
                <TerminalText size="small" type="dim">
                  TIP AMOUNT ({tipPercentage}%): {selectedCurrency.symbol}{result.tipAmount.toFixed(2)}
                </TerminalText>
                <View style={styles.separator} />
                <TerminalText size="body" type="bright" glow>
                  TOTAL AMOUNT: {selectedCurrency.symbol}{result.totalAmount.toFixed(2)}
                </TerminalText>
              </View>

              <View style={styles.splitBox}>
                <TerminalText size="small" type="dim">
                  SPLIT: {numberOfPeople} PEOPLE
                </TerminalText>
                <TerminalText size="h2" type="success" glow>
                  ►►► EACH PERSON PAYS: {selectedCurrency.symbol}{result.perPersonAmount.toFixed(2)}
                </TerminalText>
              </View>
            </View>

            <View style={styles.actionButtons}>
              <TerminalButton
                title="✓ SAVE TO HISTORY"
                onPress={handleSaveCalculation}
                style={styles.actionButton}
              />
              <TerminalButton
                title="📤 SHARE RESULTS"
                onPress={handleShareCalculation}
                variant="secondary"
                style={styles.actionButton}
              />
              <TerminalButton
                title="⮌ NEW CALCULATION"
                onPress={handleReset}
                variant="secondary"
                style={styles.actionButton}
              />
            </View>
          </TerminalWindow>
        )}

        {/* Debug content to test scrolling */}
        <View style={styles.debugSection}>
          <TerminalText size="h3" glow>
            DEBUG SECTION - SCROLL TEST
          </TerminalText>
          {Array.from({ length: 20 }, (_, i) => (
            <TerminalText key={i} size="small" type="dim">
              DEBUG LINE {i + 1}: This is test content to verify scrolling works properly.
            </TerminalText>
          ))}
        </View>
        </View>
      </ScrollView>
    </TerminalLayout>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: terminalColors.terminal.bg,
  },
  inputSection: {
    marginVertical: terminalLayout.spacing.md,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: terminalLayout.spacing.sm,
  },
  billAmountInput: {
    flex: 1,
  },
  scanButton: {
    paddingHorizontal: terminalLayout.spacing.md,
    minWidth: 60,
  },
  tipSection: {
    marginVertical: terminalLayout.spacing.md,
  },
  quickTipButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: terminalLayout.spacing.sm,
    marginVertical: terminalLayout.spacing.sm,
  },
  tipButton: {
    flex: 1,
    minWidth: 60,
  },
  calculateButton: {
    marginTop: terminalLayout.spacing.lg,
  },
  resultContainer: {
    marginVertical: terminalLayout.spacing.lg,
  },
  resultBox: {
    backgroundColor: terminalColors.terminal.bgDark,
    borderWidth: 1,
    borderColor: terminalColors.terminal.dark,
    padding: terminalLayout.spacing.md,
    marginBottom: terminalLayout.spacing.md,
  },
  splitBox: {
    backgroundColor: terminalColors.terminal.bgDark,
    borderWidth: 1,
    borderColor: terminalColors.terminal.primary,
    padding: terminalLayout.spacing.md,
    alignItems: 'center',
  },
  separator: {
    height: 1,
    backgroundColor: terminalColors.terminal.dark,
    marginVertical: terminalLayout.spacing.sm,
  },
  actionButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: terminalLayout.spacing.sm,
    marginTop: terminalLayout.spacing.lg,
  },
  actionButton: {
    flex: 1,
    minWidth: 120,
  },
  debugSection: {
    marginTop: terminalLayout.spacing.lg,
    padding: terminalLayout.padding.section,
    backgroundColor: terminalColors.terminal.veryDark,
    borderWidth: 1,
    borderColor: terminalColors.terminal.dark,
  },
});
