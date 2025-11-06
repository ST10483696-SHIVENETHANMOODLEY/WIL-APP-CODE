import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './_src/navigation/AppNavigator';

const App: React.FC = () => {
  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />
      <AppNavigator />
    </SafeAreaProvider>
  );
};

export default App;



/*<!-- CODE ATTRIBUTION -->
<!-- TITLE: Responsive Navigation Bar Example -->
<!-- AUTHOR: W3Schools Online Web Tutorials -->
<!-- DATE: Accessed on 31 October 2025 -->
<!-- VERSION: Example available on W3Schools Responsive Navigation Bar Tutorial -->
<!-- AVAILABLE: https://www.w3schools.com/howto/howto_js_topnav_responsive.asp -->*/