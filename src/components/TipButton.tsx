import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';

interface TipButtonProps {
  percentage: number;
  isSelected: boolean;
  onPress: (percentage: number) => void;
  style?: ViewStyle;
}

export const TipButton: React.FC<TipButtonProps> = ({
  percentage,
  isSelected,
  onPress,
  style,
}) => {
  const buttonStyle = [
    styles.button,
    isSelected && styles.selectedButton,
    style,
  ];

  const textStyle = [
    styles.text,
    isSelected && styles.selectedText,
  ];

  return (
    <TouchableOpacity
      style={buttonStyle}
      onPress={() => onPress(percentage)}
      activeOpacity={0.7}
    >
      <Text style={textStyle}>{percentage}%</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedButton: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  text: {
    fontSize: 16,
    fontWeight: '500',
    color: '#4B5563',
  },
  selectedText: {
    color: '#FFFFFF',
  },
});
