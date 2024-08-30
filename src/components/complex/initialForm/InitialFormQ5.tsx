import { FC, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { Text } from '@/components/ui/CustomText';
import { Button } from '@/components/ui/Button';
import { SliderButton } from '@/components/ui/SliderButton';

import dayjs from 'dayjs';
import Colors from '@/lib/constants/Colors';

type InitialFormQ5Props = {
  onChange?: (value: number) => void;
};

const InitialFormQ5: FC<InitialFormQ5Props> = ({
  onChange,
}: InitialFormQ5Props) => {
  const navigation = useNavigation<any>();
  const [finalValue, setFinalValue] = useState<number>(2);

  const onValueChange = (value: Array<number>) => {
    const [slideValue] = value;
    setFinalValue(slideValue);
    onChange && onChange(finalValue);
  };

  const handleFinishButton = (): void => {
    console.log(navigation.navigate('providers'));
    navigation.navigate('providers');
  };

  const weeksLabel = finalValue < 7 ? finalValue : Math.floor(finalValue / 7);
  const pluralLabel = weeksLabel === 1 ? '' : 's';
  // const weeksLabel =
  //   finalValue < 7 ? finalValue : Math.round((finalValue / 7) * 10) / 10;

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
            step={1}
            minimumValue={1}
            maximumValue={42}
          />
          <Text size={12} style={styles.weeks}>
            {dayjs().add(finalValue, 'd').format('MMM DD YYYY')}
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
