import { FC, useContext, useState } from 'react';
import { StyleSheet, View, Platform } from 'react-native';
import { Text } from '@/components/ui/CustomText';
import { Button } from '@/components/ui/Button';
import RadioButtons from '@/components/ui/RadioButtons';
import { OptionType } from '@/components/ui/Select';

import { KeyValueType } from '@/schemas/commonShemas';
import { LocalizationContext } from '@/components/ui/Translations';
import { DropdownComponent } from '@/components/ui/DropDown';

type InitialFormQ4Props = {
  onNextPage?: (stepValue?: KeyValueType) => void;
};

const InitialFormQ4: FC<InitialFormQ4Props> = ({
  onNextPage,
}: InitialFormQ4Props) => {
  const { translations } = useContext(LocalizationContext);

  const [selectedRadioItem, setSelectedRadioItem] = useState<string>();
  const [finalValue, setFinalValue] = useState<string | OptionType>();

  const handleOnSelectRadio = (itemValue: string) => {
    setFinalValue(undefined);
    setSelectedRadioItem(itemValue);
  };

  const handleOnChangeSelect = (option: OptionType) => {
    setFinalValue(option);
  };

  const handleNextClick = () => {
    if (finalValue === 'canNottAll') {
      onNextPage &&
        onNextPage({
          howFarCanTravel: {
            label: 'canNottAll',
            value: '0',
          },
        });
    } else if (finalValue === 'anywhereWithinUS') {
      onNextPage &&
        onNextPage({
          howFarCanTravel: {
            label: 'anywhereWithinUS',
            value: '99999',
          },
        });
    } else {
      onNextPage && onNextPage({ howFarCanTravel: finalValue as string });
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
    <View style={styles.sliderItem}>
      <View style={styles.sliderItemHeader}>
        <Text size={20}>{translations.carenav_quetsion_5}</Text>
        <Text className="mt-3">
          {translations.carenav_question_5_additional_text}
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
                label: translations.carenav_question_5_answer_1,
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
            onSelectItem={option => {
              handleOnSelectRadio(option);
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
  );
};

const styles = StyleSheet.create({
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
    marginBottom: Platform.OS === 'android' ? 60 : 0,
  },
  paragraph: {
    marginLeft: 30,
    gap: 10,
  },
});

export default InitialFormQ4;
