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
      prefillData: {
        billAmount: item.inputs.billAmount.toString(),
        numberOfPeople: item.inputs.numberOfPeople.toString(),
        tipPercentage: item.inputs.tipPercentage.toString(),
      }
    });
  };

  if (loading) {
    return (
      <TerminalLayout statusText="LOADING">
        <View style={styles.loadingContainer}>
          <TerminalText size="h2" glow>
            LOADING HISTORY...
          </TerminalText>
          <TerminalText size="small" type="dim">
            {ascii.cursor}
          </TerminalText>
        </View>
      </TerminalLayout>
    );
  }

  return (
    <TerminalLayout statusText="HISTORY ACCESS">
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <TerminalWindow title="CALCULATION HISTORY DATABASE" variant="double">
          <TerminalText size="h3" glow>
            VAULT-TEC CALCULATION ARCHIVE v1.0
          </TerminalText>

          <View style={styles.databaseInfo}>
            <TerminalText size="small" type="dim">
              > ACCESSING CALCULATION HISTORY...
            </TerminalText>
            <TerminalText size="small" type="success">
              > STATUS: CONNECTED
            </TerminalText>
            <TerminalText size="small" type="success">
              > ENTRIES FOUND: {history.length}
            </TerminalText>
          </View>

          <View style={styles.separator} />

          {history.length === 0 ? (
            <View style={styles.emptyState}>
              <TerminalText size="body" type="dim">
                > NO CALCULATION HISTORY FOUND
              </TerminalText>
              <TerminalText size="small" type="dim">
                > PERFORM CALCULATIONS TO BUILD HISTORY
              </TerminalText>
            </View>
          ) : (
            <View style={styles.historyList}>
              {history.map((item, index) => (
                <View key={item.id} style={styles.historyEntry}>
                  <TerminalText size="small" type="bright" glow>
                    [ENTRY #{index + 1} - {formatHistoryDate(item.timestamp)}]
                  </TerminalText>
                  
                  <View style={styles.calculationData}>
                    <TerminalText size="small" type="dim">
                      {ascii.bullet} BILL: {item.currency}{item.inputs.billAmount.toFixed(2)}
                    </TerminalText>
                    <TerminalText size="small" type="dim">
                      {ascii.bullet} PEOPLE: {item.inputs.numberOfPeople}
                    </TerminalText>
                    <TerminalText size="small" type="dim">
                      {ascii.bullet} TIP: {item.inputs.tipPercentage}%
                    </TerminalText>
                    <TerminalText size="small" type="bright" glow>
                      {ascii.bullet} RESULT: {item.currency}{item.result.perPersonAmount.toFixed(2)} PER PERSON
                    </TerminalText>
                  </View>

                  <View style={styles.entryActions}>
                    <TerminalButton
                      title="[USE]"
                      onPress={() => handleUseCalculation(item)}
                      variant="primary"
                      style={styles.actionButton}
                    />
                    <TerminalButton
                      title="[DEL]"
                      onPress={() => handleDeleteItem(item.id)}
                      variant="danger"
                      style={styles.actionButton}
                    />
                  </View>

                  {index < history.length - 1 && (
                    <View style={styles.entrySeparator} />
                  )}
                </View>
              ))}
            </View>
          )}

          <View style={styles.separator} />

          <View style={styles.databaseActions}>
            <TerminalButton
              title="🗑️ CLEAR ALL HISTORY"
              onPress={handleClearHistory}
              variant="danger"
              style={styles.clearButton}
            />
            <TerminalButton
              title="⮌ BACK TO MENU"
              onPress={() => navigation.goBack()}
              variant="secondary"
              style={styles.backButton}
            />
          </View>
        </TerminalWindow>
      </ScrollView>
    </TerminalLayout>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  content: {
    padding: terminalLayout.padding.section,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  databaseInfo: {
    marginVertical: terminalLayout.spacing.md,
  },
  separator: {
    height: 1,
    backgroundColor: terminalColors.terminal.dark,
    marginVertical: terminalLayout.spacing.lg,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: terminalLayout.spacing.xl,
  },
  historyList: {
    marginVertical: terminalLayout.spacing.md,
  },
  historyEntry: {
    marginVertical: terminalLayout.spacing.sm,
  },
  calculationData: {
    marginLeft: terminalLayout.spacing.md,
    marginVertical: terminalLayout.spacing.sm,
  },
  entryActions: {
    flexDirection: 'row',
    gap: terminalLayout.spacing.sm,
    marginTop: terminalLayout.spacing.sm,
  },
  actionButton: {
    flex: 1,
    minWidth: 80,
  },
  entrySeparator: {
    height: 1,
    backgroundColor: terminalColors.terminal.veryDark,
    marginVertical: terminalLayout.spacing.md,
  },
  databaseActions: {
    flexDirection: 'row',
    gap: terminalLayout.spacing.sm,
    marginTop: terminalLayout.spacing.lg,
  },
  clearButton: {
    flex: 1,
  },
  backButton: {
    flex: 1,
  },
});
