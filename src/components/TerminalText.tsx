import React from 'react';
import { Text, StyleSheet, TextStyle } from 'react-native';
import { terminalColors, terminalFonts } from '../constants/terminalColors';

interface TerminalTextProps {
  children: React.ReactNode;
  type?: 'normal' | 'dim' | 'bright' | 'error' | 'warning' | 'success';
  glow?: boolean;
  size?: 'tiny' | 'small' | 'body' | 'h3' | 'h2' | 'h1' | 'display';
  style?: TextStyle;
}

export const TerminalText: React.FC<TerminalTextProps> = ({
  children,
  type = 'normal',
  glow = false,
  size = 'body',
  style,
}) => {
  const textStyles = [
    styles.base,
    styles[type],
    styles[size],
    glow && styles.glow,
    style,
  ];

  return <Text style={textStyles}>{children || ''}</Text>;
};

const styles = StyleSheet.create({
  base: {
    fontFamily: terminalFonts.primary,
    color: terminalColors.terminal.primary,
  },
  normal: {
    color: terminalColors.terminal.primary,
  },
  dim: {
    color: terminalColors.terminal.dim,
  },
  bright: {
    color: terminalColors.terminal.secondary,
  },
  error: {
    color: terminalColors.accent.error,
  },
  warning: {
    color: terminalColors.accent.warning,
  },
  success: {
    color: terminalColors.accent.success,
  },
  glow: {
    textShadow: `0 0 10px ${terminalColors.effects.glow}`,
  },
  tiny: {
    fontSize: terminalFonts.sizes.tiny,
    lineHeight: terminalFonts.sizes.tiny * terminalFonts.lineHeight.tight,
  },
  small: {
    fontSize: terminalFonts.sizes.small,
    lineHeight: terminalFonts.sizes.small * terminalFonts.lineHeight.normal,
  },
  body: {
    fontSize: terminalFonts.sizes.body,
    lineHeight: terminalFonts.sizes.body * terminalFonts.lineHeight.normal,
  },
  h3: {
    fontSize: terminalFonts.sizes.h3,
    lineHeight: terminalFonts.sizes.h3 * terminalFonts.lineHeight.tight,
    fontWeight: '600',
  },
  h2: {
    fontSize: terminalFonts.sizes.h2,
    lineHeight: terminalFonts.sizes.h2 * terminalFonts.lineHeight.tight,
    fontWeight: '600',
  },
  h1: {
    fontSize: terminalFonts.sizes.h1,
    lineHeight: terminalFonts.sizes.h1 * terminalFonts.lineHeight.tight,
    fontWeight: '700',
  },
  display: {
    fontSize: terminalFonts.sizes.display,
    lineHeight: terminalFonts.sizes.display * terminalFonts.lineHeight.tight,
    fontWeight: '700',
  },
});
