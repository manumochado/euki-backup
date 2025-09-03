import { FC, useContext, useState } from 'react';
import { StyleSheet, View, Platform } from 'react-native';

import { Text } from '@/components/ui/CustomText';
import { Button } from '@/components/ui/Button';
import { SliderButton } from '@/components/ui/SliderButton';

import dayjs from 'dayjs';
import Colors from '@/lib/constants/Colors';
import { KeyValueType } from '@/schemas/commonShemas';
import { YYYYMMDD } from '@/lib/constants/dateConstants';
import { LocalizationContext } from '@/components/ui/Translations';

type InitialFormQ5Props = {
  onNextPage?: (stepValue?: KeyValueType) => void;
};

const InitialFormQ5: FC<InitialFormQ5Props> = ({
  onNextPage,
}: InitialFormQ5Props) => {
  const { translations } = useContext(LocalizationContext);

  const [finalValue, setFinalValue] = useState<number>(14);
  const todayDate = dayjs();

  const onValueChange = (value: Array<number>) => {
    const [slideValue] = value;
    setFinalValue(slideValue);
  };

  const handleFinishButton = (): void => {
    const finalValueFormat = todayDate.add(finalValue, 'd').format(YYYYMMDD);
    onNextPage && onNextPage({ deleteDataOn: finalValueFormat });
  };

  const amountLabel = finalValue < 7 ? finalValue : Math.floor(finalValue / 7);
  const pluralLabel = amountLabel === 1 ? '' : 's';

  return (
    <View style={styles.sliderItem}>
      <View style={styles.sliderItemHeader}>
        <Text size={20}>{translations.carenav_delete_results_header}</Text>
        <Text style={styles.paragraph}>
          {translations.carenav_delete_results_copy}
        </Text>
      </View>
      <View style={styles.sliderItemBody}>
        <View>
          <Text style={[styles.bold, styles.weeks]}>
            {amountLabel}{' '}
            {finalValue < 7 ? `Day${pluralLabel}` : `Week${pluralLabel}`}
          </Text>
          <SliderButton
            onValueChange={onValueChange}
            value={finalValue}
            step={finalValue <= 7 ? 1 : 7}
            minimumValue={1}
            maximumValue={42}
          />
          <Text size={12} style={styles.weeks}>
            {todayDate.add(finalValue, 'd').format('MMM DD YYYY')}
          </Text>
        </View>
      </View>
      <View style={styles.sliderItemFooter}>
        <Button onPress={handleFinishButton}>
          <Text color={Colors.white}>
            {translations.filter_show_results_button.toLocaleUpperCase()}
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
  sliderItemHeader: {},
  sliderItemBody: {
    marginTop: '40%',
    flex: 1,
  },
  sliderItemFooter: {
    gap: 12,
    marginBottom: Platform.OS === 'android' ? 60 : 0,
  },
  paragraph: {
    marginTop: 12,
  },
  bold: {
    fontWeight: 500,
  },
  weeks: {
    textAlign: 'center',
    marginVertical: 16,
  },
});

export default InitialFormQ5;
