import { FC, useContext } from 'react';
import { StyleSheet, View, Platform } from 'react-native';

import { Text } from '@/components/ui/CustomText';
import { Button } from '@/components/ui/Button';
import Colors from '@/lib/constants/Colors';
import { KeyValueType } from '@/schemas/commonShemas';
import { LocalizationContext } from '@/components/ui/Translations';

type InitialFormQ0Props = {
  onNextPage?: (stepValue?: KeyValueType) => void;
  handleCancel?: () => void;
  handleNotNow?: () => void;
};

const InitialFormQ0: FC<InitialFormQ0Props> = ({
  handleNotNow,
  onNextPage,
}: InitialFormQ0Props) => {
  const { translations } = useContext(LocalizationContext);

  const handleNextClick = () => {
    onNextPage && onNextPage();
  };
  return (
    <View style={styles.sliderItem}>
      <View style={styles.sliderItemHeader}>
        <Text lineHeight={30} size={20}>
          {translations.carenav_question_1}
        </Text>
      </View>
      <View style={styles.sliderItemBody}>
        <Text>{translations.carenav_question_1_explanation}</Text>
      </View>
      <View style={styles.sliderItemFooter}>
        <Button onPress={handleNextClick}>
          <Text color={'white'}>
            {translations.lets_start_button.toLocaleUpperCase()}
          </Text>
        </Button>
        <Button color="primaryInverse" onPress={handleNotNow}>
          <Text color={Colors.light.primary}>
            {translations.triage_no_button.toLocaleUpperCase()}
          </Text>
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
    // paddingRight: 50,
  },
  sliderItemBody: {
    marginTop: '70%',
    flex: 1,
  },
  sliderItemFooter: {
    marginBottom: Platform.OS === 'android' ? 60 : 0,
    gap: 12,
  },
});

export default InitialFormQ0;
