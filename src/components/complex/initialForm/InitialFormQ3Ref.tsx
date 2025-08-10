import { FC, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui/CustomText';
import { ExpandedText } from '@/components/ui/ExpandedText';
import { Button } from '@/components/ui/Button';
import RadioButtons from '@/components/ui/RadioButtons';

import { KeyValueType } from '@/schemas/commonShemas';
import { LocalizationContext } from '@/components/ui/Translations';
import Colors from '@/lib/constants/Colors';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useNavigation } from '@react-navigation/native';
import useLocalStorage, { StorageSchema } from '@/lib/hooks/useLocalStorage';

const InitialFormQ3Ref = () => {
  const { translations } = useContext(LocalizationContext);
  const [finalValue, setFinalValue] = useState<string | undefined>();
  const navigation = useNavigation();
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
        if (existingData?.userResponse?.areMinor !== undefined && mountedRef.current) {
          const savedValue = existingData.userResponse.areMinor ? 'yes' : 'no';
          console.log('📖 [Q3Ref] Cargando areMinor existente:', savedValue);
          setFinalValue(savedValue);
        }
      } catch (error) {
        console.error('❌ [Q3Ref] Error loading data:', error);
      }
    };
    loadExistingData();
  }, []); // ✅ Solo ejecutar una vez al montar

  const handleOnSelectRadio = useCallback((itemValue: string) => {
    setFinalValue(itemValue);
  }, []);

  // ✅ Guardar datos y navegar al siguiente step
  const handleNextClick = useCallback(async () => {
    if (!finalValue) return;

    try {
      const areMinor = finalValue === 'yes';
      console.log('💾 [Q3Ref] Guardando areMinor:', areMinor);

      // Obtener datos existentes
      const existingData = await getStoredData();
      
      // Crear nueva estructura de datos
      const newStorageData: StorageSchema = {
        ...existingData,
        userResponse: {
          ...existingData?.userResponse,
          areMinor: areMinor,
        },
      };

      // Guardar en storage
      const saveResult = await saveStorageData(newStorageData);
      
      if (saveResult?.result) {
        console.log('✅ [Q3Ref] Guardado exitoso, navegando a Q4');
        navigation.navigate('InitialFormQ4Ref' as never);
      } else {
        console.error('❌ [Q3Ref] Error al guardar');
      }
    } catch (error) {
      console.error('❌ [Q3Ref] Error en handleNextClick:', error);
    }
  }, [finalValue, saveStorageData, getStoredData, navigation]);

  const goToPrev = () => {
    navigation.navigate('InitialFormQ2Ref' as never);
  };

  const handleCancel = async () => {
    try {
      console.log('🔄 [Q3Ref] Cancelando formulario y limpiando datos...');
      
      // Limpiar todos los datos del formulario
      const result = await removeAnswers();
      
      if (result.result) {
        console.log('✅ [Q3Ref] Datos limpiados, navegando a welcomeForm');
        navigation.navigate('welcomePage' as never);
      } else {
        console.error('❌ [Q3Ref] Error al limpiar datos');
        // Navegar de todos modos
        navigation.navigate('welcomePage' as never);
      }
    } catch (error) {
      console.error('❌ [Q3Ref] Error en handleCancel:', error);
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
        <ProgressBar progress={60} />
      </View>
      <View style={styles.sliderItem}>
        <View style={styles.sliderItemHeader}>
          <ExpandedText
            isInlineIcon
            icon={{ icon: 'info', iconExpanded: 'info-fill', size: 20 }}
            labelProps={{ size: 20, lineHeight: 30 }}
            label={translations.carenav_question_4}>
            <Text className="mt-3" size={16}>
              {translations.carenav_question_4_tool_tip}
            </Text>
          </ExpandedText>
        </View>
        <View style={styles.sliderItemBody}>
          <View>
            <RadioButtons
              activeItem={finalValue}
              onSelectItem={handleOnSelectRadio}
              options={[
                {
                  key: 'yes',
                  label: translations.carenav_question_4_answer_1,
                  value: 'yes',
                },
                {
                  key: 'no',
                  label: translations.carenav_question_4_answer_2,
                  value: 'no',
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
  sliderItemHeader: {
    flex: 1,
  },
  sliderItemBody: {
    flex: 2,
  },
  sliderItemFooter: {
    gap: 12,
  },
  paragraph: {
    marginLeft: 30,
    gap: 10,
  },
});

export default InitialFormQ3Ref;
