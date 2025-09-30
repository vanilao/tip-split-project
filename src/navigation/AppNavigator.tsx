import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../screens/HomeScreen';
import { CalculatorScreen } from '../screens/CalculatorScreen';
import { InfoScreen } from '../screens/InfoScreen';
import { HistoryScreen } from '../screens/HistoryScreen';
import { UnequalSplitScreen } from '../screens/UnequalSplitScreen';
import { BillScanScreen } from '../screens/BillScanScreen';
import { terminalColors, terminalFonts, ascii } from '../constants/terminalColors';

const Stack = createNativeStackNavigator();

export const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: terminalColors.terminal.veryDark,
            borderBottomWidth: 2,
            borderBottomColor: terminalColors.terminal.primary,
          },
          headerTintColor: terminalColors.terminal.primary,
          headerTitleStyle: {
            fontFamily: terminalFonts.primary,
            fontSize: terminalFonts.sizes.small,
            letterSpacing: 1,
            textShadow: `0 0 8px ${terminalColors.effects.glow}`,
          },
          headerBackTitleStyle: {
            fontFamily: terminalFonts.primary,
            fontSize: terminalFonts.sizes.tiny,
            color: terminalColors.terminal.secondary,
          },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: 'TipSplit',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Calculator"
          component={CalculatorScreen}
          options={{
            title: `${ascii.block.repeat(2)} CALCULATOR MODULE ${ascii.block.repeat(2)}`,
            headerBackTitle: `${ascii.cursor} BACK`,
          }}
        />
        <Stack.Screen
          name="Info"
          component={InfoScreen}
          options={{
            title: `${ascii.block.repeat(2)} DATABASE ACCESS ${ascii.block.repeat(2)}`,
            headerBackTitle: `${ascii.cursor} BACK`,
          }}
        />
        <Stack.Screen
          name="History"
          component={HistoryScreen}
          options={{
            title: `${ascii.block.repeat(2)} HISTORY DATABASE ${ascii.block.repeat(2)}`,
            headerBackTitle: `${ascii.cursor} BACK`,
          }}
        />
        <Stack.Screen
          name="UnequalSplit"
          component={UnequalSplitScreen}
          options={{
            title: `${ascii.block.repeat(2)} UNEQUAL SPLIT ${ascii.block.repeat(2)}`,
            headerBackTitle: `${ascii.cursor} BACK`,
          }}
        />
        <Stack.Screen
          name="BillScan"
          component={BillScanScreen}
          options={{
            title: `${ascii.block.repeat(2)} BILL SCANNER ${ascii.block.repeat(2)}`,
            headerBackTitle: `${ascii.cursor} BACK`,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
