import { FC, useContext, useState } from 'react';
import { StyleSheet, View, Platform } from 'react-native';
import { Text } from '@/components/ui/CustomText';
import { ExpandedText } from '@/components/ui/ExpandedText';
import { Button } from '@/components/ui/Button';
import RadioButtons from '@/components/ui/RadioButtons';

import { KeyValueType } from '@/schemas/commonShemas';
import { LocalizationContext } from '@/components/ui/Translations';

type InitialFormQ3Props = {
  onNextPage?: (stepValue?: KeyValueType) => void;
};

const InitialFormQ3: FC<InitialFormQ3Props> = ({
  onNextPage,
}: InitialFormQ3Props) => {
  const { translations } = useContext(LocalizationContext);
  const [finalValue, setFinalValue] = useState<string | undefined>();

  const handleOnSelectRadio = (itemValue: string) => {
    setFinalValue(itemValue);
  };

  const handleNextClick = () => {
    onNextPage && onNextPage({ areMinor: finalValue as string });
  };

  return (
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
  );
};

const styles = StyleSheet.create({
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
    marginBottom: Platform.OS === 'android' ? 60 : 0,
    gap: 12,
  },
  paragraph: {
    marginLeft: 30,
    gap: 10,
  },
});

export default InitialFormQ3;
