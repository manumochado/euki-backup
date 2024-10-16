import { FC, useContext, useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import Svg, { Path, SvgProps } from 'react-native-svg';

import { Text } from '@/components/ui/CustomText';
import Colors from '@/lib/constants/Colors';

import { KeyValueType } from '@/schemas/commonShemas';
import { LocalizationContext } from '@/components/ui/Translations';

export type OverlayOnboardingProps = SvgProps & {
  onFinished: () => void;
};

const OverlayOnboarding: FC<OverlayOnboardingProps> = ({
  onFinished,
  ...rest
}) => {
  const screenWidth = Dimensions.get('screen').width;
  const overlayDimentionsW = screenWidth;
  const overlayDimentionsH = screenWidth * 1.104;

  const [currentStep, setCurrentStep] = useState<number>(0);

  const { translations, initializeAppLanguage } =
    useContext(LocalizationContext);

  useEffect(() => {
    startAnimation(steps[0].topPosition as number);
    initializeAppLanguage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps: KeyValueType[] = [
    {
      topPosition: 0,
      label: translations.onboarding_provider_header,
      description: translations.onboarding_provider_support_text,
    },
    {
      topPosition: 200,
      label: translations.onboarding_customize_results_header,
      description: translations.onboarding_customize_results_text,
    },
  ];

  const topPosition = useRef(new Animated.Value(-overlayDimentionsH)).current;
  console.log(topPosition);
  const startAnimation = (topValue: number) => {
    Animated.timing(topPosition, {
      toValue: topValue,
      duration: 1000,
      useNativeDriver: false,
    }).start();
  };

  const handleNextPress = (): void => {
    const nexStep = currentStep + 1;
    if (nexStep < steps.length) {
      startAnimation(steps[nexStep].topPosition as number);
      setCurrentStep(nexStep);
    } else {
      onFinished();
    }
  };

  return (
    <Animated.View style={[styles.onboardingContainer, { top: topPosition }]}>
      <Pressable onPress={handleNextPress}>
        <Svg
          width={overlayDimentionsW}
          height={overlayDimentionsH}
          fill="none"
          viewBox="0 50 375 414"
          {...rest}>
          <Path
            fill="#614FC2"
            fillOpacity={0.95}
            fillRule="evenodd"
            d="M490 162C490 -3.68542 355.685 -138 190 -138C24.3146 -138 -110 -3.68542 -110 162C-110 327.685 24.3146 462 190 462C355.685 462 490 327.685 490 162ZM45 121C22.9086 121 5 138.909 5 161V163C5 185.091 22.9086 203 45 203H332C354.091 203 372 185.091 372 163V161C372 138.909 354.091 121 332 121H45Z"
            clipRule="evenodd"
          />
        </Svg>
        <View style={styles.instructions}>
          <Text
            weight={700}
            fontVariant="medium"
            className="text-right"
            size={14}
            color={Colors.white}>
            {currentStep + 1}/{steps.length}
          </Text>
          <Text size={20} color={Colors.white}>
            {steps[currentStep].label}
          </Text>
          <Text className="mt-2" color={Colors.white}>
            {steps[currentStep].description}
          </Text>
        </View>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  onboardingContainer: {
    left: 0,
    position: 'absolute',
    zIndex: 1000,
  },
  instructions: {
    paddingHorizontal: 40,
    paddingVertical: 15,
    top: 180,
    left: 0,
    position: 'absolute',
    right: 0,
    width: '100%',
  },
});

export default OverlayOnboarding;
