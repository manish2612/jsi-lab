import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import our modular screens!
import HomeScreen from './src/screens/HomeScreen/HomeScreen';
import Module1Screen from './src/screens/Module1Screen/Module1Screen';
import Module2Screen from './src/screens/Module2Screen/Module2Screen';
import Module3Screen from './src/screens/Module3Screen/Module3Screen';

// Navigation Stack initialization
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar barStyle="light-content" backgroundColor="#0F172A" />
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#0F172A',
          },
          headerTintColor: '#F8FAFC',
          headerTitleStyle: {
            fontWeight: '800',
            fontSize: 20,
          },
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'JSI Academy' }}
        />
        <Stack.Screen 
          name="Module1" 
          component={Module1Screen} 
          options={{ title: 'Module 1: Setup' }}
        />
        <Stack.Screen 
          name="Module2" 
          component={Module2Screen} 
          options={{ title: 'Module 2: Primitives' }}
        />
        <Stack.Screen 
          name="Module3" 
          component={Module3Screen} 
          options={{ title: 'Module 3: Complex Types' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
