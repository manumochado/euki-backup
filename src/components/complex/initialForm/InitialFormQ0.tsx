import { FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui/CustomText';
import { Button } from '@/components/ui/Button';
import Colors from '@/lib/constants/Colors';
import { KeyValueType } from '@/schemas/commonShemas';

type InitialFormQ0Props = {
  onNextPage?: (stepValue?: KeyValueType) => void;
  handleCancel?: () => void;
  handleNotNow?: () => void;
};

const InitialFormQ0: FC<InitialFormQ0Props> = ({
  handleNotNow,
  onNextPage,
}: InitialFormQ0Props) => {
  const handleNextClick = () => {
    onNextPage && onNextPage();
  };
  return (
    <View style={styles.sliderItem}>
      <View style={styles.sliderItemHeader}>
        <Text lineHeight={30} size={20}>
          Do you want to customize your results by answering a few questions?
        </Text>
      </View>
      <View style={styles.sliderItemBody}>
        <Text>
          Your answers won’t be stored anywhere—they will just help filter your
          results.
        </Text>
      </View>
      <View style={styles.sliderItemFooter}>
        <Button onPress={handleNextClick}>
          <Text color={'white'}>YES, LET’S START</Text>
        </Button>
        <Button color="primaryInverse" onPress={handleNotNow}>
          <Text color={Colors.light.primary}>NOT NOW</Text>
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
    gap: 12,
  },
});

export default InitialFormQ0;
