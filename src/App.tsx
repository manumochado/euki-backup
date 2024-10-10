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
import SupportPage from '@/pages/SupportPage';
import SupportDetailPage from '@/pages/SupportDetailPage';

import Colors from '@/lib/constants/Colors';
import { RootContext } from '@/lib/context/rootContext';

import { useEffect } from 'react';
import useLocalStorage from '@/lib/hooks/useLocalStorage';
import dayjs from 'dayjs';
import { copyDatabaseFile } from '../src/lib/data/dbConfig';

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

  const { dataStorage, removeStorage } = useLocalStorage();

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
      try {
        await copyDatabaseFile(); // Solo copiar al inicio si es necesario
        console.log('Base de datos copiada si fue necesario');
      } catch (error) {
        console.error('Error al copiar la base de datos:', error);
      }
    };

    initializeDatabase(); // Llamar cuando la app inicia
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <RootContext.Provider
        value={{ latestBleedingTracking: latestBleedingTracking }}>
        <LocalizationProvider>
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
    backgroundColor: Colors.white,
  },
});

export default App;
