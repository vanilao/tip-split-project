import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { TerminalText } from './TerminalText';
import { ScanlineOverlay, FlickerEffect } from './CRTEffects';
import { terminalColors, ascii, terminalFonts, terminalLayout } from '../constants/terminalColors';

interface TerminalLayoutProps {
  children: React.ReactNode;
  showHeader?: boolean;
  showFooter?: boolean;
  statusText?: string;
}

export const TerminalLayout: React.FC<TerminalLayoutProps> = ({
  children,
  showHeader = true,
  showFooter = true,
  statusText = 'READY',
}) => {
  const currentTime = new Date().toLocaleTimeString('en-US', { 
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  return (
    <SafeAreaView style={styles.container}>
      <FlickerEffect>
        {showHeader && (
          <View style={styles.header}>
            <Text style={styles.headerText}>
              {ascii.block.repeat(4)} ROBCO INDUSTRIES TERMLINK {ascii.block.repeat(4)}
            </Text>
            <Text style={styles.headerSubtext}>
              {ascii.block.repeat(4)} TIPSPLIT v1.0 BETA {ascii.block.repeat(4)}
            </Text>
            <View style={styles.headerBorder} />
          </View>
        )}

        <View style={styles.content}>
          {children}
        </View>

        {showFooter && (
          <View style={styles.footer}>
            <TerminalText size="small" type="dim">
              STATUS: {statusText} | POWER: 100% | V1.0.0 | TIME: {currentTime}
            </TerminalText>
          </View>
        )}
      </FlickerEffect>
      
      <ScanlineOverlay />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: terminalColors.terminal.bgDark,
  },
  header: {
    backgroundColor: terminalColors.terminal.veryDark,
    paddingVertical: terminalLayout.spacing.md,
    paddingHorizontal: terminalLayout.spacing.lg,
    borderBottomWidth: 2,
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
  headerSubtext: {
    color: terminalColors.terminal.secondary,
    fontFamily: terminalFonts.primary,
    fontSize: terminalFonts.sizes.tiny,
    textAlign: 'center',
    letterSpacing: 1,
    marginTop: terminalLayout.spacing.xs,
  },
  headerBorder: {
    height: 2,
    backgroundColor: terminalColors.terminal.primary,
    marginTop: terminalLayout.spacing.sm,
  },
  content: {
    flex: 1,
    backgroundColor: terminalColors.terminal.bg,
  },
  footer: {
    backgroundColor: terminalColors.terminal.veryDark,
    paddingVertical: terminalLayout.spacing.sm,
    paddingHorizontal: terminalLayout.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: terminalColors.terminal.dark,
  },
});
