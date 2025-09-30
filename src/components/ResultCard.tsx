import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { formatCurrency } from '../utils/formatters';

interface ResultCardProps {
  tipAmount: number;
  totalAmount: number;
  perPersonAmount: number;
  currencySymbol?: string;
}

export const ResultCard: React.FC<ResultCardProps> = ({
  tipAmount,
  totalAmount,
  perPersonAmount,
  currencySymbol = '฿',
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>💰 ผลการคำนวณ</Text>
      
      <View style={styles.row}>
        <Text style={styles.label}>ทิป:</Text>
        <Text style={styles.value}>{formatCurrency(tipAmount, currencySymbol)}</Text>
      </View>
      
      <View style={styles.row}>
        <Text style={styles.label}>ยอดรวม:</Text>
        <Text style={styles.value}>{formatCurrency(totalAmount, currencySymbol)}</Text>
      </View>
      
      <View style={[styles.row, styles.highlightedRow]}>
        <Text style={styles.highlightedLabel}>ต่อคน:</Text>
        <Text style={styles.highlightedValue}>{formatCurrency(perPersonAmount, currencySymbol)}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 20,
    marginVertical: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  highlightedRow: {
    backgroundColor: '#3B82F6',
    marginHorizontal: -20,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  label: {
    fontSize: 16,
    color: '#4B5563',
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  highlightedLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  highlightedValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
