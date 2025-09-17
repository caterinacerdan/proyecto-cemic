import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from "../cemic/src/AppNavigator"

export default function App() {
  return (
    <NavigationContainer>
      <AppNavigator />
    </NavigationContainer>
  );
}