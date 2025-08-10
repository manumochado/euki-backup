import { FC, useContext, useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { DateType } from 'react-native-ui-datepicker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React from 'react';

import dayjs, { Dayjs } from 'dayjs';

import Colors from '@/lib/constants/Colors';
import { YYYYMMDD } from '@/lib/constants/dateConstants';
import { StorageSchema } from '@/lib/hooks/useLocalStorage';

import { Text } from '@/components/ui/CustomText';
import { ExpandedText } from '@/components/ui/ExpandedText';
import { Button } from '@/components/ui/Button';
import RadioButtons from '@/components/ui/RadioButtons';
import DatePicker from '@/components/ui/DatePicker';
import Icon from '@/components/ui/Icon';

import { calculateGestationalAge } from '@/lib/utils/dateUtils';
import { RootContext } from '@/lib/context/rootContext';
import { LocalizationContext } from '@/components/ui/Translations';

import { KeyValueType } from '@/schemas/commonShemas';
import { DropdownComponent } from '@/components/ui/DropDown';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useNavigation } from '@react-navigation/native';
import useLocalStorage from '@/lib/hooks/useLocalStorage';

// ✅ Memoizar PregnantTime para evitar re-renders
const PregnantTime = React.memo(({
  time,
  translations,
}: {
  time: string;
  translations: any;
}): JSX.Element | null => {
  const pregnantCalculated = useMemo(() => calculateGestationalAge(time), [time]);
  
  if (!pregnantCalculated) return null;

  const keySingle = '[x]_weeks__[x]_day_pregnant';
  const keyPlural = '[x]_weeks__[x]_days_pregnant';
  const translationsKey = pregnantCalculated.days === 1 ? keySingle : keyPlural;
  
  let langs: string = translations.formatString(
    translations[translationsKey],
    {
      weeks: pregnantCalculated.weeks,
      days: pregnantCalculated.days,
    },
  );
  
  if (pregnantCalculated.weeks === 1) {
    langs = langs.replace('semanas', 'semana');
    langs = langs.replace('weeks', 'week');
  }
  
  return (
    <Text style={styles.paragraph} size={14}>
      {langs}
    </Text>
  );
});

const InitialFormQ1Ref = () => {
  const [showDataPicker, setShowDataPicker] = useState<boolean>(false);
  const [selectedRadioItem, setSelectedRadioItem] = useState<string>('');
  const [finalValue, setFinalValue] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<Dayjs>(dayjs());
  const mountedRef = useRef(true);

  const { latestBleedingTracking } = useContext(RootContext);
  const { translations } = useContext(LocalizationContext);
  const navigation = useNavigation();
  const { saveStorageData, getStoredData, removeAnswers } = useLocalStorage();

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
        if (existingData?.userResponse?.weeksPregnant && mountedRef.current) {
          console.log('📖 [Q1Ref] Cargando datos existentes:', existingData.userResponse.weeksPregnant);
          setFinalValue(existingData.userResponse.weeksPregnant);
          setSelectedRadioItem('loaded'); // Indicar que hay datos cargados
        }
      } catch (error) {
        console.error('❌ [Q1Ref] Error loading data:', error);
      }
    };
    loadExistingData();
  }, []); // ✅ Solo ejecutar una vez al montar

  // Limpiar estado si no hay datos en storage
  useEffect(() => {
    if (!mountedRef.current) return;
    
    const checkStorage = async () => {
      try {
        const value = await AsyncStorage.getItem('euky-storage');
        if (!value) {
          setSelectedRadioItem('');
          setFinalValue('');
          setSelectedDate(dayjs());
          setShowDataPicker(false);
        }
      } catch (error) {
        console.error('❌ Error checking storage:', error);
      }
    };
    checkStorage();
  }, []);

  // ✅ Handlers optimizados con useCallback
  const handleOnSelectRadio = useCallback((itemValue: string) => {
    setFinalValue('');
    setShowDataPicker(true);
    setSelectedRadioItem(itemValue);
  }, []);

  const handleOnSelectRadioWithValue = useCallback((itemValue: string) => {
    setFinalValue(itemValue);
    setSelectedRadioItem(itemValue);
  }, []);

  const handleOnChangeDatePicker = useCallback((params: { date: DateType }) => {
    setShowDataPicker(false);
    setSelectedDate(dayjs(params.date));
    setFinalValue(dayjs(params.date).format(YYYYMMDD));
  }, []);

  const handleDropdownChange = useCallback((value: any) => {
    setFinalValue(value.value);
  }, []);

  // ✅ Guardar datos y navegar al siguiente step
  const handleNextClick = useCallback(async () => {
    if (!finalValue) return;

    try {
      // Calcular weeksPregnant
      const weeksPregnant = calculateGestationalAge(finalValue)?.weeks ?? finalValue;
      
      console.log('💾 [Q1Ref] Guardando weeksPregnant:', String(weeksPregnant));

      // Obtener datos existentes
      const existingData = await getStoredData();
      
      // Crear nueva estructura de datos
      const newStorageData: StorageSchema = {
        ...existingData,
        userResponse: {
          ...existingData?.userResponse,
          weeksPregnant: String(weeksPregnant),
        },
      };

      // Guardar en storage
      const saveResult = await saveStorageData(newStorageData);
      
      if (saveResult?.result) {
        console.log('✅ [Q1Ref] Guardado exitoso, navegando a Q2');
        navigation.navigate('InitialFormQ2Ref' as never);
      } else {
        console.error('❌ [Q1Ref] Error al guardar');
      }
    } catch (error) {
      console.error('❌ [Q1Ref] Error en handleNextClick:', error);
    }
  }, [finalValue, saveStorageData, getStoredData, navigation]);

  const goToPrev = () => {
    navigation.navigate('InitialFormQ0Ref' as never);
  };

  const handleCancel = useCallback(async () => {
    try {
      console.log('🔄 [Q1Ref] Cancelando formulario y limpiando datos...');
      
      // Limpiar todos los datos del formulario
      const result = await removeAnswers();
      
      if (result.result) {
        console.log('✅ [Q1Ref] Datos limpiados, navegando a welcomeForm');
        navigation.navigate('welcomePage' as never);
      } else {
        console.error('❌ [Q1Ref] Error al limpiar datos');
        // Navegar de todos modos
        navigation.navigate('welcomePage' as never);
      }
    } catch (error) {
      console.error('❌ [Q1Ref] Error en handleCancel:', error);
      // Navegar de todos modos en caso de error
      navigation.navigate('welcomePage' as never);
    }
  }, [removeAnswers, navigation]);

  // ✅ Memoizar valores computados
  const lastTrakedDate = useMemo(() => dayjs(latestBleedingTracking), [latestBleedingTracking]);

  const optionsSelect = useMemo(() => [
    { label: translations.less_than_6_wks, value: '6' },
    { label: translations['6_to_10_wks'], value: '10' },
    { label: translations['10_to_12_wks'], value: '12' },
    { label: translations.more_than_12_wks, value: '1000' },
  ], [translations]);

  // ✅ Memoizar opciones de radio buttons para evitar recreaciones
  const lastTrackedOption = useMemo(() => ({
    key: 'lastTracked',
    label: `${translations.last_tracked_date} ${lastTrakedDate.format('MMM DD YYYY')} `,
    value: lastTrakedDate.format(YYYYMMDD),
  }), [translations.last_tracked_date, lastTrakedDate]);

  const dateOptionLabel = useMemo(() => (
    <View className="items-center flex-row gap-2">
      <Text>{translations.carenav_question_2_answer_2}</Text>
      <Icon size={20} color={Colors.light.primary} name="calendar" />
    </View>
  ), [translations.carenav_question_2_answer_2]);

  const dateOption = useMemo(() => ({
    key: 'date',
    label: dateOptionLabel,
    value: 'date',
  }), [dateOptionLabel]);

  const estimateOption = useMemo(() => ({
    key: 'estimate',
    label: translations.carenav_question_2_answer_3,
    value: 'estimate',
  }), [translations.carenav_question_2_answer_3]);

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <View style={styles.headerContainerActions}>
          <Pressable
            style={styles.headerContainerActionsButton}
            onPress={goToPrev}>
            
          </Pressable>
          <Pressable
            style={styles.headerContainerActionsButton}
            onPress={handleCancel}>
            <Text style={styles.headerContainerActionsButtonLabel}>
              {translations.cancel.toLocaleUpperCase()}
            </Text>
          </Pressable>
        </View>
        <ProgressBar progress={20} />
      </View>
    
      <View style={styles.sliderItem}>
        <View style={styles.sliderItemHeader}>
          <ExpandedText
            isInlineIcon
            icon={{ icon: 'info', iconExpanded: 'info-fill', size: 22 }}
            labelProps={{ size: 20, lineHeight: 30 }}
            label={translations.carenav_question_2}>
            <Text className="mt-3" size={16}>
              {translations.carenav_question_2_tool_tip}
            </Text>
          </ExpandedText>
        </View>
        <View style={styles.sliderItemBody}>
          <View style={styles.sliderItemBodyContent}>
            {latestBleedingTracking !== 0 && (
              <View>
                <RadioButtons
                  activeItem={selectedRadioItem}
                  onSelectItem={handleOnSelectRadioWithValue}
                  options={[lastTrackedOption]}
                />
                {selectedRadioItem === lastTrakedDate.format(YYYYMMDD) && (
                  <PregnantTime
                    translations={translations}
                    time={lastTrakedDate.format(YYYYMMDD)}
                  />
                )}
              </View>
            )}

            <View>
              <RadioButtons
                activeItem={selectedRadioItem}
                onSelectItem={handleOnSelectRadio}
                options={[dateOption]}
              />
              {selectedRadioItem === 'date' && (
                <PregnantTime translations={translations} time={finalValue} />
              )}
            </View>

            <View>
              <RadioButtons
                activeItem={selectedRadioItem}
                onSelectItem={handleOnSelectRadio}
                options={[estimateOption]}
              />
            </View>

            <View>
              <View style={styles.datePickerContainer}>
                {selectedRadioItem === 'date' && showDataPicker && (
                  <View style={styles.datePickerContainer}>
                    <DatePicker
                      date={selectedDate}
                      mode="single"
                      maxDate={dayjs()}
                      onChange={handleOnChangeDatePicker}
                    />
                  </View>
                )}
              </View>

              <View>
                {selectedRadioItem === 'estimate' && (
                  <DropdownComponent
                    placeholder={translations.select_range}
                    onChange={handleDropdownChange}
                    options={optionsSelect}
                  />
                )}
                {selectedRadioItem === 'estimate' && finalValue && (
                  <View className="mt-4" style={styles.paragraph}>
                    <Text size={14}>{translations.confirm_ga}</Text>
                  </View>
                )}
              </View>
            </View>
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
  datePickerContainer: {
    backgroundColor: Colors.white,
  },
  sliderItemHeader: {
    flex: 1,
  },
  sliderItemBody: {
    flex: 3,
  },
  sliderItemBodyContent: {
    position: 'relative',
  },
  sliderItemFooter: {
    gap: 12,
  },
  paragraph: {
    marginLeft: 30,
    gap: 10,
  },
});

export default InitialFormQ1Ref;
