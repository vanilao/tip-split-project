import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../screens/HomeScreen';
import { CalculatorScreen } from '../screens/CalculatorScreen';
import { InfoScreen } from '../screens/InfoScreen';
import { HistoryScreen } from '../screens/HistoryScreen';
import { UnequalSplitScreen } from '../screens/UnequalSplitScreen';
import { BillScanScreen } from '../screens/BillScanScreen';

const Stack = createNativeStackNavigator();

export const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#3B82F6',
          },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: {
            fontWeight: '600',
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
            title: 'คำนวณทิป',
            headerBackTitle: 'กลับ',
          }}
        />
        <Stack.Screen
          name="Info"
          component={InfoScreen}
          options={{
            title: 'ข้อมูลทิป',
            headerBackTitle: 'กลับ',
          }}
        />
        <Stack.Screen
          name="History"
          component={HistoryScreen}
          options={{
            title: 'ประวัติการคำนวณ',
            headerBackTitle: 'กลับ',
          }}
        />
        <Stack.Screen
          name="UnequalSplit"
          component={UnequalSplitScreen}
          options={{
            title: 'แบ่งบิลไม่เท่ากัน',
            headerBackTitle: 'กลับ',
          }}
        />
        <Stack.Screen
          name="BillScan"
          component={BillScanScreen}
          options={{
            title: 'สแกนบิล',
            headerBackTitle: 'กลับ',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
