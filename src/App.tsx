import React from 'react';
import { NavigationContainer, createNavigationContainerRef } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { LocalizationProvider } from '@/components/ui/Translations';
import {
  SafeAreaView,
  StatusBar,
  useColorScheme,
  StyleSheet,
  Platform,
  View,
} from 'react-native';
import '../global.css';

import { AppRootShema } from '@/schemas/appRouterShemas';
import HomeScreen from '@/pages/WelcomePage';
import WelcomeFormPage from '@/pages/WelcomeFormPage';
import CustomTabBar from '@/components/ui/CustomTabBar';
import ProvidersPage from '@/pages/ProvidersPage';
import ProviderDetailPage from '@/pages/ProviderDetailPage';
import InfoSectionPage from '@/pages/InfoSectionPage';
import SupportPage from '@/pages/SupportPage';
import SupportDetailPage from '@/pages/SupportDetailPage';
import WebViewPage from '@/pages/WebViewPage';
import Colors from '@/lib/constants/Colors';
import { RootContext } from '@/lib/context/rootContext';
import { useEffect, useCallback, useState } from 'react';
import useLocalStorage from '@/lib/hooks/useLocalStorage';
import dayjs from 'dayjs';
import { copyDatabaseFile } from '../src/lib/data/dbConfig';
import {
  getWaitingPeriods,
  getPolicyMinors,
  getGestationalLimits,
} from '@/adapters/policyAdapters';
import MenstruationPage from '@/pages/MenstruationPage';
import MenstruationPeriodsPage from '@/pages/MenstruationPeriodsPage';
import MenstruationSectionPage from '@/pages/MenstruationSectionPage';
import ComingSoonPage from '@/pages/ComingSoonPage';
import MenstrualProductsPage from '@/pages/MenstrualProductsPage';
import MenstrualProductDetailPage from '@/pages/MenstrualProductDetailPage';
import ContraceptionPage from '@/pages/ContraceptionPage';
import ContraceptionMethodsPage from '@/pages/ContraceptionMethodsPage';
import ContraceptionComingSoonPage from '@/pages/ContraceptionComingSoonPage';
import ContraceptionInfoPage from '@/pages/ContraceptionInfoPage';
import ContraceptionMethodDetailPage from '@/pages/ContraceptionMethodDetailPage';
import { color } from 'react-native-elements/dist/helpers';
import ExpandableSectionPage from '@/pages/ExpandableSectionPage';
import SectionDetailPage from '@/pages/SectionDetailPage';
import ContraceptionSectionPage from '@/pages/ContraceptionSectionPage';
import STIGridPage from '@/pages/STIGridPage';
import STIDetailPage from '@/pages/STIDetailPage';
import { ScreenInfoPage } from '@/pages/ScreenInfoPage';
import HelloWorldPage from './pages/HelloWorldPage';
import AbortionSectionPage from './pages/AbortionSectionPage';
import AbortionTypesPage from './pages/AbortionTypesPage';
import MedinfoPage from './pages/MedinfoPage';
import MedinfoDetail from './pages/MedinfoPageDeatil';
import MediClinicPage from './pages/MediClinicPage';
import MediClinicPageDetail from './pages/MediClinicPageDetatil';
import MenstruationSurvey from './pages/menstruation_survey';
import { BookmarksPage } from '@/pages/BookmarksPage';
import InfoSectionSearchPage from '@/pages/InfoSectionSearchPage';
import InitialFormQ0Ref from './components/complex/initialForm/InitialFormQ0Ref';
import InitialFormQ1Ref from './components/complex/initialForm/InitialFormQ1Ref';
import InitialFormQ2Ref from './components/complex/initialForm/InitialFormQ2Ref';
import InitialFormQ3Ref from './components/complex/initialForm/InitialFormQ3Ref';
import InitialFormQ4Ref from './components/complex/initialForm/InitialFormQ4Ref';
import InitialFormQ5Ref from './components/complex/initialForm/InitialFormQ5Ref';
import WelcomePage from '@/pages/WelcomePage';

const Stack = createNativeStackNavigator<AppRootShema>();
const queryClient = new QueryClient();
const navigationRef = createNavigationContainerRef();

const pagesOption = {
  headerShown: false,
};

type AppProps = {
  latestBleedingTracking: number;
};

const MenstrualCycleScreen = () => <MenstruationSectionPage type="menstrual_cycle" />;
const MenarquiaScreen = () => <MenstruationSectionPage type="menarquia" />;
const MenopausiaScreen = () => <MenstruationSectionPage type="menopausia" />;

const SymptomManagementScreen = () => <MenstruationSectionPage type="symptom_management" />;

const MenstruationDisordersScreen = () => <MenstruationSectionPage type="menstruation_related_disorders" />;

const MenstruationFAQsScreen = () => <MenstruationSectionPage type="menstruation_faqs" />;

const ResourcesScreen = () => <MenstruationSectionPage type="resources" />;

const App: React.FC<AppProps> = (props): React.JSX.Element => {
  const { latestBleedingTracking = 0 } = props;
  const isDarkMode = useColorScheme() === 'dark';
  const [currentScreen, setCurrentScreen] = useState<string>('');

  const { dataStorage, removeStorage, saveWithKey, getByKey } = useLocalStorage();

  useEffect(() => {
    (async () => {
      if (dataStorage) {
        const deleteDataOn = dataStorage?.userResponse?.deleteDataOn;
        const todayDate = dayjs().format('YYYYMMDD');
        if (deleteDataOn === todayDate) {
          await removeStorage();
        }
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
      try {
        // ✅ Realizar todas las consultas en paralelo para reducir tiempo de carga
        const [waitingPeriods, policyMinors, gestationalLimits] = await Promise.all([
          getByKey('waitingPeriods'),
          getByKey('policyMinors'),
          getByKey('gestationalLimits')
        ]);

        // ✅ Solo cargar datos que falten
        const loadPromises: Promise<void>[] = [];

        if (waitingPeriods === undefined || waitingPeriods === null) {
          loadPromises.push(
            getWaitingPeriods().then(data => saveWithKey('waitingPeriods', data))
          );
        }

        if (policyMinors === undefined || policyMinors === null) {
          loadPromises.push(
            getPolicyMinors().then(data => saveWithKey('policyMinors', data))
          );
        }

        if (gestationalLimits === undefined || gestationalLimits === null) {
          loadPromises.push(
            getGestationalLimits().then(data => saveWithKey('gestationalLimits', data))
          );
        }

        // ✅ Ejecutar todas las cargas en paralelo
        if (loadPromises.length > 0) {
          console.log('📡 [App] Cargando datos iniciales faltantes...');
          await Promise.all(loadPromises);
          console.log('✅ [App] Datos iniciales cargados');
        } else {
          console.log('✅ [App] Todos los datos iniciales ya están disponibles');
        }
      } catch (error) {
        console.error('❌ [App] Error loading initial data:', error);
      }
    };
    
    // loadInitialData();
  }, [getByKey, saveWithKey]);

  const getStatusBarStyle = useCallback(() => {
    if (Platform.OS === 'ios') {
      return  'dark-content';
    }
    if (Platform.OS === 'android') {
      return 'light-content';
    }
    return 'light-content';
  }, [isDarkMode]);

  const getStatusBarBackgroundColor = useCallback(() => {
    if (Platform.OS === 'ios') {
      return '#ff0000';
    }else{
      return 'black';
    }
  }, [currentScreen]);

  useEffect(() => {
    if (navigationRef.isReady()) {
      const route = navigationRef.getCurrentRoute();
      setCurrentScreen(route?.name || '');
    }
  }, [navigationRef.isReady()]);

  return (
    <>
      <StatusBar
        barStyle={getStatusBarStyle()}
        backgroundColor={getStatusBarBackgroundColor()}
      />
      <QueryClientProvider client={queryClient}>
        <RootContext.Provider value={{ latestBleedingTracking }}>
          <LocalizationProvider>
            <SafeAreaView style={{ 
              flex: 1, 
              backgroundColor: '#f1f7f6'
            }}>
              <NavigationContainer
                ref={navigationRef}
                onStateChange={() => {
                  if (navigationRef.isReady()) {
                    const route = navigationRef.getCurrentRoute();
                    setCurrentScreen(route?.name || '');
                    console.log('Current Screen:', route?.name);
                  }
                }}
              >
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
                    name="Bookmarks"
                    component={BookmarksPage}
                    options={{ ...pagesOption, title: 'Bookmarks' }}
                  />
                
                  <Stack.Screen
                    name="welcomeForm"
                    component={WelcomeFormPage}
                    options={{ ...pagesOption, title: 'Form' }}
                  />
                  <Stack.Screen
                    name="providers"
                    component={ProvidersPage}
                    options={{ ...pagesOption, title: 'Providers', animation: 'fade' }}
                  />
                  <Stack.Screen
                    name="AbortionSection"
                    component={AbortionSectionPage}
                    options={{ ...pagesOption, title: 'Abortion Section' }}
                  />
                  <Stack.Screen
                    name="providerDetail"
                    component={ProviderDetailPage}
                    options={{ ...pagesOption, title: 'Provider' }}
                  />
                  <Stack.Screen
                    name="support"
                    component={SupportPage}
                    options={{ ...pagesOption, title: 'Support', animation: 'fade' }}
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
                  <Stack.Screen
                    name="Menstruation"
                    component={MenstruationPage}
                    options={{ ...pagesOption, title: 'Menstruación' }}
                  />
                  <Stack.Screen
                    name="MenstrualCycle"
                    component={MenstrualCycleScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="MenstruationPeriods"
                    component={MenstruationPeriodsPage}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="Menarquia"
                    component={MenarquiaScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="Menopausia"
                    component={MenopausiaScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="ComingSoon"
                    component={ComingSoonPage}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="MenstrualProducts"
                    component={MenstrualProductsPage}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="MenstrualProductDetail"
                    component={MenstrualProductDetailPage}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="SymptomManagement"
                    component={SymptomManagementScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="MenstruationRelatedDisorders"
                    component={MenstruationDisordersScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="MenstruationFAQs"
                    component={MenstruationFAQsScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="Resources"
                    component={ResourcesScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="Contraception"
                    component={ContraceptionPage}
                    options={{ ...pagesOption, title: 'Anticonceptivos' }}
                  />
                  <Stack.Screen
                    name="ContraceptionMethods"
                    component={ContraceptionMethodsPage}
                    options={{ ...pagesOption, title: 'Métodos Anticonceptivos' }}
                  />
                  <Stack.Screen
                    name="ContraceptionComingSoon"
                    component={ContraceptionComingSoonPage}
                    options={{ ...pagesOption, title: 'Próximamente' }}
                  />
                  <Stack.Screen
                    name="ContraceptionInfo"
                    component={ContraceptionInfoPage}
                    options={{ ...pagesOption, title: 'Información sobre métodos' }}
                  />
                  <Stack.Screen
                    name="ContraceptionMethodDetail"
                    component={ContraceptionMethodDetailPage}
                    options={{ ...pagesOption, title: 'Detalle del método' }}
                  />
                  <Stack.Screen
                    name="SectionDetail"
                    component={SectionDetailPage}
                    options={{ ...pagesOption, title: 'Información' }}
                  />
                  <Stack.Screen
                    name="ContraceptionSection"
                    component={ContraceptionSectionPage}
                    options={{
                      headerShown: false
                    }}
                  />
                  <Stack.Screen
                    name="STIGrid"
                    component={STIGridPage}
                    options={{
                      headerShown: false
                    }}
                  />
                  <Stack.Screen
                    name="STIDetail"
                    component={STIDetailPage}
                    options={{
                      headerShown: false
                    }}
                  />
                  <Stack.Screen
                    name="ScreenInfo"
                    component={ScreenInfoPage}
                    options={{
                      headerShown: false
                    }}
                  />
                  <Stack.Screen
                    name="HelloWorld"
                    component={HelloWorldPage}
                    options={{
                      headerShown: false
                    }}
                  />
                  <Stack.Screen
                    name="AbortionTypes"
                    component={AbortionTypesPage}
                    options={{
                      headerShown: false
                    }}
                  />
                  <Stack.Screen
                    name="Medinfo"
                    component={MedinfoPage}
                    options={{
                      headerShown: false
                    }}
                  />
                  <Stack.Screen
                    name="MedinfoDetail"
                    component={MedinfoDetail}
                    options={{
                      headerShown: false
                    }}
                  />
                  <Stack.Screen
                    name="MediClinicPage"
                    component={MediClinicPage}
                    options={{
                      headerShown: false
                    }}
                  />
                  <Stack.Screen
                    name="MediClinicPageDetail"
                    component={MediClinicPageDetail}
                    options={{
                      headerShown: false
                    }}
                  />
                  <Stack.Screen
                    name="MenstruationSurvey"
                    component={MenstruationSurvey}
                    options={{
                      headerShown: false
                    }}
                  />
                  <Stack.Screen
                    name="InfoSectionSearchPage"
                    component={InfoSectionSearchPage}
                    options={{ headerShown: false, title: 'Buscar' }}
                  />
                  <Stack.Screen
                    name="InitialFormQ0Ref"
                    component={InitialFormQ0Ref}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="InitialFormQ1Ref"
                    component={InitialFormQ1Ref}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="InitialFormQ2Ref"
                    component={InitialFormQ2Ref}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="InitialFormQ3Ref"
                    component={InitialFormQ3Ref}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="InitialFormQ4Ref"
                    component={InitialFormQ4Ref}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="InitialFormQ5Ref"
                    component={InitialFormQ5Ref}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="welcomePage"
                    component={WelcomePage}
                    options={{ headerShown: false }}
                  />
                </Stack.Navigator>
                <CustomTabBar activeTab="info" />
              </NavigationContainer>
            </SafeAreaView>
          </LocalizationProvider>
        </RootContext.Provider>
      </QueryClientProvider>
    </>
  );
};

export default App;
