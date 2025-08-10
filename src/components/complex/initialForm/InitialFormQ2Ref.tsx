import { FC, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { StyleSheet, View, Platform, ScrollView, Pressable } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React from 'react';

import Colors from '@/lib/constants/Colors';
import { Text } from '@/components/ui/CustomText';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import Icon from '@/components/ui/Icon';
import { KeyValueType } from '@/schemas/commonShemas';
import { LocalizationContext } from '@/components/ui/Translations';
import { getZipCodeByZip } from '../../../lib/data/dbQueries';
import type { UserLocation } from '../../../lib/utils/types';
import LawsBox from '../LawsBox';
import useLocalStorage, { StorageSchema } from '@/lib/hooks/useLocalStorage';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useNavigation } from '@react-navigation/native';

const InitialFormQ2Ref = () => {
  const { translations } = useContext(LocalizationContext);
  const [zipCode, setZipCode] = useState('');
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);
  const [zipError, setZipError] = useState<string>('');
  const { saveWithKey, saveStorageData, getStoredData, removeAnswers } = useLocalStorage();
  const mountedRef = useRef(true);
  const navigation = useNavigation();

  // Cleanup al desmontar
  useEffect(() => {
    return () => {
      mountedRef.current = false;
    };
  }, []);

  // ✅ Cargar datos existentes del storage
  useEffect(() => {
    const loadExistingData = async () => {
      try {
        const existingData = await getStoredData();
        if (existingData?.userResponse?.zipCode && mountedRef.current) {
          const savedZipCode = existingData.userResponse.zipCode.toString();
          console.log('📖 [Q2Ref] Cargando zipCode existente:', savedZipCode);
          setZipCode(savedZipCode);
          // Validar el zipCode cargado
          validateZipCode(savedZipCode);
        }
      } catch (error) {
        console.error('❌ [Q2Ref] Error loading data:', error);
      }
    };
    loadExistingData();
  }, []); // ✅ Solo ejecutar una vez al montar

  // Validación de código postal
  const validateZipCode = useCallback(async (zip: string) => {
    if (!mountedRef.current) return;
    
    if (zip.length !== 5) {
      setUserLocation(null);
      setZipError(
        zip.length > 0
          ? translations['enter_a_valid_us_zip_code_(5_digits)']
          : '',
      );
      return;
    }

    try {
      const location = await getZipCodeByZip(zip);

      if (!mountedRef.current) return;

      if (!location) {
        setZipError(translations['enter_a_valid_us_zip_code_(5_digits)']);
        setUserLocation(null);
      } else {
        setUserLocation(location);
        saveWithKey('userLocation', location);
        setZipError('');
      }
    } catch (error) {
      if (!mountedRef.current) return;
      setZipError(translations['enter_a_valid_us_zip_code_(5_digits)']);
      setUserLocation(null);
    }
  }, [translations, saveWithKey, mountedRef]);

  // Efecto para validar código postal
  useEffect(() => {
    const shouldValidate = zipCode.length === 5 && !userLocation;
    if (shouldValidate) {
      validateZipCode(zipCode);
    } else if (zipCode.length < 5) {
      setUserLocation(null);
    }
  }, [zipCode, validateZipCode, userLocation]);

  // Limpiar estado si no hay datos en storage
  useEffect(() => {
    if (!mountedRef.current) return;
    
    const checkStorage = async () => {
      try {
        const value = await AsyncStorage.getItem('euky-storage');
        if (!value) {
          setZipCode('');
          setUserLocation(null);
          setZipError('');
        }
      } catch (error) {
        // Silently handle error
      }
    };
    checkStorage();
  }, []);

  const handleOnChange = useCallback((value: string) => {
    setZipCode(value);
  }, []);

  const isValidZipCode = zipCode.length === 5 && userLocation;

  // ✅ Guardar datos y navegar al siguiente step
  const handleNextClick = useCallback(async () => {
    if (!isValidZipCode) return;

    try {
      console.log('💾 [Q2Ref] Guardando zipCode:', parseInt(zipCode, 10));

      // Obtener datos existentes
      const existingData = await getStoredData();
      
      // Crear nueva estructura de datos
      const newStorageData: StorageSchema = {
        ...existingData,
        userResponse: {
          ...existingData?.userResponse,
          zipCode: parseInt(zipCode, 10),
        },
      };

      // Guardar en storage
      const saveResult = await saveStorageData(newStorageData);
      
      if (saveResult?.result) {
        console.log('✅ [Q2Ref] Guardado exitoso, navegando a Q3');
        navigation.navigate('InitialFormQ3Ref' as never);
      } else {
        console.error('❌ [Q2Ref] Error al guardar');
      }
    } catch (error) {
      console.error('❌ [Q2Ref] Error en handleNextClick:', error);
    }
  }, [zipCode, isValidZipCode, saveStorageData, getStoredData, navigation]);

  const goToPrev = () => {
    navigation.navigate('InitialFormQ1Ref' as never);
  };

  const handleCancel = async () => {
    try {
      console.log('🔄 [Q2Ref] Cancelando formulario y limpiando datos...');
      
      // Limpiar todos los datos del formulario
      const result = await removeAnswers();
      
      if (result.result) {
        console.log('✅ [Q2Ref] Datos limpiados, navegando a welcomeForm');
        navigation.navigate('welcomeForm' as never);
      } else {
        console.error('❌ [Q2Ref] Error al limpiar datos');
        // Navegar de todos modos
        navigation.navigate('welcomePage' as never);
      }
    } catch (error) {
      console.error('❌ [Q2Ref] Error en handleCancel:', error);
      // Navegar de todos modos en caso de error
      navigation.navigate('welcomePage' as never);
    }
  };

  return (
    <View style={styles.container}> 
      <View style={styles.headerContainer}>
        <View style={styles.headerContainerActions}>
          <Pressable
            style={styles.headerContainerActionsButton}
            onPress={goToPrev}>
            <Text style={styles.headerContainerActionsButtonLabel}>
              {'<'} {translations.back_button.toLocaleUpperCase()}
            </Text>
          </Pressable>
          <Pressable
            style={styles.headerContainerActionsButton}
            onPress={handleCancel}>
            <Text style={styles.headerContainerActionsButtonLabel}>
              {translations.cancel.toLocaleUpperCase()}
            </Text>
          </Pressable>
        </View>
        <ProgressBar progress={40} />
      </View>
      <View style={styles.sliderItem}>
        <View style={styles.sliderItemHeader}>
          <Text size={20}>{translations.carenav_question_3}</Text>
        </View>
        <ScrollView>
          <View style={styles.sliderItemBody}>
            <View style={styles.inputContainer}>
              <Input
                value={zipCode}
                onChangeText={handleOnChange}
                placeholder={translations.zip_code}
                keyboardType={
                  Platform.OS === 'android' ? 'numeric' : 'number-pad'
                }
                style={styles.input}
                maxLength={5}
              />
              {zipCode.length > 0 && (
                <Icon
                  name={isValidZipCode ? 'checkmark' : 'info'}
                  size={24}
                  color={isValidZipCode ? 'green' : 'red'}
                  style={styles.icon}
                />
              )}
            </View>

            {zipError && (
              <Text color={Colors.light.errorText} size={12}>
                {zipError}
              </Text>
            )}

            {isValidZipCode && userLocation && (
              <>
                <LawsBox state={userLocation.state_name} fromZipCode={true} />
                <View style={styles.separator} />
              </>
            )}
          </View>
        </ScrollView>

        <View style={styles.sliderItemFooter}>
          <Button disabled={!isValidZipCode} onPress={handleNextClick}>
            <Text color={'white'}>{translations.next.toLocaleUpperCase()}</Text>
          </Button>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingBottom: 24,
    backgroundColor: 'white',
  },
  headerContainer: {
    marginBottom: 20,
  },
  headerContainerActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  headerContainerActionsButton: {
    padding: 12,
  },
  headerContainerActionsButtonLabel: {
    color: Colors.light.primary,
    fontSize: 12,
    fontWeight: 'bold',
  },
  sliderItem: {
    flex: 1,
    justifyContent: 'space-between',
  },
  sliderItemHeader: {},
  sliderItemBody: {
    marginTop: '20%',
    flex: 1,
  },
  sliderItemFooter: {
    gap: 12,
  },
  inputContainer: {
    position: 'relative',
    justifyContent: 'center',
  },
  input: {
    color: 'black',
    paddingRight: 40,
  },
  icon: {
    position: 'absolute',
    right: 10,
    top: '40%',
    transform: [{ translateY: -12 }],
  },
  warningItem: {
    marginVertical: 8,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
  },
  warningIcon: {
    marginTop: 1,
  },
  separator: {
    height: 20,
  },
});

export default InitialFormQ2Ref;
