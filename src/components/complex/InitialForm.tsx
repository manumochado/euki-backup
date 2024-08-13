import { FC, ReactElement, useRef, useState } from 'react';
import { StyleSheet, Dimensions, View, Pressable } from 'react-native';
import { SwiperFlatList } from 'react-native-swiper-flatlist';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Text } from '@/components/ui/CustomText';
import Colors from '@/lib/constants/Colors';

type InitialFormProps = {
  onCancel?: () => void;
};

const InitialForm: FC<InitialFormProps> = ({ onCancel }: InitialFormProps) => {
  const [currentPosition, setCurrentPosition] = useState(1);
  const scrollRef = useRef<SwiperFlatList>(null);

  const goToPrev = (): void => {
    const currentIndex: number = scrollRef.current?.getCurrentIndex() as number;
    const nextIndex: number = currentIndex - 1;
    scrollRef.current?.scrollToIndex({
      index: nextIndex,
    });
  };

  const handleCancel = (): void => {
    if (onCancel) {
      onCancel();
    }
  };

  const sliders: ReactElement[] = [
    <View style={{ backgroundColor: 'tomato' }}>
      <Text style={styles.text}>1</Text>
    </View>,
    <View style={{ backgroundColor: 'thistle' }}>
      <Text style={styles.text}>2</Text>
    </View>,
    <View style={{ backgroundColor: 'skyblue' }}>
      <Text style={styles.text}>3</Text>
    </View>,
    <View style={{ backgroundColor: 'teal' }}>
      <Text style={styles.text}>4</Text>
    </View>,
  ];
  const [progressForm, setProgressForm] = useState(
    (currentPosition * 100) / sliders.length,
  );

  const handleOnChangeIndex = (index: number): void => {
    setCurrentPosition(index + 1);
    setProgressForm((currentPosition * 100) / sliders.length);
  };

  return (
    <View>
      <View style={styles.headerContainer}>
        <View style={styles.headerContainerActions}>
          <Pressable
            style={styles.headerContainerActionsButton}
            onPress={goToPrev}>
            <Text style={styles.headerContainerActionsButtonLabel}>BACK</Text>
          </Pressable>
          <Pressable
            style={styles.headerContainerActionsButton}
            onPress={handleCancel}>
            <Text style={styles.headerContainerActionsButtonLabel}>CANCEL</Text>
          </Pressable>
        </View>
        <ProgressBar progress={progressForm} />
      </View>
      <SwiperFlatList
        disableGesture={true}
        ref={scrollRef}
        showPagination
        onChangeIndex={({ index }) => handleOnChangeIndex(index)}>
        {sliders.map((slider, index) => (
          <View style={styles.child} key={index}>
            {slider}
          </View>
        ))}
      </SwiperFlatList>
    </View>
  );
};

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
  headerContainer: {
    paddingHorizontal: 24,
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
    justifyContent: 'center',
  },
  text: {
    fontSize: width * 0.5,
    textAlign: 'center',
  },
});

export default InitialForm;
