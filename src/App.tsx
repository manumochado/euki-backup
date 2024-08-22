import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import {
  SafeAreaView,
  StatusBar,
  useColorScheme,
  StyleSheet,
} from 'react-native';
import '../global.css';

import WelcomePage from '@/pages/WelcomePage';
import ProvidersPage from '@/pages/ProvidersPage';
import Colors from '@/lib/constants/Colors';

const Stack = createNativeStackNavigator();

const App: React.FC = (): React.JSX.Element => {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={Colors.white}
      />
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="providers" component={ProvidersPage} />
          <Stack.Screen
            name="welcome"
            component={WelcomePage}
            options={{
              headerShown: false,
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
});

export default App;
