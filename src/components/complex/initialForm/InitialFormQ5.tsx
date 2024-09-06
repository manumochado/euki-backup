import { FC, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui/CustomText';
import { Button } from '@/components/ui/Button';
import { SliderButton } from '@/components/ui/SliderButton';

import dayjs from 'dayjs';
import Colors from '@/lib/constants/Colors';
import { KeyValueType } from '@/schemas/commonShemas';
import { YYYYMMDD } from '@/lib/constants/dateConstants';

type InitialFormQ5Props = {
  onNextPage?: (stepValue?: KeyValueType) => void;
};

const InitialFormQ5: FC<InitialFormQ5Props> = ({
  onNextPage,
}: InitialFormQ5Props) => {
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

  const weeksLabel = finalValue < 7 ? finalValue : Math.floor(finalValue / 7);
  const pluralLabel = weeksLabel === 1 ? '' : 's';

  return (
    <View style={styles.sliderItem}>
      <View style={styles.sliderItemHeader}>
        <Text size={20}>Delete your Care Navigator results</Text>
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
          <Text style={[styles.bold, styles.weeks]}>
            {weeksLabel}{' '}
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
          <Text color={Colors.white}>SHOW RESULTS</Text>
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
