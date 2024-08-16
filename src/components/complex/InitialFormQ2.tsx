import { FC } from 'react';
import { StyleSheet, View, Platform } from 'react-native';
import { Text } from '@/components/ui/CustomText';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

type InitialFormQ2Props = {
  handleNext?: () => void;
  onChange?: (value: string) => void;
};

const InitialFormQ2: FC<InitialFormQ2Props> = ({
  handleNext,
}: InitialFormQ2Props) => {
  return (
    <View style={styles.sliderItem}>
      <View style={styles.sliderItemHeader}>
        <Text size={20}>What zip code are you looking for care in?</Text>
      </View>
      <View style={styles.sliderItemBody}>
        <Input
          placeholder="Zip code"
          keyboardType={Platform.OS === 'android' ? 'numeric' : 'number-pad'}
        />
        <Text>
          Some restrictions apply to this zip code—but you still have options.
          Your answers to the next questions will help find them.
        </Text>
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
    marginTop: '70%',
    flex: 1,
  },
  sliderItemFooter: {
    gap: 12,
  },
});

export default InitialFormQ2;
