import { FC, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui/CustomText';
import { ExpandedText } from '@/components/ui/ExpandedText';
import { Button } from '@/components/ui/Button';
import RadioButtons from '@/components/ui/RadioButtons';

type InitialFormQ3Props = {
  handleNext?: () => void;
  onChange?: (value?: string) => void;
};

const InitialFormQ3: FC<InitialFormQ3Props> = ({
  handleNext,
  onChange,
}: InitialFormQ3Props) => {
  const [selectedRadioItem, setSelectedRadioItem] = useState<string>();
  const [finalValue, setFinalValue] = useState<string | undefined>();

  const handleOnSelectRadio = (itemValue: string) => {
    setSelectedRadioItem(itemValue);
    setFinalValue(itemValue);
  };

  const handleNextClick = () => {
    handleNext && handleNext();
    onChange && onChange(finalValue);
  };

  return (
    <View style={styles.sliderItem}>
      <View style={styles.sliderItemHeader}>
        <ExpandedText
          icon={{ icon: 'info', iconExpanded: 'info-fill', size: 36 }}
          isAbsoluteContent
          labelProps={{ size: 20 }}
          label="Are you a minor?">
          <Text className="mt-3" size={16}>
            In most states this means you’re under 18 years old. In Alabama &
            Nebraska, it means you’re under 19. In Kansas, it means you’re under
            18 (unless you’re 16 and married).
          </Text>
        </ExpandedText>
      </View>
      <View style={styles.sliderItemBody}>
        <View>
          <RadioButtons
            activeItem={selectedRadioItem}
            onSelectItem={handleOnSelectRadio}
            options={[
              {
                key: 'yes',
                label: 'Yes I am.',
                value: 'yes',
              },
              {
                key: 'no',
                label: 'No I am not.',
                value: 'no',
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

export default InitialFormQ3;
