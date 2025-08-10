import { FC, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui/CustomText';
import { Button } from '@/components/ui/Button';
import { SliderButton } from '@/components/ui/SliderButton';

import dayjs from 'dayjs';
import Colors from '@/lib/constants/Colors';
import { KeyValueType } from '@/schemas/commonShemas';
import { YYYYMMDD } from '@/lib/constants/dateConstants';
import { LocalizationContext } from '@/components/ui/Translations';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useNavigation } from '@react-navigation/native';
import useLocalStorage, { StorageSchema } from '@/lib/hooks/useLocalStorage';

const InitialFormQ5Ref = () => {
  const { translations } = useContext(LocalizationContext);
  const navigation = useNavigation();
  const [finalValue, setFinalValue] = useState<number>(14);
  const { saveStorageData, getStoredData, removeAnswers } = useLocalStorage();
  const mountedRef = useRef(true);
  
  const todayDate = dayjs();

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
        if (existingData?.userResponse?.deleteDataOn && mountedRef.current) {
          // Calcular cuántos días desde hoy hasta la fecha guardada
          const savedDate = dayjs(existingData.userResponse.deleteDataOn);
          const daysFromNow = savedDate.diff(todayDate, 'days');
          console.log('📖 [Q5Ref] Cargando deleteDataOn existente, días desde hoy:', daysFromNow);
          setFinalValue(daysFromNow > 0 ? daysFromNow : 14);
        }
      } catch (error) {
        console.error('❌ [Q5Ref] Error loading data:', error);
      }
    };
    loadExistingData();
  }, []); // ✅ Solo ejecutar una vez al montar

  const onValueChange = useCallback((value: Array<number>) => {
    const [slideValue] = value;
    setFinalValue(slideValue);
  }, []);

  // ✅ Finalizar formulario y navegar a providers
  const handleFinishButton = useCallback(async () => {
    try {
      const finalValueFormat = todayDate.add(finalValue, 'd').format(YYYYMMDD);
      console.log('💾 [Q5Ref] Guardando deleteDataOn:', finalValueFormat);

      // Obtener datos existentes
      const existingData = await getStoredData();
      
      // Crear estructura final de datos
      const finalStorageData: StorageSchema = {
        ...existingData,
        userResponse: {
          ...existingData?.userResponse,
          deleteDataOn: finalValueFormat,
        },
        filters: {
          ...existingData?.filters,
          providerDistance: existingData?.userResponse?.howFarCanTravel,
        },
      };

      console.log('🏁 [Q5Ref] Finalizando formulario completo:', finalStorageData);

      // Guardar datos finales
      const saveResult = await saveStorageData(finalStorageData);
      
      if (saveResult?.result) {
        console.log('✅ [Q5Ref] Formulario completado exitosamente, navegando a providers');
        navigation.navigate('providers' as never);
      } else {
        console.error('❌ [Q5Ref] Error al finalizar formulario');
      }
    } catch (error) {
      console.error('❌ [Q5Ref] Error en handleFinishButton:', error);
    }
  }, [finalValue, todayDate, saveStorageData, getStoredData, navigation]);

  const goToPrev = () => {
    navigation.navigate('InitialFormQ4Ref' as never);
  };

  const handleCancel = async () => {
    try {
      console.log('🔄 [Q5Ref] Cancelando formulario y limpiando datos...');
      
      // Limpiar todos los datos del formulario
      const result = await removeAnswers();
      
      if (result.result) {
        console.log('✅ [Q5Ref] Datos limpiados, navegando a welcomeForm');
        navigation.navigate('welcomePage' as never);
      } else {
        console.error('❌ [Q5Ref] Error al limpiar datos');
        // Navegar de todos modos
        navigation.navigate('welcomePage' as never);
      }
    } catch (error) {
      console.error('❌ [Q5Ref] Error en handleCancel:', error);
      // Navegar de todos modos en caso de error
      navigation.navigate('welcomePage' as never);
    }
  };

  const amountLabel = finalValue < 7 ? finalValue : Math.floor(finalValue / 7);
  const pluralLabel = amountLabel === 1 ? '' : 's';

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
        <ProgressBar progress={100} />
      </View>
      <View style={styles.sliderItem}>
        <View style={styles.sliderItemHeader}>
          <Text size={20}>{translations.carenav_delete_results_header}</Text>
                     <Text size={16} className="my-4">
             {translations.carenav_delete_results_copy}
           </Text>
        </View>
        <View style={styles.sliderItemBody}>
          <View>
            <Text style={[styles.bold, styles.weeks]}>
              {amountLabel}{' '}
              {finalValue < 7 ? `Day${pluralLabel}` : `Week${pluralLabel}`}
            </Text>
            <SliderButton
              onValueChange={onValueChange}
              value={finalValue}
              step={finalValue <= 7 ? 1 : 7}
              minimumValue={1}
              maximumValue={42}
            />
            <Text size={12} style={styles.weeks}>
              {todayDate.add(finalValue, 'd').format('MMM DD YYYY')}
            </Text>
          </View>
        </View>
        <View style={styles.sliderItemFooter}>
          <Button onPress={handleFinishButton}>
            <Text color={Colors.white}>
              {translations.filter_show_results_button.toLocaleUpperCase()}
            </Text>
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
    marginTop: '40%',
    flex: 1,
  },
  sliderItemFooter: {
    gap: 12,
  },
  paragraph: {
    marginTop: 12,
  },
  bold: {
    fontWeight: 500,
  },
  weeks: {
    textAlign: 'center',
  },
});

export default InitialFormQ5Ref;
