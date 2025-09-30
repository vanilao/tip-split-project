import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { TerminalLayout } from '../components/TerminalLayout';
import { TerminalWindow } from '../components/TerminalWindow';
import { TerminalButton } from '../components/TerminalButton';
import { TerminalText } from '../components/TerminalText';
import { TerminalInput } from '../components/TerminalInput';
import { CurrencySelector } from '../components/CurrencySelector';
import { calculateTip, validateBillAmount, validateTipPercentage } from '../utils/calculations';
import { formatNumber, formatPercentage, formatCurrency } from '../utils/formatters';
import { saveCalculation } from '../utils/historyService';
import { shareUnequalSplit } from '../utils/sharingService';
import { Currency, currencies } from '../types';
import { terminalColors, ascii, terminalFonts, terminalLayout } from '../constants/terminalColors';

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
    <TerminalLayout statusText="UNEQUAL SPLIT">
      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={true}
        bounces={true}
      >
        <TerminalWindow title="UNEQUAL BILL SPLIT MODULE" variant="double">
          <TerminalText size="h3" glow>
            CUSTOM AMOUNT DISTRIBUTION SYSTEM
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
                accessibilityLabel="ยอดบิลรวม"
                accessibilityHint="กรอกยอดเงินรวมของบิล"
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
              TIP PERCENTAGE (%)
            </TerminalText>
            <TerminalInput
              value={tipPercentage}
              onChangeText={handleTipPercentageChange}
              placeholder="10"
              keyboardType="numeric"
              error={errors.tipPercentage}
              accessibilityLabel="เปอร์เซ็นต์ทิป"
              accessibilityHint="กรอกเปอร์เซ็นต์ทิปที่ต้องการ"
            />
          </View>

          <View style={styles.peopleSection}>
            <View style={styles.peopleHeader}>
              <TerminalText size="body" type="bright">
                PERSONNEL ROSTER
              </TerminalText>
              <TerminalButton
                title="[+ ADD PERSON]"
                onPress={addPerson}
                variant="secondary"
                style={styles.addButton}
              />
            </View>

            {people.map((person, index) => (
              <View key={person.id} style={styles.personRow}>
                <View style={styles.personInputs}>
                  <View style={styles.inputGroup}>
                    <TerminalText size="small" type="dim">
                      PERSON #{index + 1} NAME
                    </TerminalText>
                    <TerminalInput
                      value={person.name}
                      onChangeText={(name) => handlePersonNameChange(person.id, name)}
                      placeholder={`PERSON ${index + 1}`}
                      style={styles.nameInput}
                    />
                  </View>
                  <View style={styles.inputGroup}>
                    <TerminalText size="small" type="dim">
                      AMOUNT ({selectedCurrency.symbol})
                    </TerminalText>
                    <TerminalInput
                      value={person.amount.toString()}
                      onChangeText={(amount) => handlePersonAmountChange(person.id, amount)}
                      placeholder="0.00"
                      keyboardType="numeric"
                      style={styles.amountInput}
                    />
                  </View>
                </View>
                {people.length > 1 && (
                  <TerminalButton
                    title="[DELETE]"
                    onPress={() => removePerson(person.id)}
                    variant="danger"
                    style={styles.removeButton}
                  />
                )}
              </View>
            ))}

            <View style={styles.totalRow}>
              <TerminalText size="body" type="bright">
                TOTAL AMOUNT:
              </TerminalText>
              <TerminalText size="body" type={isAmountsValid ? "success" : "error"}>
                {formatCurrency(totalPersonAmounts, selectedCurrency.symbol)}
              </TerminalText>
            </View>

            {!isAmountsValid && billAmount && (
              <TerminalText size="small" type="error">
                &gt; ERROR: PERSONNEL AMOUNTS MUST EQUAL BILL TOTAL
              </TerminalText>
            )}
          </View>

          {result && isAmountsValid && (
            <TerminalWindow title="CALCULATION RESULTS" variant="double">
              <TerminalText size="h3" type="success" glow>
                CALCULATION STATUS: SUCCESS
              </TerminalText>
              
              <View style={styles.resultSummary}>
                <View style={styles.resultBox}>
                  <TerminalText size="small" type="dim">
                    TOTAL TIP: {formatCurrency(result.tipAmount, selectedCurrency.symbol)}
                  </TerminalText>
                  <TerminalText size="small" type="dim">
                    TOTAL AMOUNT: {formatCurrency(result.totalAmount, selectedCurrency.symbol)}
                  </TerminalText>
                </View>

                <View style={styles.perPersonResults}>
                  <TerminalText size="body" type="bright" glow>
                    INDIVIDUAL BREAKDOWN:
                  </TerminalText>
                  {result.perPersonResults.map((person, index) => (
                    <View key={index} style={styles.personResult}>
                      <TerminalText size="body" type="bright">
                        {person.name.toUpperCase()}
                      </TerminalText>
                      <View style={styles.personDetails}>
                        <TerminalText size="small" type="dim">
                          {ascii.bullet} BILL SHARE: {formatCurrency(person.amount, selectedCurrency.symbol)}
                        </TerminalText>
                        <TerminalText size="small" type="dim">
                          {ascii.bullet} TIP SHARE: +{formatCurrency(person.tipShare, selectedCurrency.symbol)}
                        </TerminalText>
                        <TerminalText size="body" type="success" glow>
                          {ascii.bullet} TOTAL: {formatCurrency(person.total, selectedCurrency.symbol)}
                        </TerminalText>
                      </View>
                    </View>
                  ))}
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
                  onPress={() => {
                    setBillAmount('');
                    setTipPercentage('10');
                    setPeople([{ id: '1', name: 'คนที่ 1', amount: 0 }]);
                    setErrors({});
                    setResult(null);
                  }}
                  variant="secondary"
                  style={styles.actionButton}
                />
              </View>
            </TerminalWindow>
          )}

          <TerminalButton
            title="⮌ BACK TO MENU"
            onPress={() => navigation.goBack()}
            variant="secondary"
            style={styles.backButton}
          />
        </TerminalWindow>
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
  peopleSection: {
    marginVertical: terminalLayout.spacing.lg,
  },
  peopleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: terminalLayout.spacing.md,
  },
  addButton: {
    paddingHorizontal: terminalLayout.spacing.md,
  },
  personRow: {
    marginBottom: terminalLayout.spacing.md,
  },
  personInputs: {
    flexDirection: 'row',
    gap: terminalLayout.spacing.sm,
    marginBottom: terminalLayout.spacing.sm,
  },
  inputGroup: {
    flex: 1,
  },
  nameInput: {
    marginTop: terminalLayout.spacing.xs,
  },
  amountInput: {
    marginTop: terminalLayout.spacing.xs,
  },
  removeButton: {
    paddingHorizontal: terminalLayout.spacing.sm,
    minWidth: 80,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: terminalLayout.spacing.sm,
    borderTopWidth: 1,
    borderTopColor: terminalColors.terminal.dark,
    marginTop: terminalLayout.spacing.sm,
  },
  resultSummary: {
    marginVertical: terminalLayout.spacing.lg,
  },
  resultBox: {
    backgroundColor: terminalColors.terminal.bgDark,
    borderWidth: 1,
    borderColor: terminalColors.terminal.dark,
    padding: terminalLayout.spacing.md,
    marginBottom: terminalLayout.spacing.md,
  },
  perPersonResults: {
    borderTopWidth: 1,
    borderTopColor: terminalColors.terminal.dark,
    paddingTop: terminalLayout.spacing.md,
  },
  personResult: {
    marginBottom: terminalLayout.spacing.md,
    backgroundColor: terminalColors.terminal.bgDark,
    borderWidth: 1,
    borderColor: terminalColors.terminal.veryDark,
    padding: terminalLayout.spacing.sm,
  },
  personDetails: {
    marginTop: terminalLayout.spacing.xs,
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
  backButton: {
    marginTop: terminalLayout.spacing.lg,
  },
});
