import { FC, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui/CustomText';
import { Button } from '@/components/ui/Button';
import RadioButtons from '@/components/ui/RadioButtons';

type InitialFormQ3Props = {
  handleNext?: () => void;
  onChange?: (value: string) => void;
};

const InitialFormQ3: FC<InitialFormQ3Props> = ({
  handleNext,
  onChange,
}: InitialFormQ3Props) => {
  const [selectedRadioItem, setSelectedRadioItem] =
    useState<string>('anywhereWithinUS');
  const [finalValue, setFinalValue] = useState<string>('anywhereWithinUS');

  const handleOnSelectRadio = (itemValue: string) => {
    setSelectedRadioItem(itemValue);
    setFinalValue(itemValue);
    onChange && onChange(finalValue);
  };

  return (
    <View style={styles.sliderItem}>
      <View style={styles.sliderItemHeader}>
        <Text size={20}>Are you a minor?</Text>
      </View>
      <View style={styles.sliderItemBody}>
        <View>
          <RadioButtons
            activeItem={selectedRadioItem}
            onSelectItem={handleOnSelectRadio}
            options={[
              {
                key: 'yes',
                label: 'Yes I am.',
                value: 'yes',
              },
              {
                key: 'no',
                label: 'No I am not.',
                value: 'no',
              },
            ]}
          />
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

export default InitialFormQ3;
