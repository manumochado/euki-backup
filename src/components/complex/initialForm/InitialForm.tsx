import {
  FC,
  ReactElement,
  useCallback,
  useContext,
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
import AsyncStorage from '@react-native-async-storage/async-storage';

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
  const scrollRef = useRef<SwiperFlatList>(null);
  const navigation = useNavigation<any>();
  
  const [currentPosition, setCurrentPosition] = useState(0);
  const [formResponses, setFormResponses] = useState<StorageSchema['userResponse']>({});
  const [progress, setProgress] = useState(0);
  const [formKey, setFormKey] = useState(Date.now());

  const { saveStorageData } = useLocalStorage();

  const addDataToForm = async (stepValue: KeyValueType): Promise<void> => {
    const newFormData = { ...formResponses, ...stepValue };
    setFormResponses(newFormData);
    
    if (isLastSlider) {
      const newStorageData: StorageSchema = {
        userResponse: newFormData,
        filters: {
          providerDistance: newFormData.howFarCanTravel,
        },
      };
      
      const saveResult = await saveStorageData(newStorageData);
      if (saveResult?.result) {
        navigation.navigate('providers');
      }
    }
  };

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
    <InitialFormQ0 key="q0" onNextPage={goToNext} handleNotNow={handleNotNow} />,
    <InitialFormQ1 key="q1" onNextPage={goToNext} />,
    <InitialFormQ2 key="q2" onNextPage={goToNext} />,
    <InitialFormQ3 key="q3" onNextPage={goToNext} />,
    <InitialFormQ4 key="q4" onNextPage={goToNext} />,
    <InitialFormQ5 key="q5" onNextPage={goToNext} />,
  ];
  const isLastSlider = currentPosition === sliders.length - 1;

  const handleOnChangeIndex = (index: number): void => {
    setCurrentPosition(index);
    setProgress((index * 100) / (sliders.length - 1));
  };

  useFocusEffect(
    useCallback(() => {
      const checkAndReset = async () => {
        try {
          const value = await AsyncStorage.getItem('euky-storage');
          if (!value) {
            console.log('🔄 Reseteando formulario completamente');
            setFormKey(Date.now());
            setCurrentPosition(0);
            setFormResponses({});
            setProgress(0);
          }
        } catch (error) {
          console.error('❌ Error checking storage:', error);
        }
      };
      checkAndReset();
    }, [])
  );

  return (
    <View style={styles.container} key={formKey}>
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
        data={sliders}
        renderItem={({ item, index }) => (
          <View style={styles.child} key={index}>
            {item}
          </View>
        )}
        onChangeIndex={({ index }) => handleOnChangeIndex(index)}
      />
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
