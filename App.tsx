import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { AppNavigator } from './src/navigation/AppNavigator';
import { LocalizationProvider } from './src/contexts/LocalizationContext';

export default function App() {
  return (
    <LocalizationProvider>
      <AppNavigator />
      <StatusBar style="light" />
    </LocalizationProvider>
  );
}
