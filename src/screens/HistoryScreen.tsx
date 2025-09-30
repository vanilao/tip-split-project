import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { TerminalLayout } from '../components/TerminalLayout';
import { TerminalWindow } from '../components/TerminalWindow';
import { TerminalButton } from '../components/TerminalButton';
import { TerminalText } from '../components/TerminalText';
import { CalculationHistoryItem } from '../types';
import { getCalculationHistory, clearCalculationHistory, deleteCalculation, formatHistoryDate } from '../utils/historyService';
import { formatCurrency } from '../utils/formatters';
import { terminalColors, ascii, terminalFonts, terminalLayout } from '../constants/terminalColors';

interface HistoryScreenProps {
  navigation: any;
}

export const HistoryScreen: React.FC<HistoryScreenProps> = ({ navigation }) => {
  const [history, setHistory] = useState<CalculationHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  const loadHistory = useCallback(async () => {
    try {
      setLoading(true);
      const historyData = await getCalculationHistory();
      setHistory(historyData);
    } catch (error) {
      console.error('Error loading history:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const handleClearHistory = () => {
    Alert.alert(
      'ลบประวัติทั้งหมด',
      'คุณแน่ใจหรือไม่ที่จะลบประวัติการคำนวณทั้งหมด?',
      [
        { text: 'ยกเลิก', style: 'cancel' },
        {
          text: 'ลบ',
          style: 'destructive',
          onPress: async () => {
            await clearCalculationHistory();
            loadHistory();
          },
        },
      ]
    );
  };

  const handleDeleteItem = (id: string) => {
    Alert.alert(
      'ลบรายการ',
      'คุณแน่ใจหรือไม่ที่จะลบรายการนี้?',
      [
        { text: 'ยกเลิก', style: 'cancel' },
        {
          text: 'ลบ',
          style: 'destructive',
          onPress: async () => {
            await deleteCalculation(id);
            loadHistory();
          },
        },
      ]
    );
  };

  const handleUseCalculation = (item: CalculationHistoryItem) => {
    navigation.navigate('Calculator', {
      billAmount: item.inputs.billAmount.toString(),
      numberOfPeople: item.inputs.numberOfPeople.toString(),
      tipPercentage: item.inputs.tipPercentage.toString(),
    });
  };

  if (loading) {
    return (
      <TerminalLayout statusText="LOADING">
        <View style={styles.loadingContainer}>
          <TerminalText size="h3" glow>
            LOADING HISTORY DATABASE...
          </TerminalText>
          <TerminalText size="small" type="dim">
            &gt; ACCESSING STORAGE MODULE
          </TerminalText>
          <TerminalText size="small" type="dim">
            &gt; RETRIEVING CALCULATION RECORDS
          </TerminalText>
        </View>
      </TerminalLayout>
    );
  }

  return (
    <TerminalLayout statusText="HISTORY ACCESS">
      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={true}
        bounces={true}
      >
        <TerminalWindow title="CALCULATION HISTORY DATABASE" variant="double">
          <TerminalText size="h3" glow>
            VAULT-TEC ACCOUNTING RECORDS v1.0
          </TerminalText>

          <View style={styles.databaseInfo}>
            <TerminalText size="small" type="dim">
              &gt; ACCESSING CALCULATION HISTORY...
            </TerminalText>
            <TerminalText size="small" type="success">
              &gt; STATUS: CONNECTED
            </TerminalText>
            <TerminalText size="small" type="success">
              &gt; RECORDS FOUND: {history.length}
            </TerminalText>
          </View>

          <View style={styles.separator} />
        
          {history.length === 0 ? (
            <View style={styles.emptyContainer}>
              <TerminalText size="h2" type="dim">
                NO CALCULATION RECORDS FOUND
              </TerminalText>
              <TerminalText size="small" type="dim">
                &gt; DATABASE EMPTY - NO PREVIOUS CALCULATIONS
              </TerminalText>
              <TerminalText size="small" type="dim">
                &gt; RECOMMENDATION: EXECUTE NEW CALCULATION
              </TerminalText>
              <TerminalButton
                title="[1] ► NEW CALCULATION"
                onPress={() => navigation.navigate('Calculator')}
                style={styles.emptyButton}
              />
            </View>
          ) : (
            <>
              <View style={styles.header}>
                <TerminalText size="body" type="bright">
                  TOTAL RECORDS: {history.length}
                </TerminalText>
                <TerminalButton
                  title="[DELETE ALL]"
                  onPress={handleClearHistory}
                  variant="danger"
                  style={styles.clearButton}
                />
              </View>

              <View style={styles.separator} />

              {history.map((item, index) => (
                <View key={item.id} style={styles.historyItem}>
                  <TerminalText size="small" type="dim">
                    [RECORD #{index + 1} - {formatHistoryDate(item.timestamp)}]
                  </TerminalText>
                  
                  <View style={styles.itemContent}>
                    <TouchableOpacity
                      style={styles.itemTouchable}
                      onPress={() => handleUseCalculation(item)}
                    >
                      <View style={styles.itemDetails}>
                        <TerminalText size="body" type="bright">
                          BILL AMOUNT: {formatCurrency(item.inputs.billAmount, item.currency)}
                        </TerminalText>
                        <TerminalText size="small" type="dim">
                          {ascii.bullet} PERSONNEL: {item.inputs.numberOfPeople} PERSONS
                        </TerminalText>
                        <TerminalText size="small" type="dim">
                          {ascii.bullet} TIP RATE: {item.inputs.tipPercentage}%
                        </TerminalText>
                        <TerminalText size="small" type="dim">
                          {ascii.bullet} AMOUNT PER PERSON: {formatCurrency(item.result.perPersonAmount, item.currency)}
                        </TerminalText>
                      </View>
                    </TouchableOpacity>
                    
                    <TerminalButton
                      title="[DELETE]"
                      onPress={() => handleDeleteItem(item.id)}
                      variant="danger"
                      style={styles.deleteButton}
                    />
                  </View>

                  {index < history.length - 1 && (
                    <View style={styles.entrySeparator} />
                  )}
                </View>
              ))}
            </>
          )}

          <View style={styles.separator} />

          <View style={styles.databaseFooter}>
            <TerminalText size="small" type="dim">
              &gt; SCROLL FOR MORE RECORDS...
            </TerminalText>
            <TerminalText size="small" type="dim">
              &gt; [SPACE] TO CONTINUE | [ESC] TO EXIT
            </TerminalText>
          </View>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: terminalLayout.padding.section,
  },
  databaseInfo: {
    marginVertical: terminalLayout.spacing.md,
  },
  separator: {
    height: 1,
    backgroundColor: terminalColors.terminal.dark,
    marginVertical: terminalLayout.spacing.lg,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: terminalLayout.spacing.xl,
  },
  emptyButton: {
    marginTop: terminalLayout.spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: terminalLayout.spacing.md,
  },
  clearButton: {
    paddingHorizontal: terminalLayout.spacing.md,
  },
  historyItem: {
    marginVertical: terminalLayout.spacing.md,
  },
  itemContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: terminalLayout.spacing.sm,
  },
  itemTouchable: {
    flex: 1,
    marginRight: terminalLayout.spacing.sm,
  },
  itemDetails: {
    backgroundColor: terminalColors.terminal.bgDark,
    borderWidth: 1,
    borderColor: terminalColors.terminal.dark,
    padding: terminalLayout.spacing.md,
  },
  deleteButton: {
    paddingHorizontal: terminalLayout.spacing.sm,
    minWidth: 80,
  },
  entrySeparator: {
    height: 1,
    backgroundColor: terminalColors.terminal.veryDark,
    marginVertical: terminalLayout.spacing.md,
  },
  databaseFooter: {
    marginTop: terminalLayout.spacing.lg,
    alignItems: 'center',
  },
});
