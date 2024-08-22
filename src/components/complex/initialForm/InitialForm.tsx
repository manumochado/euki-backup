import { FC, ReactElement, useRef, useState } from 'react';
import {
  StyleSheet,
  Dimensions,
  View,
  Pressable,
  ScrollView,
} from 'react-native';
import { SwiperFlatList } from 'react-native-swiper-flatlist';
import { getStatusBarHeight } from 'react-native-safearea-height';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Text } from '@/components/ui/CustomText';
import Colors from '@/lib/constants/Colors';
import KeyboardSafeView from '@/components/ui/KeyboardSafeView';
import InitialFormQ0 from '@/components/complex/initialForm/InitialFormQ0';
import InitialFormQ1 from '@/components/complex/initialForm/InitialFormQ1';
import InitialFormQ2 from '@/components/complex/initialForm/InitialFormQ2';
import InitialFormQ3 from '@/components/complex/initialForm/InitialFormQ3';
import InitialFormQ4 from '@/components/complex/initialForm/InitialFormQ4';
import InitialFormQ5 from '@/components/complex/initialForm/InitialFormQ5';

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

  const sliders: ReactElement[] = [
    <InitialFormQ0 handleCancel={handleCancel} handleNext={goToNext} />,
    <InitialFormQ1 handleNext={goToNext} />,
    <InitialFormQ2 handleNext={goToNext} />,
    <InitialFormQ3 handleNext={goToNext} />,
    <InitialFormQ4 handleNext={goToNext} />,
    <InitialFormQ5 handleNext={goToNext} />,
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
          <ScrollView>
            <View style={styles.child} key={index}>
              <KeyboardSafeView>{slider}</KeyboardSafeView>
            </View>
          </ScrollView>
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
    height: height - getStatusBarHeight(),
    width,
  },
});

export default InitialForm;
