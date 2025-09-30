import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { TerminalLayout } from '../components/TerminalLayout';
import { TerminalWindow } from '../components/TerminalWindow';
import { TerminalText } from '../components/TerminalText';
import { tippingGuide } from '../constants/countries';
import { terminalColors, ascii, terminalFonts, terminalLayout } from '../constants/terminalColors';

interface InfoScreenProps {
  navigation: any;
}

export const InfoScreen: React.FC<InfoScreenProps> = ({ navigation }) => {
  return (
    <TerminalLayout statusText="DATABASE ACCESS">
      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={true}
        bounces={true}
      >
        <TerminalWindow title="TIPPING PROTOCOL DATABASE" variant="double">
          <TerminalText size="h3" glow>
            VAULT-TEC CULTURAL DATABASE v2.1
          </TerminalText>

          <View style={styles.databaseInfo}>
            <TerminalText size="small" type="dim">
              > ACCESSING VAULT-TEC CULTURAL DATABASE...
            </TerminalText>
            <TerminalText size="small" type="success">
              > STATUS: CONNECTED
            </TerminalText>
            <TerminalText size="small" type="success">
              > LOADING ENTRIES...
            </TerminalText>
          </View>

          <View style={styles.separator} />

          {tippingGuide.map((country, index) => (
            <View key={index} style={styles.countryEntry}>
              <TerminalText size="body" type="bright" glow>
                [REGION: {country.country.toUpperCase()} - CODE: {country.country.substring(0, 2).toUpperCase()}]
              </TerminalText>
              
              <View style={styles.countryInfo}>
                <TerminalText size="small" type="dim">
                  {ascii.bullet} STANDARD TIP: {country.standard}
                </TerminalText>
                <TerminalText size="small" type="dim">
                  {ascii.bullet} SERVICE CHARGE: {country.context.includes('รวม') ? 'Often included' : 'Rarely included'}
                </TerminalText>
                <TerminalText size="small" type="dim">
                  {ascii.bullet} CULTURAL NOTE: {country.notes}
                </TerminalText>
                <TerminalText size="small" type="dim">
                  {ascii.bullet} RECOMMENDATION: {country.context}
                </TerminalText>
              </View>

              {index < tippingGuide.length - 1 && (
                <View style={styles.entrySeparator} />
              )}
            </View>
          ))}

          <View style={styles.separator} />

          <View style={styles.databaseFooter}>
            <TerminalText size="small" type="dim">
              > SCROLL FOR MORE ENTRIES...
            </TerminalText>
            <TerminalText size="small" type="dim">
              > [SPACE] TO CONTINUE | [ESC] TO EXIT
            </TerminalText>
          </View>
        </TerminalWindow>

        <TerminalWindow title="SYSTEM TIPS" variant="single">
          <TerminalText size="small" type="warning" glow>
            {ascii.bullet} CHECK BILL FIRST - Some establishments include service charge
          </TerminalText>
          <TerminalText size="small" type="warning" glow>
            {ascii.bullet} CASH PREFERRED - Some places prefer cash tips
          </TerminalText>
          <TerminalText size="small" type="warning" glow>
            {ascii.bullet} CULTURAL SENSITIVITY - Respect local customs
          </TerminalText>
          <TerminalText size="small" type="warning" glow>
            {ascii.bullet} QUALITY MATTERS - Adjust tip based on service quality
          </TerminalText>
        </TerminalWindow>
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
  databaseInfo: {
    marginVertical: terminalLayout.spacing.md,
  },
  separator: {
    height: 1,
    backgroundColor: terminalColors.terminal.dark,
    marginVertical: terminalLayout.spacing.lg,
  },
  countryEntry: {
    marginVertical: terminalLayout.spacing.md,
  },
  countryInfo: {
    marginLeft: terminalLayout.spacing.md,
    marginTop: terminalLayout.spacing.sm,
  },
  entrySeparator: {
    height: 1,
    backgroundColor: terminalColors.terminal.veryDark,
    marginVertical: terminalLayout.spacing.md,
  },
  databaseFooter: {
    marginTop: terminalLayout.spacing.lg,
    alignItems: 'center',
  },
});
