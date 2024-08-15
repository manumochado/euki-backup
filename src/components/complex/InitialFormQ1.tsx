import { FC, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui/CustomText';
import { Button } from '@/components/ui/Button';
import RadioButtons from '@/components/ui/RadioButtons';
import Select from '@/components/ui/Select';
import DatePicker from '@/components/ui/DatePicker';

type InitialFormQ1Props = {
  handleNext?: () => void;
};

const InitialFormQ1: FC<InitialFormQ1Props> = ({
  handleNext,
}: InitialFormQ1Props) => {
  const [selectedItem, setSelectedItem] = useState('lastTracked');

  const optionsSelect = [
    { label: 'Less than 6 weeks ago', value: '1' },
    { label: '6 - 10 weeks ago', value: '2' },
    { label: '10 - 12 weeks ago', value: '3' },
    { label: 'More than 12 weeks ago', value: '4' },
  ];

  const handleSelect = (itemValue: string) => {
    setSelectedItem(itemValue);
  };

  return (
    <View style={styles.sliderItem}>
      <View style={styles.sliderItemHeader}>
        <Text size={20}>When was the first day of your last period?</Text>
      </View>
      <View style={styles.sliderItemBody}>
        <RadioButtons
          activeItem={selectedItem}
          onSelectItem={handleSelect}
          options={[
            {
              key: 'lastTracked',
              label: 'Last tracked: Jan 24 2023 ',
              value: 'lastTracked',
            },
          ]}
        />
        <RadioButtons
          activeItem={selectedItem}
          onSelectItem={handleSelect}
          options={[
            {
              key: 'date',
              label: 'Select date',
              value: 'date',
            },
          ]}
        />
        {selectedItem === 'date' && <DatePicker />}
        <RadioButtons
          activeItem={selectedItem}
          onSelectItem={handleSelect}
          options={[
            {
              key: 'estimate',
              label: 'Not sure? Make an estimate',
              value: 'estimate',
            },
          ]}
        />
        {selectedItem === 'estimate' && <Select options={optionsSelect} />}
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
    marginTop: '70%',
    flex: 1,
  },
  sliderItemFooter: {},
});

export default InitialFormQ1;
