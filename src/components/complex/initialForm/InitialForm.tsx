import {
  FC,
  ReactElement,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';

import { StyleSheet, Dimensions, View, Pressable } from 'react-native';
import { SwiperFlatList } from 'react-native-swiper-flatlist';

import { useFocusEffect, useNavigation } from '@react-navigation/native';

import Colors from '@/lib/constants/Colors';
import { KeyValueType } from '@/schemas/commonShemas';

import InitialFormQ0 from '@/components/complex/initialForm/InitialFormQ0';
import InitialFormQ1 from '@/components/complex/initialForm/InitialFormQ1';
import InitialFormQ2 from '@/components/complex/initialForm/InitialFormQ2';
import InitialFormQ3 from '@/components/complex/initialForm/InitialFormQ3';
import InitialFormQ4 from '@/components/complex/initialForm/InitialFormQ4';
import InitialFormQ5 from '@/components/complex/initialForm/InitialFormQ5';

import { ProgressBar } from '@/components/ui/ProgressBar';
import { Text } from '@/components/ui/CustomText';

import useLocalStorage, { StorageSchema } from '@/lib/hooks/useLocalStorage';
import { LocalizationContext } from '@/components/ui/Translations';

const { width } = Dimensions.get('window');

type InitialFormProps = {
  onCancel?: () => void;
  onNotNow?: () => void;
};

const InitialForm: FC<InitialFormProps> = ({
  onCancel,
  onNotNow,
}: InitialFormProps) => {
  const { translations } = useContext(LocalizationContext);

  const [currentPosition, setCurrentPosition] = useState(0);
  const [formResponses, setFormResponses] = useState<
    StorageSchema['userResponse']
  >({});

  useFocusEffect(
    useCallback(() => {
      setCurrentPosition(0);
    }, []),
  );

  const scrollRef = useRef<SwiperFlatList>(null);
  const navigation = useNavigation<any>();
  const { saveStorageData, dataStorage, getStoredData } = useLocalStorage();

  useEffect(() => {
    getStoredData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goToPrev = (): void => {
    const currentIndex: number = scrollRef.current?.getCurrentIndex() as number;
    const prevIndex: number = currentIndex - 1;
    if (prevIndex >= 0) {
      scrollRef.current?.scrollToIndex({
        index: prevIndex,
      });
    }
  };

  const goToNext = (stepValue: any): void => {
    const currentIndex: number = scrollRef.current?.getCurrentIndex() as number;
    const nextIndex: number = currentIndex + 1;
    if (sliders.length !== nextIndex) {
      scrollRef.current?.scrollToIndex({
        index: nextIndex,
      });
    }
    stepValue && addDataToForm(stepValue);
  };

  const addDataToForm = async (stepValue: KeyValueType): Promise<void> => {
    const newFormData = { ...formResponses, ...stepValue };
    setFormResponses(newFormData);
    if (isLastSlider) {
      const newStorageData: StorageSchema = {
        ...dataStorage,
        userResponse: newFormData,
        filters: {
          // ...dataStorage?.filters,
          providerDistance: newFormData.howFarCanTravel,
        },
      };
      const saveResult = await saveStorageData(newStorageData);

      if (saveResult?.result) {
        navigation.navigate('providers');
      }
    }
  };

  const handleCancel = (): void => {
    if (onCancel) {
      onCancel();
    }
  };

  const handleNotNow = (): void => {
    if (onNotNow) {
      onNotNow();
    }
  };

  const sliders: ReactElement[] = [
    <InitialFormQ0 onNextPage={goToNext} handleNotNow={handleNotNow} />,
    <InitialFormQ1 onNextPage={goToNext} />,
    <InitialFormQ2 onNextPage={goToNext} />,
    <InitialFormQ3 onNextPage={goToNext} />,
    <InitialFormQ4 onNextPage={goToNext} />,
    <InitialFormQ5 onNextPage={goToNext} />,
  ];
  const isLastSlider = currentPosition === sliders.length - 1;

  const [progress, setProgress] = useState(0);

  const handleOnChangeIndex = (index: number): void => {
    setCurrentPosition(index);
    setProgress((currentPosition * 100) / (sliders.length - 1));
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <View style={styles.headerContainerActions}>
          <Pressable
            style={styles.headerContainerActionsButton}
            onPress={goToPrev}>
            {currentPosition > 1 && (
              <Text style={styles.headerContainerActionsButtonLabel}>
                {'<'} {translations.back_button.toLocaleUpperCase()}
              </Text>
            )}
          </Pressable>
          <Pressable
            style={styles.headerContainerActionsButton}
            onPress={handleCancel}>
            <Text style={styles.headerContainerActionsButtonLabel}>
              {translations.cancel.toLocaleUpperCase()}
            </Text>
          </Pressable>
        </View>
        {currentPosition > 0 && <ProgressBar progress={progress} />}
      </View>

      <SwiperFlatList
        style={styles.container}
        disableGesture={true}
        ref={scrollRef}
        showPagination={false}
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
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
    flex: 1,
    width,
    padding: 24,
  },
});

export default InitialForm;
