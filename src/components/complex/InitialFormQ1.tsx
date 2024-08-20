import { FC, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui/CustomText';
import { InfoText } from '@/components/ui/InfoText';
import { Button } from '@/components/ui/Button';
import RadioButtons from '@/components/ui/RadioButtons';
import Select from '@/components/ui/Select';
import DatePicker from '@/components/ui/DatePicker';
import { DateType } from 'react-native-ui-datepicker';
import dayjs from 'dayjs';

type InitialFormQ1Props = {
  handleNext?: () => void;
  onChange?: (value: string) => void;
};

const InitialFormQ1: FC<InitialFormQ1Props> = ({
  handleNext,
}: InitialFormQ1Props) => {
  const [showDataPicker, setShowDataPicker] = useState<boolean>(false);
  const [selectedRadioItem, setSelectedRadioItem] =
    useState<string>('lastTracked');
  const [finalValue, setFinalValue] = useState<string>('');

  const optionsSelect = [
    { label: 'Less than 6 weeks ago', value: '1' },
    { label: '6 - 10 weeks ago', value: '2' },
    { label: '10 - 12 weeks ago', value: '3' },
    { label: 'More than 12 weeks ago', value: '4' },
  ];

  const handleOnSelectRadio = (itemValue: string) => {
    setShowDataPicker(true);
    setSelectedRadioItem(itemValue);
  };

  const handleOnChangeDatePicker = (itemValue: DateType) => {
    setShowDataPicker(false);
    setFinalValue(dayjs(itemValue).format('DD-MM-YYYY'));
  };

  return (
    <View style={styles.sliderItem}>
      <View style={styles.sliderItemHeader}>
        <InfoText
          size={20}
          label="This helps determine how far along you are in your pregnancy.">
          When was the first day of your last period?
        </InfoText>
      </View>
      <View style={styles.sliderItemBody}>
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
                label: 'Last tracked: Jan 24 2023 ',
                value: 'lastTracked',
              },
            ]}
          />
          {selectedRadioItem === 'lastTracked' && (
            <Text style={styles.paragraph} size={14}>
              9 weeks, 1 day pregnant
            </Text>
          )}
        </View>
        <View>
          <RadioButtons
            activeItem={selectedRadioItem}
            onSelectItem={handleOnSelectRadio}
            options={[
              {
                key: 'date',
                label: 'Select date',
                value: 'date',
              },
            ]}
          />
          {selectedRadioItem === 'date' && showDataPicker && (
            <DatePicker
              mode="single"
              onChange={params => {
                handleOnChangeDatePicker(params.date);
              }}
            />
          )}
          {selectedRadioItem === 'date' && (
            <Text style={styles.paragraph} size={14}>
              {finalValue}
            </Text>
          )}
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
          {selectedRadioItem === 'estimate' && (
            <Select options={optionsSelect} />
          )}
          {selectedRadioItem === 'estimate' && (
            <View style={styles.paragraph}>
              <Text size={14}>
                An ultrasound can tell you how far along your pregnancy is,
                which will also determine where you can receive care in your
                state.
              </Text>
              <Text size={14}>
                You can get an ultrasound at a nearby clinic or imaging center.
              </Text>
            </View>
          )}
        </View>
      </View>
      <View style={styles.sliderItemFooter}>
        <Button onPress={handleNext}>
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
    padding: 24,
    paddingTop: 60,
  },
  sliderItemHeader: {},
  sliderItemBody: {
    marginTop: '50%',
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

export default InitialFormQ1;
