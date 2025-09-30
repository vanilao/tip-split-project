import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { terminalColors, ascii, terminalFonts, terminalLayout } from '../constants/terminalColors';

interface TerminalWindowProps {
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  variant?: 'single' | 'double';
}

export const TerminalWindow: React.FC<TerminalWindowProps> = ({
  title,
  children,
  footer,
  variant = 'single'
}) => {
  const borderChars = variant === 'double' ? {
    topLeft: ascii.doubleTopLeft,
    topRight: ascii.doubleTopRight,
    bottomLeft: ascii.doubleBottomLeft,
    bottomRight: ascii.doubleBottomRight,
    horizontal: ascii.doubleHorizontal,
    vertical: ascii.doubleVertical,
  } : {
    topLeft: ascii.topLeft,
    topRight: ascii.topRight,
    bottomLeft: ascii.bottomLeft,
    bottomRight: ascii.bottomRight,
    horizontal: ascii.horizontal,
    vertical: ascii.vertical,
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>
          {ascii.block.repeat(4)} {title} {ascii.block.repeat(4)}
        </Text>
        <View style={styles.headerBorder} />
      </View>
      
      {/* Content */}
      <View style={styles.content}>
        {children}
      </View>
      
      {/* Footer (optional) */}
      {footer && (
        <View style={styles.footer}>
          {footer}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: terminalColors.terminal.bg,
    borderWidth: terminalLayout.borders.normal,
    borderColor: terminalColors.terminal.primary,
    marginVertical: terminalLayout.spacing.md,
  },
  header: {
    backgroundColor: terminalColors.terminal.veryDark,
    paddingVertical: terminalLayout.spacing.sm,
    paddingHorizontal: terminalLayout.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: terminalColors.terminal.primary,
  },
  headerText: {
    color: terminalColors.terminal.primary,
    fontFamily: terminalFonts.primary,
    fontSize: terminalFonts.sizes.small,
    textAlign: 'center',
    letterSpacing: 2,
    textShadow: `0 0 8px ${terminalColors.effects.glow}`,
  },
  headerBorder: {
    height: 1,
    backgroundColor: terminalColors.terminal.primary,
    marginTop: terminalLayout.spacing.xs,
  },
  content: {
    padding: terminalLayout.padding.section,
    minHeight: 0, // Allow content to shrink
  },
  footer: {
    backgroundColor: terminalColors.terminal.veryDark,
    paddingVertical: terminalLayout.spacing.sm,
    paddingHorizontal: terminalLayout.spacing.md,
    borderTopWidth: 1,
    borderTopColor: terminalColors.terminal.primary,
  },
});
