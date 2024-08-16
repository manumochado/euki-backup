import { FC, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui/CustomText';
import { Button } from '@/components/ui/Button';
import RadioButtons from '@/components/ui/RadioButtons';
import Select, { OptionType } from '@/components/ui/Select';

type InitialFormQ5Props = {
  handleNext?: () => void;
  onChange?: (value: string) => void;
};

const InitialFormQ5: FC<InitialFormQ5Props> = ({
  handleNext,
  onChange,
}: InitialFormQ5Props) => {
  const [selectedRadioItem, setSelectedRadioItem] =
    useState<string>('anywhereWithinUS');
  const [finalValue, setFinalValue] = useState<string>('anywhereWithinUS');

  const handleOnSelectRadio = (itemValue: string) => {
    setSelectedRadioItem(itemValue);
  };

  const handleOnChangeSelect = (option: OptionType) => {
    setFinalValue(option.value);
    onChange && onChange(finalValue);
  };

  const optionsSelect = [
    { label: 'Within 25 miles ', value: '1' },
    { label: 'Within 50 miles ', value: '2' },
    { label: 'Within 100 miles ', value: '3' },
    { label: 'Within 500 miles ', value: '4' },
  ];

  return (
    <View style={styles.sliderItem}>
      <View style={styles.sliderItemHeader}>
        <Text size={20}>Delete your Care Navigator results</Text>
      </View>
      <View style={styles.sliderItemHeader}>
        <Text style={styles.paragraph}>
          It can take time to find the right abortion care option. To protect
          your privacy, Euki automatically deletes your Care Navigator results
          after two weeks.
        </Text>
        <Text style={styles.paragraph}>
          This is our default setting, but you can change it anytime you like.
          You have control over your information—not Euki.{' '}
        </Text>
      </View>
      <View style={styles.sliderItemBody}>
        <View>
          <RadioButtons
            activeItem={selectedRadioItem}
            onSelectItem={handleOnSelectRadio}
            options={[
              {
                key: 'anywhereWithinUS',
                label: 'I can travel anywhere within the US.',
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
                label: 'I can travel within a certain distance:',
                value: 'certainDistance',
              },
            ]}
          />
          {selectedRadioItem === 'certainDistance' && (
            <Select
              placeholder="Select distance"
              onChange={handleOnChangeSelect}
              options={optionsSelect}
            />
          )}
        </View>
        <View>
          <RadioButtons
            activeItem={selectedRadioItem}
            onSelectItem={handleOnSelectRadio}
            options={[
              {
                key: 'canNottAll',
                label: 'I can’t travel at all.',
                value: 'canNottAll',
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
  sliderItemFooter: {},
  paragraph: {
    marginTop: 12,
  },
});

export default InitialFormQ5;
