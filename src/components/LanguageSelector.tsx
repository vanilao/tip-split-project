import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalization } from '../contexts/LocalizationContext';
import { TerminalText } from './TerminalText';
import { terminalColors, terminalFonts, terminalLayout, ascii } from '../constants/terminalColors';

export const LanguageSelector: React.FC = () => {
  const { language, setLanguage, t } = useLocalization();

  const languages = [
    { code: 'th' as const, name: 'ไทย', flag: '🇹🇭' },
    { code: 'en' as const, name: 'English', flag: '🇺🇸' },
  ];

  return (
    <View style={styles.container}>
      <TerminalText size="small" type="dim" style={styles.label}>
        {ascii.block.repeat(2)} LANGUAGE SELECTION {ascii.block.repeat(2)}
      </TerminalText>
      <View style={styles.languageGrid}>
        {languages.map((lang) => (
          <TouchableOpacity
            key={lang.code}
            style={[
              styles.languageButton,
              language === lang.code && styles.selectedLanguageButton,
            ]}
            onPress={() => setLanguage(lang.code)}
            activeOpacity={0.7}
          >
            <TerminalText size="small" type="dim" style={styles.flag}>
              {lang.flag}
            </TerminalText>
            <TerminalText 
              size="small" 
              type={language === lang.code ? "bright" : "dim"}
              style={styles.languageName}
            >
              {lang.name}
            </TerminalText>
            {language === lang.code && (
              <TerminalText size="tiny" type="success" style={styles.selectedIndicator}>
                {ascii.cursor} SELECTED
              </TerminalText>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: terminalLayout.spacing.lg,
  },
  label: {
    marginBottom: terminalLayout.spacing.sm,
    textAlign: 'center',
  },
  languageGrid: {
    flexDirection: 'row',
    gap: terminalLayout.spacing.sm,
  },
  languageButton: {
    backgroundColor: terminalColors.terminal.veryDark,
    borderWidth: terminalLayout.borders.normal,
    borderColor: terminalColors.terminal.dark,
    paddingHorizontal: terminalLayout.padding.sm,
    paddingVertical: terminalLayout.padding.sm,
    alignItems: 'center',
    flex: 1,
    minHeight: 60,
  },
  selectedLanguageButton: {
    backgroundColor: terminalColors.terminal.dark,
    borderColor: terminalColors.terminal.primary,
    borderWidth: 2,
  },
  flag: {
    marginBottom: terminalLayout.spacing.xs,
  },
  languageName: {
    marginBottom: terminalLayout.spacing.xs,
  },
  selectedIndicator: {
    textAlign: 'center',
  },
});
