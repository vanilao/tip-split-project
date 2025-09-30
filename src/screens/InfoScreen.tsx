import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { tippingGuide } from '../constants/countries';

interface InfoScreenProps {
  navigation: any;
}

export const InfoScreen: React.FC<InfoScreenProps> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Text style={styles.title}>🌍 ข้อมูลเกี่ยวกับทิป</Text>
        <Text style={styles.subtitle}>มารยาทการให้ทิปในประเทศต่างๆ</Text>
        
        {tippingGuide.map((country, index) => (
          <View key={index} style={styles.countryCard}>
            <View style={styles.countryHeader}>
              <Text style={styles.flag}>{country.flag}</Text>
              <Text style={styles.countryName}>{country.country}</Text>
            </View>
            
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>มาตรฐาน:</Text>
              <Text style={styles.infoValue}>{country.standard}</Text>
            </View>
            
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>หมายเหตุ:</Text>
              <Text style={styles.infoValue}>{country.notes}</Text>
            </View>
            
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>บริบท:</Text>
              <Text style={styles.infoValue}>{country.context}</Text>
            </View>
          </View>
        ))}
        
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            💡 เคล็ดลับ: ตรวจสอบใบเสร็จก่อนให้ทิป เพราะบางร้านอาจรวมค่าบริการแล้ว
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#4B5563',
    textAlign: 'center',
    marginBottom: 32,
  },
  countryCard: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  countryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  flag: {
    fontSize: 24,
    marginRight: 12,
  },
  countryName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
  },
  infoRow: {
    marginBottom: 12,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#4B5563',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    color: '#111827',
    lineHeight: 24,
  },
  footer: {
    marginTop: 24,
    padding: 16,
    backgroundColor: '#EFF6FF',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
  },
  footerText: {
    fontSize: 14,
    color: '#1E40AF',
    lineHeight: 20,
  },
});
