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

import HomeScreen from '@/pages/WelcomePage';
import ProvidersPage from '@/pages/ProvidersPage';
import ProviderDetailPage from '@/pages/ProviderDetailPage';
import SupportPage from '@/pages/SupportPage';
import SupportDetailPage from '@/pages/SupportDetailPage';

import Colors from '@/lib/constants/Colors';
import { RootContext } from '@/lib/context/rootContext';

const Stack = createNativeStackNavigator<AppRootShema>();

const pagesOption = {
  headerShown: false,
};
type AppProps = {
  latestBleedingTracking: number;
};

const App: React.FC<AppProps> = (props): React.JSX.Element => {
  const { latestBleedingTracking = 0 } = props;
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <QueryClientProvider client={queryClient}>
      <RootContext.Provider
        value={{ latestBleedingTracking: latestBleedingTracking }}>
        <SafeAreaView style={styles.container}>
          <StatusBar
            barStyle={isDarkMode ? 'light-content' : 'dark-content'}
            backgroundColor={Colors.white}
          />
          <NavigationContainer>
            <Stack.Navigator>
              <Stack.Screen
                name="welcome"
                component={HomeScreen}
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
      </RootContext.Provider>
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
