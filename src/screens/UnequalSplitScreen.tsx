import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { CurrencySelector } from '../components/CurrencySelector';
import { calculateTip, validateBillAmount, validateTipPercentage } from '../utils/calculations';
import { formatNumber, formatPercentage, formatCurrency } from '../utils/formatters';
import { saveCalculation } from '../utils/historyService';
import { shareUnequalSplit } from '../utils/sharingService';
import { Currency, currencies } from '../types';

interface PersonAmount {
  id: string;
  name: string;
  amount: number;
}

interface UnequalSplitScreenProps {
  navigation: any;
}

export const UnequalSplitScreen: React.FC<UnequalSplitScreenProps> = ({ navigation }) => {
  const [billAmount, setBillAmount] = useState('');
  const [tipPercentage, setTipPercentage] = useState('10');
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>(currencies[0]);
  const [people, setPeople] = useState<PersonAmount[]>([
    { id: '1', name: 'คนที่ 1', amount: 0 },
  ]);
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [result, setResult] = useState<{
    tipAmount: number;
    totalAmount: number;
    perPersonResults: Array<{
      name: string;
      amount: number;
      tipShare: number;
      total: number;
    }>;
  } | null>(null);

  useEffect(() => {
    calculateResult();
  }, [billAmount, tipPercentage, people]);

  const calculateResult = () => {
    if (!billAmount || !tipPercentage) {
      setResult(null);
      return;
    }

    const bill = parseFloat(billAmount);
    const tip = parseFloat(tipPercentage);

    if (!validateBillAmount(billAmount) || !validateTipPercentage(tipPercentage)) {
      setResult(null);
      return;
    }

    const totalPersonAmounts = people.reduce((sum, person) => sum + person.amount, 0);
    if (Math.abs(totalPersonAmounts - bill) > 0.01) {
      setResult(null);
      return;
    }

    try {
      const tipAmount = bill * (tip / 100);
      const totalAmount = bill + tipAmount;

      const perPersonResults = people.map(person => {
        const personTipShare = (person.amount / bill) * tipAmount;
        return {
          name: person.name,
          amount: person.amount,
          tipShare: personTipShare,
          total: person.amount + personTipShare,
        };
      });

      setResult({
        tipAmount: Math.round(tipAmount * 100) / 100,
        totalAmount: Math.round(totalAmount * 100) / 100,
        perPersonResults,
      });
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

  const handleTipPercentageChange = (value: string) => {
    const formatted = formatPercentage(value);
    setTipPercentage(formatted);
    
    if (value && !validateTipPercentage(formatted)) {
      setErrors(prev => ({ ...prev, tipPercentage: 'เปอร์เซ็นต์ทิปต้องอยู่ระหว่าง 0-100' }));
    } else {
      setErrors(prev => ({ ...prev, tipPercentage: '' }));
    }
  };

  const handlePersonNameChange = (id: string, name: string) => {
    setPeople(prev => prev.map(person => 
      person.id === id ? { ...person, name } : person
    ));
  };

  const handlePersonAmountChange = (id: string, amount: string) => {
    const formatted = formatNumber(amount);
    const numAmount = parseFloat(formatted) || 0;
    
    setPeople(prev => prev.map(person => 
      person.id === id ? { ...person, amount: numAmount } : person
    ));
  };

  const addPerson = () => {
    const newId = (people.length + 1).toString();
    setPeople(prev => [...prev, { id: newId, name: `คนที่ ${people.length + 1}`, amount: 0 }]);
  };

  const removePerson = (id: string) => {
    if (people.length <= 1) return;
    setPeople(prev => prev.filter(person => person.id !== id));
  };

  const handleSaveCalculation = async () => {
    if (!result || !billAmount || !tipPercentage) {
      return;
    }

    try {
      await saveCalculation(
        {
          billAmount: parseFloat(billAmount),
          numberOfPeople: people.length,
          tipPercentage: parseFloat(tipPercentage),
        },
        {
          tipAmount: result.tipAmount,
          totalAmount: result.totalAmount,
          perPersonAmount: result.totalAmount / people.length,
        },
        selectedCurrency.symbol
      );
      
      Alert.alert('บันทึกสำเร็จ', 'การคำนวณถูกบันทึกในประวัติแล้ว');
    } catch (error) {
      console.error('Error saving calculation:', error);
      Alert.alert('เกิดข้อผิดพลาด', 'ไม่สามารถบันทึกการคำนวณได้');
    }
  };

  const handleShareCalculation = async () => {
    if (!result || !billAmount || !tipPercentage) {
      return;
    }

    try {
      await shareUnequalSplit(
        {
          billAmount: parseFloat(billAmount),
          numberOfPeople: people.length,
          tipPercentage: parseFloat(tipPercentage),
        },
        {
          tipAmount: result.tipAmount,
          totalAmount: result.totalAmount,
          perPersonAmount: result.totalAmount / people.length,
        },
        result.perPersonResults,
        selectedCurrency.symbol
      );
    } catch (error) {
      console.error('Error sharing calculation:', error);
    }
  };

  const totalPersonAmounts = people.reduce((sum, person) => sum + person.amount, 0);
  const billAmountNum = parseFloat(billAmount) || 0;
  const isAmountsValid = Math.abs(totalPersonAmounts - billAmountNum) < 0.01;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Text style={styles.title}>⚖️ แบ่งบิลไม่เท่ากัน</Text>
        
        <CurrencySelector
          selectedCurrency={selectedCurrency}
          onCurrencyChange={setSelectedCurrency}
          currencies={currencies}
        />
        
        <View style={styles.billAmountSection}>
          <Input
            label={`ยอดบิลรวม (${selectedCurrency.symbol})`}
            value={billAmount}
            onChangeText={handleBillAmountChange}
            placeholder="0.00"
            keyboardType="numeric"
            error={errors.billAmount}
            accessibilityLabel="ยอดบิลรวม"
            accessibilityHint="กรอกยอดเงินรวมของบิล"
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
          label="เปอร์เซ็นต์ทิป (%)"
          value={tipPercentage}
          onChangeText={handleTipPercentageChange}
          placeholder="10"
          keyboardType="numeric"
          error={errors.tipPercentage}
          accessibilityLabel="เปอร์เซ็นต์ทิป"
          accessibilityHint="กรอกเปอร์เซ็นต์ทิปที่ต้องการ"
        />

        <View style={styles.peopleSection}>
          <View style={styles.peopleHeader}>
            <Text style={styles.peopleTitle}>รายการคน</Text>
            <Button
              title="+ เพิ่มคน"
              onPress={addPerson}
              size="small"
              style={styles.addButton}
            />
          </View>

          {people.map((person, index) => (
            <View key={person.id} style={styles.personRow}>
              <View style={styles.personInputs}>
                <Input
                  label={`ชื่อคนที่ ${index + 1}`}
                  value={person.name}
                  onChangeText={(name) => handlePersonNameChange(person.id, name)}
                  placeholder={`คนที่ ${index + 1}`}
                  style={styles.nameInput}
                />
                <Input
                  label={`ยอด (${selectedCurrency.symbol})`}
                  value={person.amount.toString()}
                  onChangeText={(amount) => handlePersonAmountChange(person.id, amount)}
                  placeholder="0.00"
                  keyboardType="numeric"
                  style={styles.amountInput}
                />
              </View>
              {people.length > 1 && (
                <TouchableOpacity
                  onPress={() => removePerson(person.id)}
                  style={styles.removeButton}
                >
                  <Text style={styles.removeButtonText}>×</Text>
                </TouchableOpacity>
              )}
            </View>
          ))}

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>ยอดรวม:</Text>
            <Text style={[
              styles.totalAmount,
              !isAmountsValid && styles.totalAmountError
            ]}>
              {formatCurrency(totalPersonAmounts, selectedCurrency.symbol)}
            </Text>
          </View>

          {!isAmountsValid && billAmount && (
            <Text style={styles.errorText}>
              ยอดรวมของแต่ละคนต้องเท่ากับยอดบิลรวม
            </Text>
          )}
        </View>

        {result && isAmountsValid && (
          <View style={styles.resultSection}>
            <Text style={styles.resultTitle}>💰 ผลการคำนวณ</Text>
            
            <View style={styles.resultSummary}>
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>ทิปรวม:</Text>
                <Text style={styles.resultValue}>
                  {formatCurrency(result.tipAmount, selectedCurrency.symbol)}
                </Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>ยอดรวม:</Text>
                <Text style={styles.resultValue}>
                  {formatCurrency(result.totalAmount, selectedCurrency.symbol)}
                </Text>
              </View>
            </View>

            <View style={styles.perPersonResults}>
              {result.perPersonResults.map((person, index) => (
                <View key={index} style={styles.personResult}>
                  <Text style={styles.personName}>{person.name}</Text>
                  <View style={styles.personDetails}>
                    <Text style={styles.personAmount}>
                      {formatCurrency(person.amount, selectedCurrency.symbol)}
                    </Text>
                    <Text style={styles.personTip}>
                      +{formatCurrency(person.tipShare, selectedCurrency.symbol)} ทิป
                    </Text>
                    <Text style={styles.personTotal}>
                      = {formatCurrency(person.total, selectedCurrency.symbol)}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        <View style={styles.buttons}>
          {result && isAmountsValid && (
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
            title="กลับ"
            onPress={() => navigation.goBack()}
            variant="secondary"
            style={styles.backButton}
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
  peopleSection: {
    marginBottom: 24,
  },
  peopleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  peopleTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  addButton: {
    paddingHorizontal: 16,
  },
  personRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 16,
  },
  personInputs: {
    flex: 1,
    flexDirection: 'row',
    gap: 12,
  },
  nameInput: {
    flex: 1,
  },
  amountInput: {
    flex: 1,
  },
  removeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#EF4444',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  removeButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    marginTop: 8,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: '700',
    color: '#3B82F6',
  },
  totalAmountError: {
    color: '#EF4444',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
  resultSection: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  resultTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 16,
  },
  resultSummary: {
    marginBottom: 16,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  resultLabel: {
    fontSize: 16,
    color: '#4B5563',
  },
  resultValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  perPersonResults: {
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingTop: 16,
  },
  personResult: {
    marginBottom: 12,
  },
  personName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  personDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  personAmount: {
    fontSize: 14,
    color: '#4B5563',
  },
  personTip: {
    fontSize: 14,
    color: '#6B7280',
  },
  personTotal: {
    fontSize: 16,
    fontWeight: '700',
    color: '#3B82F6',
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
    gap: 12,
  },
  saveButton: {
    width: '100%',
  },
  shareButton: {
    width: '100%',
  },
  backButton: {
    width: '100%',
  },
});
