import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { StrictMode } from 'react';
import { SafeAreaView, StatusBar, useColorScheme } from 'react-native';
import { Colors } from 'react-native/Libraries/NewAppScreen';
import '../global.css';

import HomeScreen from '@/pages/HomePage';
import ProfileScreen from '@/pages/ProfileScreen';

const Stack = createNativeStackNavigator();

const App: React.FC = (): React.JSX.Element => {
  const isDarkMode = useColorScheme() === 'dark';

  const backgroundStyle = {
    backgroundColor: isDarkMode ? Colors.darker : Colors.lighter,
  };

  return (
    <StrictMode>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="/"
            component={HomeScreen}
            options={{
              title: 'Welcome',
              headerShown: false,
            }}
          />
          <Stack.Screen name="Profile" component={ProfileScreen} />
        </Stack.Navigator>
        <SafeAreaView style={backgroundStyle}>
          <StatusBar
            barStyle={isDarkMode ? 'light-content' : 'dark-content'}
            backgroundColor={backgroundStyle.backgroundColor}
          />
        </SafeAreaView>
      </NavigationContainer>
    </StrictMode>
  );
};

export default App;
