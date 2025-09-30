import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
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

  useEffect(() => {
    calculateResult();
  }, [billAmount, numberOfPeople, tipPercentage]);

  const calculateResult = () => {
    if (!billAmount || !numberOfPeople || !tipPercentage) {
      setResult(null);
      return;
    }

    const bill = parseFloat(billAmount);
    const people = parseInt(numberOfPeople, 10);
    const tip = parseFloat(tipPercentage);

    if (!validateBillAmount(billAmount) || !validateNumberOfPeople(numberOfPeople) || !validateTipPercentage(tipPercentage)) {
      setResult(null);
      return;
    }

    try {
      const calculationResult = calculateTip({
        billAmount: bill,
        numberOfPeople: people,
        tipPercentage: tip,
      });
      setResult(calculationResult);
    } catch (error) {
      setResult(null);
    }
  };

  const handleBillAmountChange = (value: string) => {
    const formatted = formatNumber(value);
    setBillAmount(formatted);
    
    if (value && !validateBillAmount(formatted)) {
      setErrors(prev => ({ ...prev, billAmount: 'ยอดบิลต้องมากกว่า 0' }));
    } else {
      setErrors(prev => ({ ...prev, billAmount: '' }));
    }
  };

  const handleNumberOfPeopleChange = (value: string) => {
    const formatted = value.replace(/[^0-9]/g, '');
    setNumberOfPeople(formatted);
    
    if (value && !validateNumberOfPeople(formatted)) {
      setErrors(prev => ({ ...prev, numberOfPeople: 'จำนวนคนต้องเป็นตัวเลขมากกว่า 0' }));
    } else {
      setErrors(prev => ({ ...prev, numberOfPeople: '' }));
    }
  };

  const handleTipPercentageChange = (value: string) => {
    const formatted = formatPercentage(value);
    setTipPercentage(formatted);
    setSelectedTipPercentage(parseFloat(formatted) || 0);
    
    if (value && !validateTipPercentage(formatted)) {
      setErrors(prev => ({ ...prev, tipPercentage: 'เปอร์เซ็นต์ทิปต้องอยู่ระหว่าง 0-100' }));
    } else {
      setErrors(prev => ({ ...prev, tipPercentage: '' }));
    }
  };

  const handleQuickTipSelect = (percentage: number) => {
    setTipPercentage(percentage.toString());
    setSelectedTipPercentage(percentage);
    setErrors(prev => ({ ...prev, tipPercentage: '' }));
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
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Text style={styles.title}>🧾 คำนวณทิปและแบ่งบิล</Text>
        
        <CurrencySelector
          selectedCurrency={selectedCurrency}
          onCurrencyChange={setSelectedCurrency}
          currencies={currencies}
        />
        
        <View style={styles.billAmountSection}>
          <Input
            label={`ยอดบิล (${selectedCurrency.symbol})`}
            value={billAmount}
            onChangeText={handleBillAmountChange}
            placeholder="0.00"
            keyboardType="numeric"
            error={errors.billAmount}
            accessibilityLabel="ยอดบิล"
            accessibilityHint="กรอกยอดเงินที่ต้องการคำนวณทิป"
            style={styles.billAmountInput}
          />
          <Button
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
            size="small"
            style={styles.scanButton}
            accessibilityLabel="สแกนบิล"
            accessibilityHint="ถ่ายรูปบิลเพื่อสกัดยอดเงินอัตโนมัติ"
          />
        </View>
        
        <Input
          label="จำนวนคน"
          value={numberOfPeople}
          onChangeText={handleNumberOfPeopleChange}
          placeholder="1"
          keyboardType="numeric"
          error={errors.numberOfPeople}
          accessibilityLabel="จำนวนคน"
          accessibilityHint="กรอกจำนวนคนที่จะแบ่งบิล"
        />
        
        <View style={styles.tipSection}>
          <Text style={styles.tipLabel}>เปอร์เซ็นต์ทิป</Text>
          
          <View style={styles.quickTipButtons}>
            {quickTipPercentages.map((percentage) => (
              <TipButton
                key={percentage}
                percentage={percentage}
                isSelected={selectedTipPercentage === percentage}
                onPress={handleQuickTipSelect}
                style={styles.tipButton}
              />
            ))}
          </View>
          
          <Input
            label="หรือระบุเอง (%)"
            value={tipPercentage}
            onChangeText={handleTipPercentageChange}
            placeholder="10"
            keyboardType="numeric"
            error={errors.tipPercentage}
            accessibilityLabel="เปอร์เซ็นต์ทิป"
            accessibilityHint="กรอกเปอร์เซ็นต์ทิปที่ต้องการ"
          />
        </View>
        
        <AnimatedResultCard
          tipAmount={result?.tipAmount || 0}
          totalAmount={result?.totalAmount || 0}
          perPersonAmount={result?.perPersonAmount || 0}
          currencySymbol={selectedCurrency.symbol}
          isVisible={!!result}
        />
        
        <View style={styles.buttons}>
          {result && (
            <>
              <Button
                title="บันทึกการคำนวณ"
                onPress={handleSaveCalculation}
                style={styles.saveButton}
              />
              <Button
                title="📤 แชร์ผลลัพธ์"
                onPress={handleShareCalculation}
                variant="secondary"
                style={styles.shareButton}
              />
            </>
          )}
          <Button
            title="รีเซ็ต"
            onPress={handleReset}
            variant="secondary"
            style={styles.resetButton}
          />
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
    marginBottom: 32,
  },
  tipSection: {
    marginBottom: 16,
  },
  tipLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 12,
  },
  quickTipButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  tipButton: {
    flex: 1,
    minWidth: 60,
  },
  billAmountSection: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 12,
  },
  billAmountInput: {
    flex: 1,
  },
  scanButton: {
    paddingHorizontal: 16,
    minWidth: 60,
  },
  buttons: {
    marginTop: 24,
    gap: 12,
  },
  saveButton: {
    width: '100%',
  },
  shareButton: {
    width: '100%',
  },
  resetButton: {
    width: '100%',
  },
});
