import { FC, useContext, useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { StyleSheet, View, Platform } from 'react-native';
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

const PregnantTime = ({
  time,
  translations,
}: {
  time: string;
  translations: any;
}): JSX.Element | null => {
  const pregnantCalculated = calculateGestationalAge(time);
  const keySingle = '[x]_weeks__[x]_day_pregnant';
  const keyPlural = '[x]_weeks__[x]_days_pregnant';
  if (pregnantCalculated) {
    const translationsKey =
      pregnantCalculated.days === 1 ? keySingle : keyPlural;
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
  } else {
    return null;
  }
};

type InitialFormQ1Props = {
  onNextPage?: (stepValue?: KeyValueType) => void;
  formResponses?: StorageSchema['userResponse'];
};

const InitialFormQ1: FC<InitialFormQ1Props> = React.memo(({
  onNextPage,
}: InitialFormQ1Props) => {
  const [showDataPicker, setShowDataPicker] = useState<boolean>(false);
  const [selectedRadioItem, setSelectedRadioItem] = useState<string>('');
  const [finalValue, setFinalValue] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<Dayjs>(dayjs());
  const mountedRef = useRef(true);

  const { latestBleedingTracking } = useContext(RootContext);
  const { translations } = useContext(LocalizationContext);

  // Cleanup al desmontar
  useEffect(() => {
    return () => {
      mountedRef.current = false;
    };
  }, []);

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

  const handleOnSelectRadio = useCallback((itemValue: string) => {
    setFinalValue('');
    setShowDataPicker(true);
    setSelectedRadioItem(itemValue);
  }, []);

  const handleOnChangeDatePicker = useCallback((date: DateType) => {
    setShowDataPicker(false);
    setSelectedDate(dayjs(date));
    setFinalValue(dayjs(date).format(YYYYMMDD));
  }, []);

  const handleNextClick = useCallback(() => {
    const weeksPregnant =
      calculateGestationalAge(finalValue)?.weeks ?? finalValue;
    onNextPage &&
      onNextPage({
        weeksPregnant: String(weeksPregnant),
      });
  }, [finalValue, onNextPage]);

  const lastTrakedDate = useMemo(() => dayjs(latestBleedingTracking), [latestBleedingTracking]);

  const optionsSelect = useMemo(() => [
    { label: translations.less_than_6_wks, value: '6' },
    { label: translations['6_to_10_wks'], value: '10' },
    { label: translations['10_to_12_wks'], value: '12' },
    { label: translations.more_than_12_wks, value: '1000' },
  ], [translations]);

  return (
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
                onSelectItem={value => {
                  handleOnSelectRadio(value);
                  setFinalValue(value);
                }}
                options={[
                  {
                    key: 'lastTracked',
                    label: `${
                      translations.last_tracked_date
                    } ${lastTrakedDate.format('MMM DD YYYY')} `,
                    value: lastTrakedDate.format(YYYYMMDD),
                  },
                ]}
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
              options={[
                {
                  key: 'date',
                  label: (
                    <View className="items-center flex-row gap-2">
                      <Text>{translations.carenav_question_2_answer_2}</Text>
                      <Icon
                        size={20}
                        color={Colors.light.primary}
                        name="calendar"
                      />
                    </View>
                  ),
                  value: 'date',
                },
              ]}
            />
            {selectedRadioItem === 'date' && (
              <PregnantTime translations={translations} time={finalValue} />
            )}
          </View>

          <View>
            <RadioButtons
              activeItem={selectedRadioItem}
              onSelectItem={handleOnSelectRadio}
              options={[
                {
                  key: 'estimate',
                  label: translations.carenav_question_2_answer_3,
                  value: 'estimate',
                },
              ]}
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
                    onChange={params => handleOnChangeDatePicker(params.date)}
                  />
                </View>
              )}
            </View>

            <View>
              {selectedRadioItem === 'estimate' && (
                <DropdownComponent
                  placeholder={translations.select_range}
                  onChange={value => {
                    setFinalValue(value.value);
                  }}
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
  );
}, (prevProps, nextProps) => {
  // Solo re-renderizar si las props realmente cambiaron
  return prevProps.onNextPage === nextProps.onNextPage;
});

const styles = StyleSheet.create({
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
    marginTop: Platform.OS === 'ios' ? -40 : 0,
  },
  sliderItemBodyContent: {
    position: 'relative',
  },
  sliderItemFooter: {
    marginBottom: Platform.OS === 'android' ? 60 : 0,
    gap: 12,
  },
  paragraph: {
    marginLeft: 30,
    gap: 10,
  },
});

export default InitialFormQ1;
