import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Currency } from '../types';

interface CurrencySelectorProps {
  selectedCurrency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  currencies: Currency[];
}

export const CurrencySelector: React.FC<CurrencySelectorProps> = ({
  selectedCurrency,
  onCurrencyChange,
  currencies,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>สกุลเงิน</Text>
      <View style={styles.currencyGrid}>
        {currencies.map((currency) => (
          <TouchableOpacity
            key={currency.code}
            style={[
              styles.currencyButton,
              selectedCurrency.code === currency.code && styles.selectedCurrencyButton,
            ]}
            onPress={() => onCurrencyChange(currency)}
            activeOpacity={0.7}
          >
            <Text style={[
              styles.currencySymbol,
              selectedCurrency.code === currency.code && styles.selectedCurrencySymbol,
            ]}>
              {currency.symbol}
            </Text>
            <Text style={[
              styles.currencyCode,
              selectedCurrency.code === currency.code && styles.selectedCurrencyCode,
            ]}>
              {currency.code}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 12,
  },
  currencyGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  currencyButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: 'center',
    minWidth: 60,
  },
  selectedCurrencyButton: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  currencySymbol: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4B5563',
    marginBottom: 4,
  },
  selectedCurrencySymbol: {
    color: '#FFFFFF',
  },
  currencyCode: {
    fontSize: 12,
    color: '#6B7280',
  },
  selectedCurrencyCode: {
    color: '#FFFFFF',
  },
});
