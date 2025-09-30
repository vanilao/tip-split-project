import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withSequence,
  withDelay,
} from 'react-native-reanimated';
import { formatCurrency } from '../utils/formatters';

interface AnimatedResultCardProps {
  tipAmount: number;
  totalAmount: number;
  perPersonAmount: number;
  currencySymbol?: string;
  isVisible: boolean;
}

export const AnimatedResultCard: React.FC<AnimatedResultCardProps> = ({
  tipAmount,
  totalAmount,
  perPersonAmount,
  currencySymbol = '฿',
  isVisible,
}) => {
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(50);

  useEffect(() => {
    if (isVisible) {
      scale.value = withSequence(
        withTiming(1.1, { duration: 200 }),
        withSpring(1, { damping: 8, stiffness: 100 })
      );
      opacity.value = withTiming(1, { duration: 300 });
      translateY.value = withSpring(0, { damping: 8, stiffness: 100 });
    } else {
      scale.value = withTiming(0, { duration: 200 });
      opacity.value = withTiming(0, { duration: 200 });
      translateY.value = withTiming(50, { duration: 200 });
    }
  }, [isVisible]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { translateY: translateY.value },
    ],
    opacity: opacity.value,
  }));

  const tipAmountStyle = useAnimatedStyle(() => ({
    opacity: withDelay(100, withTiming(isVisible ? 1 : 0, { duration: 300 })),
    transform: [
      { translateX: withDelay(100, withTiming(isVisible ? 0 : -20, { duration: 300 })) },
    ],
  }));

  const totalAmountStyle = useAnimatedStyle(() => ({
    opacity: withDelay(200, withTiming(isVisible ? 1 : 0, { duration: 300 })),
    transform: [
      { translateX: withDelay(200, withTiming(isVisible ? 0 : -20, { duration: 300 })) },
    ],
  }));

  const perPersonStyle = useAnimatedStyle(() => ({
    opacity: withDelay(300, withTiming(isVisible ? 1 : 0, { duration: 300 })),
    transform: [
      { translateX: withDelay(300, withTiming(isVisible ? 0 : -20, { duration: 300 })) },
    ],
  }));

  if (!isVisible) return null;

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <Text style={styles.title}>💰 ผลการคำนวณ</Text>
      
      <Animated.View style={[styles.row, tipAmountStyle]}>
        <Text style={styles.label}>ทิป:</Text>
        <Text style={styles.value}>{formatCurrency(tipAmount, currencySymbol)}</Text>
      </Animated.View>
      
      <Animated.View style={[styles.row, totalAmountStyle]}>
        <Text style={styles.label}>ยอดรวม:</Text>
        <Text style={styles.value}>{formatCurrency(totalAmount, currencySymbol)}</Text>
      </Animated.View>
      
      <Animated.View style={[styles.row, styles.highlightedRow, perPersonStyle]}>
        <Text style={styles.highlightedLabel}>ต่อคน:</Text>
        <Text style={styles.highlightedValue}>{formatCurrency(perPersonAmount, currencySymbol)}</Text>
      </Animated.View>
    </Animated.View>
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
