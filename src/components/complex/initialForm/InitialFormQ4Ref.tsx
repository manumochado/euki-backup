import { FC, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui/CustomText';
import { Button } from '@/components/ui/Button';
import RadioButtons from '@/components/ui/RadioButtons';
import { OptionType } from '@/components/ui/Select';

import { KeyValueType } from '@/schemas/commonShemas';
import { LocalizationContext } from '@/components/ui/Translations';
import { DropdownComponent, DropdownSchema } from '@/components/ui/DropDown';
import Colors from '@/lib/constants/Colors';
import { useNavigation } from '@react-navigation/native';
import { ProgressBar } from '@/components/ui/ProgressBar';
import useLocalStorage, { StorageSchema } from '@/lib/hooks/useLocalStorage';

const InitialFormQ4Ref = () => {
  const { translations } = useContext(LocalizationContext);
  const navigation = useNavigation();
  const [selectedRadioItem, setSelectedRadioItem] = useState<string>();
  const [finalValue, setFinalValue] = useState<string | DropdownSchema>();
  const { saveStorageData, getStoredData, removeAnswers } = useLocalStorage();
  const mountedRef = useRef(true);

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
        if (existingData?.userResponse?.howFarCanTravel && mountedRef.current) {
          const savedValue = existingData.userResponse.howFarCanTravel;
          console.log('📖 [Q4Ref] Cargando howFarCanTravel existente:', savedValue);
          setFinalValue(savedValue);
          
          // Determinar qué radio button debe estar seleccionado
          if (savedValue.value === '0') {
            setSelectedRadioItem('canNottAll');
          } else if (savedValue.value === '99999') {
            setSelectedRadioItem('anywhereWithinUS');
          } else {
            setSelectedRadioItem('certainDistance');
          }
        }
      } catch (error) {
        console.error('❌ [Q4Ref] Error loading data:', error);
      }
    };
    loadExistingData();
  }, []); // ✅ Solo ejecutar una vez al montar

  const handleOnSelectRadio = useCallback((itemValue: string) => {
    setFinalValue(undefined);
    setSelectedRadioItem(itemValue);
  }, []);

  const handleOnChangeSelect = useCallback((option: DropdownSchema) => {
    setFinalValue(option);
  }, []);

  // ✅ Guardar datos y navegar al siguiente step
  const handleNextClick = useCallback(async () => {
    if (!finalValue) return;

    try {
      let howFarCanTravel: DropdownSchema;

      // Determinar el valor según la selección
      if (finalValue === 'canNottAll') {
        howFarCanTravel = {
          label: 'canNottAll',
          value: '0',
        };
      } else if (finalValue === 'anywhereWithinUS') {
        howFarCanTravel = {
          label: 'anywhereWithinUS', 
          value: '99999',
        };
      } else {
        // Es un DropdownSchema del selector de distancia
        howFarCanTravel = finalValue as DropdownSchema;
      }

      console.log('💾 [Q4Ref] Guardando howFarCanTravel:', howFarCanTravel);

      // Obtener datos existentes
      const existingData = await getStoredData();
      
      // Crear nueva estructura de datos
      const newStorageData: StorageSchema = {
        ...existingData,
        userResponse: {
          ...existingData?.userResponse,
          howFarCanTravel: howFarCanTravel,
        },
      };

      // Guardar en storage
      const saveResult = await saveStorageData(newStorageData);
      
      if (saveResult?.result) {
        console.log('✅ [Q4Ref] Guardado exitoso, navegando a Q5');
        navigation.navigate('InitialFormQ5Ref' as never);
      } else {
        console.error('❌ [Q4Ref] Error al guardar');
      }
    } catch (error) {
      console.error('❌ [Q4Ref] Error en handleNextClick:', error);
    }
  }, [finalValue, saveStorageData, getStoredData, navigation]);

  const goToPrev = () => {
    navigation.navigate('InitialFormQ3Ref' as never);
  };

  const handleCancel = async () => {
    try {
      console.log('🔄 [Q4Ref] Cancelando formulario y limpiando datos...');
      
      // Limpiar todos los datos del formulario
      const result = await removeAnswers();
      
      if (result.result) {
        console.log('✅ [Q4Ref] Datos limpiados, navegando a welcomeForm');
        navigation.navigate('welcomePage' as never);
      } else {
        console.error('❌ [Q4Ref] Error al limpiar datos');
        // Navegar de todos modos
        navigation.navigate('welcomePage' as never);
      }
    } catch (error) {
      console.error('❌ [Q4Ref] Error en handleCancel:', error);
      // Navegar de todos modos en caso de error
      navigation.navigate('welcomePage' as never);
    }
  };

  const optionsSelect = [
    { label: translations.carenav_question_5_distance_25, value: '25' },
    { label: translations.carenav_question_5_distance_50, value: '50' },
    { label: translations.carenav_question_5_distance_100, value: '100' },
    { label: translations.carenav_question_5_distance_250, value: '250' },
    { label: translations.carenav_question_5_distance_500, value: '500' },
  ];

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
        <ProgressBar progress={80} />
      </View>
      <View style={styles.sliderItem}>
        <View style={styles.sliderItemHeader}>
          <Text size={20}>{translations.carenav_quetsion_5}</Text>
                     <Text size={16} className="my-4">
             {translations.carenav_question_5_additional_text}
           </Text>
        </View>
        <View style={styles.sliderItemBody}>
          <View>
            <RadioButtons
              activeItem={selectedRadioItem}
              onSelectItem={(option) => {
                setFinalValue(option);
              }}
              options={[
                {
                  key: 'anywhereWithinUS',
                  label: translations.carenav_question_5_answer_1,
                  value: 'anywhereWithinUS',
                },
              ]}
            />
          </View>
          <View>
            <RadioButtons
              activeItem={selectedRadioItem}
              onSelectItem={handleOnSelectRadio}
              options={[
                {
                  key: 'certainDistance',
                  label: translations.carenav_question_5_answer_2,
                  value: 'certainDistance',
                },
              ]}
            />
            {selectedRadioItem === 'certainDistance' && (
              <DropdownComponent
                                 placeholder="Select distance"
                onChange={handleOnChangeSelect}
                options={optionsSelect}
              />
            )}
          </View>
          <View>
            <RadioButtons
              activeItem={selectedRadioItem}
              onSelectItem={(option) => {
                setFinalValue(option);
              }}
              options={[
                {
                  key: 'canNottAll',
                  label: translations.carenav_question_5_answer_3,
                  value: 'canNottAll',
                },
              ]}
            />
          </View>
        </View>
        <View style={styles.sliderItemFooter}>
          <Button disabled={!finalValue} onPress={handleNextClick}>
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
    marginTop: '30%',
    flex: 1,
  },
  sliderItemFooter: {
    gap: 12,
  },
  paragraph: {
    marginLeft: 30,
    gap: 10,
  },
});

export default InitialFormQ4Ref;
