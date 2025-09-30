import React, { useState } from 'react';
import { Pressable, StyleSheet, ViewStyle } from 'react-native';
import { TerminalText } from './TerminalText';
import { terminalColors, ascii, terminalFonts, terminalLayout } from '../constants/terminalColors';

interface TerminalButtonProps {
  title: string;
  onPress: () => void;
  icon?: string;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
  style?: ViewStyle;
  accessibilityLabel?: string;
  accessibilityHint?: string;
}

export const TerminalButton: React.FC<TerminalButtonProps> = ({
  title,
  onPress,
  icon,
  variant = 'primary',
  disabled = false,
  style,
  accessibilityLabel,
  accessibilityHint,
}) => {
  const [pressed, setPressed] = useState(false);

  const buttonStyles = [
    styles.button,
    styles[variant],
    pressed && styles.pressed,
    disabled && styles.disabled,
    style,
  ];

  const textStyles = [
    pressed && styles.textPressed,
    disabled && styles.textDisabled,
  ];

  return (
    <Pressable
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      onPress={onPress}
      disabled={disabled}
      style={buttonStyles}
      accessibilityLabel={accessibilityLabel || title}
      accessibilityHint={accessibilityHint}
      accessibilityRole="button"
    >
      <TerminalText style={textStyles}>
        {icon && `${icon} `}{title}
      </TerminalText>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    borderWidth: terminalLayout.borders.normal,
    borderColor: terminalColors.terminal.primary,
    backgroundColor: 'transparent',
    paddingVertical: terminalLayout.spacing.md,
    paddingHorizontal: terminalLayout.spacing.lg,
    marginVertical: terminalLayout.spacing.sm,
    minHeight: terminalLayout.dimensions.buttonHeight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primary: {
    borderColor: terminalColors.terminal.primary,
  },
  secondary: {
    borderColor: terminalColors.terminal.dim,
  },
  danger: {
    borderColor: terminalColors.accent.error,
  },
  pressed: {
    backgroundColor: terminalColors.terminal.primary,
    borderColor: terminalColors.terminal.primary,
  },
  disabled: {
    borderColor: terminalColors.terminal.veryDark,
    opacity: 0.5,
  },
  textPressed: {
    color: terminalColors.terminal.bgDark,
  },
  textDisabled: {
    color: terminalColors.terminal.veryDark,
  },
});
