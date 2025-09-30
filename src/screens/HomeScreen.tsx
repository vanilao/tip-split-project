import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { TerminalLayout } from '../components/TerminalLayout';
import { TerminalWindow } from '../components/TerminalWindow';
import { TerminalButton } from '../components/TerminalButton';
import { TerminalText } from '../components/TerminalText';
import { BootSequence } from '../components/CRTEffects';
import { useLocalization } from '../contexts/LocalizationContext';
import { LanguageSelector } from '../components/LanguageSelector';
import { terminalColors, ascii, terminalFonts, terminalLayout } from '../constants/terminalColors';

interface HomeScreenProps {
  navigation: any;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { t } = useLocalization();
  const [showBootSequence, setShowBootSequence] = useState(true);
  const [currentTime] = useState(new Date().toLocaleTimeString('en-US', { 
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  }));

  const handleBootComplete = () => {
    setShowBootSequence(false);
  };

  if (showBootSequence) {
    return (
      <BootSequence onComplete={handleBootComplete} />
    );
  }

  return (
    <TerminalLayout statusText="OPERATIONAL">
      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={true}
        bounces={true}
      >
        <View style={styles.systemInfo}>
          <TerminalText size="small" type="dim">
            > SYSTEM INITIALIZED
          </TerminalText>
          <TerminalText size="small" type="dim">
            > USER: VAULT_DWELLER
          </TerminalText>
          <TerminalText size="small" type="dim">
            > LOCATION: VAULT 101
          </TerminalText>
          <TerminalText size="small" type="dim">
            > DATE: 2287-09-30
          </TerminalText>
        </View>

        <View style={styles.separator} />

        <TerminalText size="h2" glow>
          MAIN MENU - SELECT OPTION:
        </TerminalText>

        <View style={styles.menuContainer}>
          <TerminalWindow title="BILL CALCULATOR" variant="single">
            <TerminalText type="dim" size="small">
              Split bills with precision
            </TerminalText>
            <TerminalButton
              title="[1] ► BILL CALCULATOR"
              onPress={() => navigation.navigate('Calculator')}
              icon="[1]"
              style={styles.menuButton}
            />
          </TerminalWindow>

          <TerminalWindow title="TIPPING PROTOCOLS" variant="single">
            <TerminalText type="dim" size="small">
              Cultural tipping database
            </TerminalText>
            <TerminalButton
              title="[2] ► TIP PROTOCOLS"
              onPress={() => navigation.navigate('Info')}
              icon="[2]"
              variant="secondary"
              style={styles.menuButton}
            />
          </TerminalWindow>

          <TerminalWindow title="HISTORY MODULE" variant="single">
            <TerminalText type="dim" size="small">
              Access calculation history
            </TerminalText>
            <TerminalButton
              title="[3] ► HISTORY"
              onPress={() => navigation.navigate('History')}
              icon="[3]"
              variant="secondary"
              style={styles.menuButton}
            />
          </TerminalWindow>

          <TerminalWindow title="UNEQUAL SPLIT" variant="single">
            <TerminalText type="dim" size="small">
              Custom amount per person
            </TerminalText>
            <TerminalButton
              title="[4] ► UNEQUAL SPLIT"
              onPress={() => navigation.navigate('UnequalSplit')}
              icon="[4]"
              variant="secondary"
              style={styles.menuButton}
            />
          </TerminalWindow>
        </View>

        <View style={styles.inputPrompt}>
          <TerminalText size="body">
            > AWAITING INPUT {ascii.cursor}
          </TerminalText>
        </View>

        <View style={styles.separator} />

        <LanguageSelector />
      </ScrollView>
    </TerminalLayout>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: terminalColors.terminal.bg,
  },
  content: {
    padding: terminalLayout.padding.section,
    flexGrow: 1,
  },
  systemInfo: {
    marginBottom: terminalLayout.spacing.lg,
  },
  separator: {
    height: 1,
    backgroundColor: terminalColors.terminal.dark,
    marginVertical: terminalLayout.spacing.lg,
  },
  menuContainer: {
    gap: terminalLayout.spacing.md,
    marginBottom: terminalLayout.spacing.xl,
  },
  menuButton: {
    marginTop: terminalLayout.spacing.sm,
  },
  inputPrompt: {
    alignItems: 'center',
    marginVertical: terminalLayout.spacing.lg,
  },
});
