import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
const queryClient = new QueryClient();

import {
  SafeAreaView,
  StatusBar,
  useColorScheme,
  StyleSheet,
} from 'react-native';
import '../global.css';

import { AppRootShema } from '@/schemas/appRouterShemas';

import WelcomePage from '@/pages/WelcomePage';
import ProvidersPage from '@/pages/ProvidersPage';
import ProviderDetailPage from '@/pages/ProviderDetailPage';
import SupportPage from '@/pages/SupportPage';
import SupportDetailPage from '@/pages/SupportDetailPage';

import Colors from '@/lib/constants/Colors';

const Stack = createNativeStackNavigator<AppRootShema>();

const pagesOption = {
  headerShown: false,
};

const App: React.FC = (): React.JSX.Element => {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaView style={styles.container}>
        <StatusBar
          barStyle={isDarkMode ? 'light-content' : 'dark-content'}
          backgroundColor={Colors.white}
        />
        <NavigationContainer>
          <Stack.Navigator>
            <Stack.Screen
              name="welcome"
              component={WelcomePage}
              options={{ ...pagesOption, title: 'Find care' }}
            />
            <Stack.Screen
              name="providers"
              component={ProvidersPage}
              options={{ ...pagesOption, title: 'Providers' }}
            />
            <Stack.Screen
              name="providerDetail"
              component={ProviderDetailPage}
              options={{ ...pagesOption, title: 'Provider' }}
            />
            <Stack.Screen
              name="support"
              component={SupportPage}
              options={{ ...pagesOption, title: 'Support' }}
            />
            <Stack.Screen
              name="supportDetail"
              component={SupportDetailPage}
              options={{ ...pagesOption, title: 'Support Detail' }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaView>
    </QueryClientProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
});

export default App;
