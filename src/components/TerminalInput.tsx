import React, { useState, useEffect } from 'react';
import { TextInput, View, Text, StyleSheet, TextInputProps, ViewStyle } from 'react-native';
import { TerminalText } from './TerminalText';
import { terminalColors, ascii, terminalFonts, terminalLayout } from '../constants/terminalColors';

interface TerminalInputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
  showCursor?: boolean;
  accessibilityLabel?: string;
  accessibilityHint?: string;
}

export const TerminalInput: React.FC<TerminalInputProps> = ({
  label,
  error,
  containerStyle,
  showCursor = true,
  style,
  accessibilityLabel,
  accessibilityHint,
  ...props
}) => {
  const [focused, setFocused] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(true);

  // Cursor blink animation
  useEffect(() => {
    if (showCursor && focused) {
      const interval = setInterval(() => {
        setCursorVisible(v => !v);
      }, 500);
      return () => clearInterval(interval);
    }
  }, [showCursor, focused]);

  const inputStyles = [
    styles.input,
    focused && styles.inputFocused,
    error && styles.inputError,
    style,
  ];

  return (
    <View style={[styles.container, containerStyle]}>
      {label && label.trim() !== '' && <TerminalText style={styles.label}>{label}</TerminalText>}
      <View style={styles.inputContainer}>
        <TextInput
          style={inputStyles}
          placeholderTextColor={terminalColors.terminal.dim}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          accessibilityLabel={accessibilityLabel || label}
          accessibilityHint={accessibilityHint}
          accessibilityState={{ invalid: !!error }}
          {...props}
        />
        {showCursor && focused && ascii.cursor && (
          <TerminalText style={[styles.cursor, { opacity: cursorVisible ? 1 : 0 }]}>
            {ascii.cursor}
          </TerminalText>
        )}
      </View>
      {error && error.trim() !== '' && (
        <TerminalText type="error" style={styles.errorText}>
          {error}
        </TerminalText>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: terminalLayout.spacing.sm,
  },
  label: {
    marginBottom: terminalLayout.spacing.xs,
    fontSize: terminalFonts.sizes.small,
    color: terminalColors.terminal.secondary,
  },
  inputContainer: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: terminalColors.terminal.bgDark,
    borderWidth: terminalLayout.borders.normal,
    borderColor: terminalColors.terminal.dark,
    color: terminalColors.terminal.primary,
    fontFamily: terminalFonts.primary,
    fontSize: terminalFonts.sizes.body,
    paddingVertical: terminalLayout.spacing.md,
    paddingHorizontal: terminalLayout.spacing.md,
    minHeight: terminalLayout.dimensions.inputHeight,
    textAlign: 'center',
  },
  inputFocused: {
    borderColor: terminalColors.terminal.primary,
    textShadow: `0 0 8px ${terminalColors.effects.glow}`,
  },
  inputError: {
    borderColor: terminalColors.accent.error,
  },
  cursor: {
    position: 'absolute',
    right: terminalLayout.spacing.md,
    fontSize: terminalFonts.sizes.body,
    color: terminalColors.terminal.primary,
  },
  errorText: {
    marginTop: terminalLayout.spacing.xs,
    fontSize: terminalFonts.sizes.small,
  },
});
