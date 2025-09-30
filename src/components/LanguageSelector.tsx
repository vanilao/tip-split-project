import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalization } from '../contexts/LocalizationContext';

export const LanguageSelector: React.FC = () => {
  const { language, setLanguage, t } = useLocalization();

  const languages = [
    { code: 'th' as const, name: 'ไทย', flag: '🇹🇭' },
    { code: 'en' as const, name: 'English', flag: '🇺🇸' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{t('common.language') || 'ภาษา'}</Text>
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
            <Text style={styles.flag}>{lang.flag}</Text>
            <Text style={[
              styles.languageName,
              language === lang.code && styles.selectedLanguageName,
            ]}>
              {lang.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 12,
  },
  languageGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  languageButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: 'center',
    flex: 1,
  },
  selectedLanguageButton: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  flag: {
    fontSize: 20,
    marginBottom: 4,
  },
  languageName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#4B5563',
  },
  selectedLanguageName: {
    color: '#FFFFFF',
  },
});
