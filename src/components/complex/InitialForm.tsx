import { FC, ReactElement, useRef, useState } from 'react';
import { StyleSheet, Dimensions, View, Pressable } from 'react-native';
import { SwiperFlatList } from 'react-native-swiper-flatlist';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Text } from '@/components/ui/CustomText';
import Colors from '@/lib/constants/Colors';
import SimpleForm from '@/components/complex/simpleForm';
import { Button } from '@/components/ui/Button';
import KeyboardSafeView from '@/components/ui/KeyboardSafeView';
import RadioButtons from '@/components/ui/RadioButtons';
import Select from '@/components/ui/Select';
import DatePicker from '@/components/ui/DatePicker';

type InitialFormProps = {
  onCancel?: () => void;
};

const InitialForm: FC<InitialFormProps> = ({ onCancel }: InitialFormProps) => {
  const [currentPosition, setCurrentPosition] = useState(1);
  const scrollRef = useRef<SwiperFlatList>(null);

  const goToPrev = (): void => {
    const currentIndex: number = scrollRef.current?.getCurrentIndex() as number;
    const prevIndex: number = currentIndex - 1;
    if (prevIndex >= 0) {
      scrollRef.current?.scrollToIndex({
        index: prevIndex,
      });
    }
  };

  const goToNext = (): void => {
    const currentIndex: number = scrollRef.current?.getCurrentIndex() as number;
    const nextIndex: number = currentIndex + 1;
    if (sliders.length !== nextIndex) {
      scrollRef.current?.scrollToIndex({
        index: nextIndex,
      });
    }
  };

  const handleCancel = (): void => {
    if (onCancel) {
      onCancel();
    }
  };

  const [selectedItem, setSelectedItem] = useState('lastTracked');

  const optionsSelect = [
    { label: 'Less than 6 weeks ago', value: '1' },
    { label: '6 - 10 weeks ago', value: '2' },
    { label: '10 - 12 weeks ago', value: '3' },
    { label: 'More than 12 weeks ago', value: '4' },
  ];

  const handleSelect = (itemValue: string) => {
    setSelectedItem(itemValue);
  };

  const sliders: ReactElement[] = [
    <View style={styles.sliderItem}>
      <View style={styles.sliderItemHeader}>
        <Text size={20}>When was the first day of your last period?</Text>
        <RadioButtons
          activeItem={selectedItem}
          onSelectItem={handleSelect}
          options={[
            {
              key: 'lastTracked',
              label: 'Last tracked: Jan 24 2023 ',
              value: 'lastTracked',
            },
          ]}
        />
        <RadioButtons
          activeItem={selectedItem}
          onSelectItem={handleSelect}
          options={[
            {
              key: 'date',
              label: 'Select date',
              value: 'date',
            },
          ]}
        />
        <DatePicker></DatePicker>
        <RadioButtons
          activeItem={selectedItem}
          onSelectItem={handleSelect}
          options={[
            {
              key: 'estimate',
              label: 'Not sure? Make an estimate',
              value: 'estimate',
            },
          ]}
        />
        <Select options={optionsSelect} />
      </View>
      <View style={styles.sliderItemBody}>
        <SimpleForm />
      </View>
      <View style={styles.sliderItemFooter}>
        <Button onPress={goToNext}>
          <Text color={'white'}>NEXT</Text>
        </Button>
      </View>
    </View>,
    <View style={styles.sliderItem}>
      <View style={styles.sliderItemBody}>
        <Text style={{ fontSize: 30 }}>2</Text>
        <SimpleForm />
      </View>
      <View style={styles.sliderItemFooter}>
        <Button onPress={goToNext}>
          <Text color={'white'}>NEXT</Text>
        </Button>
      </View>
    </View>,
  ];

  const [progress, setProgress] = useState(
    (currentPosition * 100) / sliders.length,
  );

  const handleOnChangeIndex = (index: number): void => {
    setCurrentPosition(index + 1);
    setProgress((currentPosition * 100) / sliders.length);
  };

  return (
    <View>
      <View style={styles.headerContainer}>
        <View style={styles.headerContainerActions}>
          <Pressable
            style={styles.headerContainerActionsButton}
            onPress={goToPrev}>
            <Text style={styles.headerContainerActionsButtonLabel}>
              {'<'} BACK
            </Text>
          </Pressable>
          <Pressable
            style={styles.headerContainerActionsButton}
            onPress={handleCancel}>
            <Text style={styles.headerContainerActionsButtonLabel}>CANCEL</Text>
          </Pressable>
        </View>
        <ProgressBar progress={progress} />
      </View>

      <SwiperFlatList
        disableGesture={true}
        ref={scrollRef}
        showPagination={false}
        onChangeIndex={({ index }) => handleOnChangeIndex(index)}>
        {sliders.map((slider, index) => (
          <View style={styles.child} key={index}>
            <KeyboardSafeView>{slider}</KeyboardSafeView>
          </View>
        ))}
      </SwiperFlatList>
    </View>
  );
};

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
  headerContainer: {
    left: 0,
    paddingHorizontal: 24,
    position: 'absolute',
    top: 0,
    width: '100%',
    zIndex: 100,
  },
  headerContainerActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  headerContainerActionsButton: {
    padding: 12,
  },
  headerContainerActionsButtonLabel: {
    color: Colors.light.primary,
    fontSize: 12,
    fontWeight: 'bold',
  },
  child: {
    height,
    width,
  },
  sliderItem: {
    padding: 24,
    paddingTop: 60,
    flex: 1,
    justifyContent: 'space-between',
  },
  sliderItemHeader: {},
  sliderItemBody: {},
  sliderItemFooter: {},
});

export default InitialForm;
