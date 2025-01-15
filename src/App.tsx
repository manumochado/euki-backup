import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { LocalizationProvider } from '@/components/ui/Translations';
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
import WelcomeFormPage from '@/pages/WelcomeFormPage';
import ProvidersPage from '@/pages/ProvidersPage';
import ProviderDetailPage from '@/pages/ProviderDetailPage';
import InfoSectionPage from '@/pages/InfoSectionPage';
import SupportPage from '@/pages/SupportPage';
import SupportDetailPage from '@/pages/SupportDetailPage';
import WebViewPage from '@/pages/WebViewPage';

import Colors from '@/lib/constants/Colors';
import { RootContext } from '@/lib/context/rootContext';

import { useEffect } from 'react';
import useLocalStorage from '@/lib/hooks/useLocalStorage';
import dayjs from 'dayjs';
import { copyDatabaseFile } from '../src/lib/data/dbConfig';
import {
  getWaitingPeriods,
  getPolicyMinors,
  getGestationalLimits,
} from '@/adapters/policyAdapters';
import { Platform } from 'react-native';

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

  const { dataStorage, removeStorage, saveWithKey, getByKey } =
    useLocalStorage();

  useEffect((): void => {
    (async () => {
      if (dataStorage) {
        const deleteDataOn = dataStorage?.userResponse?.deleteDataOn;
        const todayDate = dayjs().format('YYYYMMDD');
        if (deleteDataOn === todayDate) {
          await removeStorage();
        }

        dayjs;
      }
    })();
  }, [dataStorage, removeStorage]);

  useEffect(() => {
    const initializeDatabase = async () => {
      await copyDatabaseFile();
    };

    initializeDatabase();
  }, []);

  useEffect(() => {
    const loadInitialData = async () => {
      if (
        (await getByKey('waitingPeriods')) === undefined ||
        (await getByKey('waitingPeriods')) === null
      ) {
        const waitingPeriods = await getWaitingPeriods();
        await saveWithKey('waitingPeriods', waitingPeriods);
      }

      if (
        (await getByKey('policyMinors')) === undefined ||
        (await getByKey('policyMinors')) === null
      ) {
        const policyMinors = await getPolicyMinors();
        await saveWithKey('policyMinors', policyMinors);
      }

      if (
        (await getByKey('gestationalLimits')) === undefined ||
        (await getByKey('gestationalLimits')) === null
      ) {
        const gestationalLimits = await getGestationalLimits();
        await saveWithKey('gestationalLimits', gestationalLimits);
      }
    };
    loadInitialData();
  }, [getByKey, saveWithKey]);

  return (
    <QueryClientProvider client={queryClient}>
      <RootContext.Provider
        value={{ latestBleedingTracking: latestBleedingTracking }}>
        <LocalizationProvider>
          <SafeAreaView style={styles.container}>
            <StatusBar
              barStyle="dark-content"
              backgroundColor={
                Platform.OS === 'android' ? Colors.black : Colors.white
              }
            />
            <StatusBar
              barStyle={
                Platform.OS === 'ios'
                  ? isDarkMode
                    ? 'light-content'
                    : 'dark-content'
                  : 'light-content'
              }
              backgroundColor={
                Platform.OS === 'ios' ? Colors.white : Colors.black
              }
            />
            <NavigationContainer>
              <Stack.Navigator>
                <Stack.Screen
                  name="InfoSection"
                  component={InfoSectionPage}
                  options={{ ...pagesOption, title: 'Info Section' }}
                />
                <Stack.Screen
                  name="welcome"
                  component={HomeScreen}
                  options={{ ...pagesOption, title: 'Find care' }}
                />
                <Stack.Screen
                  name="welcomeForm"
                  component={WelcomeFormPage}
                  options={{ ...pagesOption, title: 'Form' }}
                />
                <Stack.Screen
                  name="providers"
                  component={ProvidersPage}
                  options={{
                    ...pagesOption,
                    title: 'Providers',
                    animation: 'fade',
                  }}
                />
                <Stack.Screen
                  name="providerDetail"
                  component={ProviderDetailPage}
                  options={{ ...pagesOption, title: 'Provider' }}
                />
                <Stack.Screen
                  name="support"
                  component={SupportPage}
                  options={{
                    ...pagesOption,
                    title: 'Support',
                    animation: 'fade',
                  }}
                />
                <Stack.Screen
                  name="supportDetail"
                  component={SupportDetailPage}
                  options={{ ...pagesOption, title: 'Support Detail' }}
                />
                <Stack.Screen
                  name="WebViewPage"
                  component={WebViewPage}
                  options={{ ...pagesOption, title: 'WebViewPage' }}
                />
              </Stack.Navigator>
            </NavigationContainer>
          </SafeAreaView>
        </LocalizationProvider>
      </RootContext.Provider>
    </QueryClientProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f5f6',
  },
});

export default App;
