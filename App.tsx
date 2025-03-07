import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  StatusBar,
  Text,
  useColorScheme,
} from 'react-native';
import { Provider } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import store from './src/store';
import StackNavigator from './src/navigation/StackNav';
import Toast from './src/components/ToastNotificaton';
import ErrorBoundary from './src/ErrorBoundry/ErrorBoundry';

function App(): React.JSX.Element {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <NavigationContainer>
          <AppWrapper />
        </NavigationContainer>
      </Provider>
    </ErrorBoundary>
  );
}

function AppWrapper() {
  const isDarkMode = useColorScheme() === 'dark';
  const backgroundStyle = {
    backgroundColor: isDarkMode ? "rgb(23 23 23)" : "white",
    flex: 1,
  };

  return (
    <SafeAreaView style={backgroundStyle}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor="transparent"
        translucent={true}
      />
      <StackNavigator />
      <Toast />
    </SafeAreaView>
  );
}

export default App;
