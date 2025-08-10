import React, { FC, useCallback, useContext, useState, useEffect, useRef } from 'react';
import {
  Image,
  ImageSourcePropType,
  View,
  StyleSheet,
  ScrollView,
  StatusBar,
  Platform,
} from 'react-native';
import {
  NavigationProp,
  ParamListBase,
  useFocusEffect,
} from '@react-navigation/native';
import Colors from '@/lib/constants/Colors';

import { AppHeader } from '@/components/ui/Header';
import { Button } from '@/components/ui/Button';
import { ExpandedText } from '@/components/ui/ExpandedText';
import { Text } from '@/components/ui/CustomText';
import { LocalizationContext } from '@/components/ui/Translations';
import HTMLView from 'react-native-htmlview';

import useLocalStorage, { StorageSchema } from '@/lib/hooks/useLocalStorage';
import { HtmlRenderBySizeFN } from '@/lib/utils/htmlRenderUtils';

const imageUrl: ImageSourcePropType = require('@/assets/images/find_abortion_care_now.png');

type WelcomePageProps = {
  navigation: NavigationProp<ParamListBase>;
};

const WelcomePage: FC<WelcomePageProps> = ({ navigation }) => {
  const { getStoredData, removeAnswers } = useLocalStorage();
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false); // ✅ Cambiar a false por defecto
  const [userFormData, setUserFormData] = useState<StorageSchema['userResponse'] | null>(null);
  const isLoadingRef = useRef(false);
  const hasInitialized = useRef(false); // ✅ Control de inicialización

  const RenderNodeSize16 = HtmlRenderBySizeFN(16, navigation);

  const { translations, initializeAppLanguage } = useContext(LocalizationContext);

  // ✅ Verificar si el formulario está completo
  const isFormComplete = useCallback((formData: StorageSchema['userResponse'] | null): boolean => {
    if (!formData) {
      console.log('🔍 [WelcomePage] No hay datos del formulario');
      return false;
    }

    // ✅ Verificar que todos los campos requeridos estén presentes
    const requiredFields = {
      weeksPregnant: formData.weeksPregnant,
      zipCode: formData.zipCode,
      areMinor: formData.areMinor,
      howFarCanTravel: formData.howFarCanTravel,
      deleteDataOn: formData.deleteDataOn,
    };

    const missingFields = Object.entries(requiredFields)
      .filter(([key, value]) => value === undefined || value === null)
      .map(([key]) => key);

    if (missingFields.length > 0) {
      console.log('🔍 [WelcomePage] Campos faltantes:', missingFields);
      return false;
    }

    console.log('✅ [WelcomePage] Formulario completo:', requiredFields);
    return true;
  }, []);

  // ✅ Limpiar datos incompletos del formulario
  const clearIncompleteFormData = useCallback(async () => {
    try {
      console.log('🧹 [WelcomePage] Limpiando datos incompletos del formulario...');
      const result = await removeAnswers();
      if (result.result) {
        console.log('✅ [WelcomePage] Datos del formulario limpiados exitosamente');
        setUserFormData(null);
      } else {
        console.error('❌ [WelcomePage] Error al limpiar datos del formulario');
      }
    } catch (error) {
      console.error('❌ [WelcomePage] Error al limpiar datos:', error);
    }
  }, [removeAnswers]);

  const handlePress = useCallback((): void => {
    const formComplete = isFormComplete(userFormData);
    
    console.log('🎯 [WelcomePage] Navegando:', {
      formComplete,
      destination: formComplete ? 'providers' : 'InitialFormQ0Ref'
    });
    
    if (formComplete) {
      navigation.navigate('providers');
    } else {
      navigation.navigate('InitialFormQ0Ref');
    }
  }, [userFormData, isFormComplete, navigation]);

  const handleExpand = useCallback((id: number): void => {
    setExpandedId(prevId => (prevId === id ? null : id));
  }, []);

  // ✅ Cargar datos optimizado con caché
  useFocusEffect(
    useCallback(() => {
      const loadUserData = async () => {
        // Evitar múltiples cargas simultáneas
        if (isLoadingRef.current) {
          console.log('⏳ [WelcomePage] Ya está cargando, evitando duplicado');
          return;
        }

        try {
          isLoadingRef.current = true;
          
          // ✅ Solo mostrar loading si es la primera carga y no hay datos
          if (!hasInitialized.current && !userFormData) {
            setIsLoading(true);
          }
          
          console.log('📖 [WelcomePage] Cargando datos del usuario...');
          
          const storedData = await getStoredData();
          const userData = storedData?.userResponse || null;
          
          // ✅ Verificar si el formulario está completo
          const formComplete = isFormComplete(userData);
          
          if (!formComplete && userData) {
            // 🧹 Si el formulario no está completo pero hay datos, limpiarlos
            console.log('🧹 [WelcomePage] Formulario incompleto detectado, limpiando datos...');
            await clearIncompleteFormData();
          } else {
            setUserFormData(userData);
            console.log('📊 [WelcomePage] Datos cargados:', userData);
          }
          
          hasInitialized.current = true; // ✅ Marcar como inicializado
          
        } catch (error) {
          console.error('❌ [WelcomePage] Error loading data:', error);
          setUserFormData(null);
        } finally {
          setIsLoading(false);
          isLoadingRef.current = false;
        }
      };

      loadUserData();
    }, []) // Removido getStoredData de las dependencias para evitar ciclo infinito
  );

  // Inicializar idioma solo una vez
  useEffect(() => {
    initializeAppLanguage();
  }, [initializeAppLanguage]);

  // ✅ Determinar texto del botón basado en si el formulario está completo
  const buttonText = isFormComplete(userFormData) 
    ? translations.see_results_button 
    : translations.carenav_intro_button;

  // ✅ Mostrar indicador de carga solo si realmente está cargando por primera vez
  if (isLoading && !hasInitialized.current) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text>Cargando...</Text>
      </View>
    );
  }

  return (
    <>
      <StatusBar 
        backgroundColor={Colors.black}
        barStyle={Platform.OS === 'ios' ? 'dark-content' : 'light-content'}
      />
      <ScrollView>
        <AppHeader
          navLink="backToNative"
          title={translations.abortion}
          showBookMark={false}
        />
        <View style={styles.container}>
          <View className="flex-row justify-between">
            <Text size={20}>{translations.carenav_intro_header}</Text>
          </View>
          <View style={styles.containerCenter}>
            <Image style={{ width: 216, height: 200 }} source={imageUrl} />
          </View>
          <View>
            <HTMLView
              renderNode={RenderNodeSize16}
              value={`<p>${translations.carenav_intro_body_1}</p>`}
            />
          </View>
        </View>

        {/* Debug info */}
        {__DEV__ && (
          <View style={styles.container}>
            <Text size={12} style={{ color: 'gray' }}>
              Debug: Formulario completo: {isFormComplete(userFormData) ? 'SÍ' : 'NO'}
            </Text>
            {userFormData && (
              <Text size={10} style={{ color: 'gray' }}>
                Datos: {JSON.stringify(userFormData, null, 2)}
              </Text>
            )}
          </View>
        )}

        <View style={styles.container}>
          <Button onPress={handlePress}>
            <Text color={Colors.white}>
              {buttonText}
            </Text>
          </Button>
        </View>

        <View style={styles.container}>
          <Text size={20} style={styles.paragraph}>
            {translations.carenav_intro_body_2}
          </Text>
          <HTMLView
            renderNode={RenderNodeSize16}
            value={`<p>${translations.carenav_intro_body_3}</p>`}
          />
        </View>

        <View>
          <ExpandedText
            style={styles.expandedText}
            label={translations.carenav_intro_lower_level_header_1}
            labelProps={{
              weight: 700,
              color: Colors.light.primary,
            }}
            isExpanded={expandedId === 1}
            onExpand={() => handleExpand(1)}
            icon={{ size: 16 }}>
            <HTMLView
              style={styles.HTMLView}
              renderNode={RenderNodeSize16}
              value={`<p>${translations.carenav_intro_lower_level_body_1}</p>`}
              onLinkPress={url => {
                navigation.navigate('WebViewPage', {
                  url: url,
                });
              }}
            />
          </ExpandedText>

          <ExpandedText
            style={styles.expandedText}
            label={translations.carenav_intro_lower_level_header_2}
            labelProps={{
              weight: 700,
              color: Colors.light.primary,
            }}
            isExpanded={expandedId === 2}
            onExpand={() => handleExpand(2)}
            icon={{ size: 16 }}>
            <HTMLView
              style={styles.HTMLView}
              renderNode={RenderNodeSize16}
              value={`<p>${translations.carenav_intro_lower_level_body_2}</p>`}
              onLinkPress={url =>
                navigation.navigate('WebViewPage', {
                  url: url,
                })
              }
            />
          </ExpandedText>

          <ExpandedText
            style={styles.expandedText}
            label={translations.carenav_intro_lower_level_header_3}
            labelProps={{
              weight: 700,
              color: Colors.light.primary,
            }}
            isExpanded={expandedId === 3}
            onExpand={() => handleExpand(3)}
            icon={{ size: 16 }}>
            <HTMLView
              style={styles.HTMLView}
              renderNode={RenderNodeSize16}
              value={`<p>${translations.carenav_intro_lower_level_body_3}</p>`}
              onLinkPress={url =>
                navigation.navigate('WebViewPage', {
                  url: url,
                })
              }
            />
          </ExpandedText>
        </View>

        <View style={styles.container}>
          <Button onPress={handlePress}>
            <Text color={Colors.white}>
              {buttonText}
            </Text>
          </Button>
        </View>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
  },
  expandedText: {
    padding: 24,
    backgroundColor: Colors.white,
    borderColor: Colors.black,
    borderWidth: 1,
  },
  HTMLView: {
    marginTop: 10,
  },
  paragraph: {
    marginVertical: 6,
  },
  containerCenter: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  underline: {
    textDecorationLine: 'underline',
  },
});

export default WelcomePage;
