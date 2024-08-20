import { FC } from 'react';
import { StyleSheet, View, Platform } from 'react-native';
import { Text } from '@/components/ui/CustomText';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { WarningBox } from '@/components/ui/WarningBox';
import Icon from '@/components/ui/Icon';
import Colors from '@/lib/constants/Colors';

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
        <WarningBox className="mt-5" title="Georgia state laws">
          <View style={styles.warningItem}>
            <Icon name="warning" color={Colors.light.warningYellow} />
            <Text>Abortion up to 6 weeks</Text>
          </View>
          <View style={styles.warningItem}>
            <Icon name="warning" color={Colors.light.warningYellow} />
            <Text>48 hrs waiting period</Text>
          </View>
          <View style={styles.warningItem}>
            <Icon name="warning" color={Colors.light.warningYellow} />
            <Text>Parental consent required</Text>
          </View>
          <View style={styles.warningItem}>
            <Text className="ml-5" size={12}>
              AboParental consent required
            </Text>
          </View>
        </WarningBox>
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
  warningItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
});

export default InitialFormQ2;
