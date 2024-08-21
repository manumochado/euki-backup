import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { SafeAreaView, StatusBar, useColorScheme } from 'react-native';
import '../global.css';

import WelcomePage from '@/pages/WelcomePage';
import ProvidersPage from '@/pages/ProvidersPage';
import Colors from '@/lib/constants/Colors';

const Stack = createNativeStackNavigator();

const App: React.FC = (): React.JSX.Element => {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="welcome"
          component={WelcomePage}
          options={{
            title: 'Welcome',
            headerShown: false,
          }}
        />
        <Stack.Screen name="Profile" component={ProvidersPage} />
      </Stack.Navigator>
      <SafeAreaView style={{ backgroundColor: Colors.white }}>
        <StatusBar
          barStyle={isDarkMode ? 'light-content' : 'dark-content'}
          backgroundColor={Colors.white}
        />
      </SafeAreaView>
    </NavigationContainer>
  );
};

export default App;
