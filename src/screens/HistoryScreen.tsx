import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Button } from '../components/Button';
import { CalculationHistoryItem } from '../types';
import { getCalculationHistory, clearCalculationHistory, deleteCalculation, formatHistoryDate } from '../utils/historyService';
import { formatCurrency } from '../utils/formatters';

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
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>กำลังโหลด...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Text style={styles.title}>📊 ประวัติการคำนวณ</Text>
        
        {history.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>📝</Text>
            <Text style={styles.emptyTitle}>ยังไม่มีประวัติ</Text>
            <Text style={styles.emptySubtitle}>เริ่มคำนวณทิปเพื่อดูประวัติที่นี่</Text>
            <Button
              title="เริ่มคำนวณ"
              onPress={() => navigation.navigate('Calculator')}
              style={styles.emptyButton}
            />
          </View>
        ) : (
          <>
            <View style={styles.header}>
              <Text style={styles.countText}>
                {history.length} รายการ
              </Text>
              <Button
                title="ลบทั้งหมด"
                onPress={handleClearHistory}
                variant="secondary"
                size="small"
              />
            </View>

            {history.map((item) => (
              <View key={item.id} style={styles.historyItem}>
                <TouchableOpacity
                  style={styles.itemContent}
                  onPress={() => handleUseCalculation(item)}
                >
                  <View style={styles.itemHeader}>
                    <Text style={styles.itemTime}>
                      {formatHistoryDate(item.timestamp)}
                    </Text>
                    <TouchableOpacity
                      onPress={() => handleDeleteItem(item.id)}
                      style={styles.deleteButton}
                    >
                      <Text style={styles.deleteButtonText}>×</Text>
                    </TouchableOpacity>
                  </View>
                  
                  <View style={styles.itemDetails}>
                    <Text style={styles.itemAmount}>
                      {formatCurrency(item.inputs.billAmount, item.currency)}
                    </Text>
                    <Text style={styles.itemPeople}>
                      {item.inputs.numberOfPeople} คน
                    </Text>
                    <Text style={styles.itemTip}>
                      {item.inputs.tipPercentage}% ทิป
                    </Text>
                  </View>
                  
                  <View style={styles.itemResult}>
                    <Text style={styles.resultLabel}>ต่อคน:</Text>
                    <Text style={styles.resultAmount}>
                      {formatCurrency(item.result.perPersonAmount, item.currency)}
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            ))}
          </>
        )}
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#4B5563',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#4B5563',
    textAlign: 'center',
    marginBottom: 24,
  },
  emptyButton: {
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  countText: {
    fontSize: 16,
    color: '#4B5563',
    fontWeight: '500',
  },
  historyItem: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  itemContent: {
    padding: 16,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  itemTime: {
    fontSize: 14,
    color: '#6B7280',
  },
  deleteButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#EF4444',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  itemDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  itemAmount: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  itemPeople: {
    fontSize: 14,
    color: '#4B5563',
  },
  itemTip: {
    fontSize: 14,
    color: '#4B5563',
  },
  itemResult: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  resultLabel: {
    fontSize: 16,
    color: '#4B5563',
  },
  resultAmount: {
    fontSize: 18,
    fontWeight: '700',
    color: '#3B82F6',
  },
});
