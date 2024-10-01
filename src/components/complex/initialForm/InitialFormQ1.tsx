import { FC, useContext, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { DateType } from 'react-native-ui-datepicker';

import dayjs, { Dayjs } from 'dayjs';

import { Text } from '@/components/ui/CustomText';
import { ExpandedText } from '@/components/ui/ExpandedText';
import { Button } from '@/components/ui/Button';
import RadioButtons from '@/components/ui/RadioButtons';
import Select from '@/components/ui/Select';
import DatePicker from '@/components/ui/DatePicker';

import { RootContext } from '@/lib/context/rootContext';
import { calculateGestationalAge } from '@/lib/utils/dateUtils';
import Colors from '@/lib/constants/Colors';
import Icon from '@/components/ui/Icon';

import { KeyValueType } from '@/schemas/commonShemas';
import { YYYYMMDD } from '@/lib/constants/dateConstants';

const PregnantTime = ({ time }: { time: string }): JSX.Element => {
  const pregnantCalculated = calculateGestationalAge(time);
  const weekLabel = pregnantCalculated?.weeks === 1 ? 'week ' : 'weeks ';
  const dayLabel = pregnantCalculated?.days === 1 ? 'day ' : 'days ';
  return (
    <Text style={styles.paragraph} size={14}>
      {pregnantCalculated?.weeks} {weekLabel}
      {pregnantCalculated?.days} {dayLabel}
      pregnant
    </Text>
  );
};

type InitialFormQ1Props = {
  onNextPage?: (stepValue?: KeyValueType) => void;
};

const InitialFormQ1: FC<InitialFormQ1Props> = ({
  onNextPage,
}: InitialFormQ1Props) => {
  const [showDataPicker, setShowDataPicker] = useState<boolean>(false);
  const [selectedRadioItem, setSelectedRadioItem] = useState<string>('');
  const [finalValue, setFinalValue] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<Dayjs>(dayjs());
  const { latestBleedingTracking } = useContext(RootContext);
  const lastTrakedDate = dayjs(latestBleedingTracking);

  const optionsSelect = [
    { label: 'Less than 6 weeks ago', value: '6' },
    { label: '6 - 10 weeks ago', value: '6-10' },
    { label: '10 - 12 weeks ago', value: '10-12' },
    { label: 'More than 12 weeks ago', value: '12' },
  ];

  const handleOnSelectRadio = (itemValue: string) => {
    setFinalValue('');
    setShowDataPicker(true);
    setSelectedRadioItem(itemValue);
  };

  const handleOnChangeDatePicker = (date: DateType) => {
    setShowDataPicker(false);
    setSelectedDate(dayjs(date));
    setFinalValue(dayjs(date).format(YYYYMMDD));
  };

  const handleNextClick = () => {
    onNextPage && onNextPage({ lastPrediod: finalValue });
  };

  return (
    <View style={styles.sliderItem}>
      <View style={styles.sliderItemHeader}>
        <ExpandedText
          isInlineIcon
          icon={{ icon: 'info', iconExpanded: 'info-fill', size: 22 }}
          isAbsoluteContent
          labelProps={{ size: 20, lineHeight: 30 }}
          label="When was the first day of your last period?">
          <Text className="mt-3" size={16}>
            This helps determine how far along you are in your pregnancy.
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
                    label: `Last tracked: ${lastTrakedDate.format(
                      'MMM DD YYYY',
                    )} `,
                    value: lastTrakedDate.format(YYYYMMDD),
                  },
                ]}
              />
              {selectedRadioItem === lastTrakedDate.format(YYYYMMDD) && (
                <PregnantTime time={lastTrakedDate.format(YYYYMMDD)} />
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
                      <Text>Select date</Text>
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
            {selectedRadioItem === 'date' && <PregnantTime time={finalValue} />}
          </View>

          <View>
            <RadioButtons
              activeItem={selectedRadioItem}
              onSelectItem={handleOnSelectRadio}
              options={[
                {
                  key: 'estimate',
                  label: 'Not sure? Make an estimate',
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
                <Select
                  onChange={value => {
                    setFinalValue(value.value);
                  }}
                  options={optionsSelect}
                />
              )}
              {selectedRadioItem === 'estimate' && finalValue && (
                <View className="mt-4" style={styles.paragraph}>
                  <Text size={14}>
                    An ultrasound can tell you how far along your pregnancy is,
                    which will also determine where you can receive care in your
                    state.
                  </Text>
                  <Text size={14}>
                    You can get an ultrasound at a nearby clinic or imaging
                    center.
                  </Text>
                </View>
              )}
            </View>
          </View>
        </View>
      </View>
      <View style={styles.sliderItemFooter}>
        <Button disabled={!finalValue} onPress={handleNextClick}>
          <Text color={'white'}>NEXT</Text>
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  sliderItem: {
    flex: 1,
    justifyContent: 'space-between',
  },
  datePickerContainer: {
    backgroundColor: Colors.white,
  },
  sliderItemHeader: {},
  sliderItemBody: {
    marginTop: '25%',
    flex: 1,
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

export default InitialFormQ1;
