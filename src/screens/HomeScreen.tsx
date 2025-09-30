import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { Button } from '../components/Button';
import { useLocalization } from '../contexts/LocalizationContext';
import { LanguageSelector } from '../components/LanguageSelector';

interface HomeScreenProps {
  navigation: any;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { t } = useLocalization();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.emoji}>💸</Text>
          <Text style={styles.title}>{t('home.title')}</Text>
          <Text style={styles.subtitle}>{t('home.subtitle')}</Text>
        </View>
        
        <LanguageSelector />
        
        <View style={styles.buttons}>
          <Button
            title={t('home.startCalculating')}
            onPress={() => navigation.navigate('Calculator')}
            size="large"
            style={styles.primaryButton}
          />
          
          <Button
            title={t('home.unequalSplit')}
            onPress={() => navigation.navigate('UnequalSplit')}
            variant="secondary"
            size="large"
            style={styles.secondaryButton}
          />
          
          <Button
            title={t('home.history')}
            onPress={() => navigation.navigate('History')}
            variant="secondary"
            size="large"
            style={styles.tertiaryButton}
          />
          
          <Button
            title={t('home.tippingInfo')}
            onPress={() => navigation.navigate('Info')}
            variant="secondary"
            size="large"
            style={styles.quaternaryButton}
          />
        </View>
        
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            {t('home.footerText')}
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
  },
  emoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#4B5563',
    textAlign: 'center',
  },
  buttons: {
    width: '100%',
    gap: 12,
  },
  primaryButton: {
    width: '100%',
  },
  secondaryButton: {
    width: '100%',
  },
  tertiaryButton: {
    width: '100%',
  },
  quaternaryButton: {
    width: '100%',
  },
  footer: {
    marginTop: 48,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});
