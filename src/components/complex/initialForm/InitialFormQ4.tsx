import { FC, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui/CustomText';
import { Button } from '@/components/ui/Button';
import RadioButtons from '@/components/ui/RadioButtons';
import Select, { OptionType } from '@/components/ui/Select';

import { KeyValueType } from '@/schemas/commonShemas';

type InitialFormQ4Props = {
  onNextPage?: (stepValue?: KeyValueType) => void;
};

const InitialFormQ4: FC<InitialFormQ4Props> = ({
  onNextPage,
}: InitialFormQ4Props) => {
  const [selectedRadioItem, setSelectedRadioItem] = useState<string>();
  const [finalValue, setFinalValue] = useState<string>();

  const handleOnSelectRadio = (itemValue: string) => {
    setFinalValue(undefined);
    setSelectedRadioItem(itemValue);
  };

  const handleOnChangeSelect = (option: OptionType) => {
    setFinalValue(option.value);
  };

  const handleNextClick = () => {
    onNextPage && onNextPage({ howFarCanTravel: finalValue as string });
  };

  const optionsSelect = [
    { label: 'Within 25 miles ', value: '25' },
    { label: 'Within 50 miles ', value: '50' },
    { label: 'Within 100 miles ', value: '100' },
    { label: 'Within 500 miles ', value: '500' },
  ];

  return (
    <View style={styles.sliderItem}>
      <View style={styles.sliderItemHeader}>
        <Text size={20}>How far can you travel?</Text>
        <Text className="mt-3">
          If you need funding and/or travel support, Euki can help you find
          options.
        </Text>
      </View>
      <View style={styles.sliderItemBody}>
        <View>
          <RadioButtons
            activeItem={selectedRadioItem}
            onSelectItem={option => {
              handleOnSelectRadio(option);
              setFinalValue(option);
            }}
            options={[
              {
                key: 'anywhereWithinUS',
                label: 'I can travel anywhere within the US.',
                value: 'anywhereWithinUS',
              },
            ]}
          />
        </View>
        <View className="relative z-20">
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
            onSelectItem={option => {
              handleOnSelectRadio(option);
              setFinalValue(option);
            }}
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

export default InitialFormQ4;
