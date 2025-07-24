import React, { FC, useCallback, useContext, useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  View,
  StyleSheet,
  ScrollView,
  StatusBar,
  Platform,
} from 'react-native';
import {
  NavigationProp,
  ParamListBase,
  useFocusEffect,
} from '@react-navigation/native';
import Colors from '@/lib/constants/Colors';

import { AppHeader } from '@/components/ui/Header';
import { Button } from '@/components/ui/Button';
import { ExpandedText } from '@/components/ui/ExpandedText';
import { Text } from '@/components/ui/CustomText';
import { LocalizationContext } from '@/components/ui/Translations';
import HTMLView from 'react-native-htmlview';

import useLocalStorage from '@/lib/hooks/useLocalStorage';
import { HtmlRenderBySizeFN } from '@/lib/utils/htmlRenderUtils';

const imageUrl: ImageSourcePropType = require('@/assets/images/find_abortion_care_now.png');

type WelcomePageProps = {
  navigation: NavigationProp<ParamListBase>;
};

const WelcomePage: FC<WelcomePageProps> = ({ navigation }) => {
  const { dataStorage, getStoredData } = useLocalStorage();
  const isUserDataRecolected = !!dataStorage;
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const RenderNodeSize16 = HtmlRenderBySizeFN(16, navigation);

  const { translations, initializeAppLanguage } =
    useContext(LocalizationContext);

  const handlePress = (): void => {
    if (isUserDataRecolected) {
      navigation.navigate('providers');
    } else {
      navigation.navigate('welcomeForm');
    }
  };

  const handleExpand = (id: number): void => {
    setExpandedId(prevId => (prevId === id ? null : id));
  };

  useFocusEffect(
    useCallback(() => {
      getStoredData();
      initializeAppLanguage();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []),
  );

  return (
    <>
      <StatusBar 
        backgroundColor={Colors.black}
        barStyle={Platform.OS === 'ios' ? 'dark-content' : 'light-content'}
      />
      <ScrollView>
        <AppHeader
          navLink="backToNative"
          title={translations.abortion}
          showBookMark={false}
        />
        <View style={styles.container}>
          <View className="flex-row justify-between">
            <Text size={20}>{translations.carenav_intro_header}</Text>
            {/* <Pressable>
              <Icon color={Colors.light.primary} size={25} name="book-mark" />
            </Pressable> */}
          </View>
          <View style={styles.containerCenter}>
            <Image style={{ width: 216, height: 200 }} source={imageUrl} />
          </View>
          <View>
            <HTMLView
              renderNode={RenderNodeSize16}
              value={`<p>${translations.carenav_intro_body_1}</p>`}
            />
          </View>
        </View>

        <View style={styles.container}>
          <Button onPress={handlePress}>
            <Text color={Colors.white}>
              {isUserDataRecolected
                ? translations.see_results_button
                : translations.carenav_intro_button}
            </Text>
          </Button>
        </View>

        <View style={styles.container}>
          <Text size={20} style={styles.paragraph}>
            {translations.carenav_intro_body_2}
          </Text>
          <HTMLView
            renderNode={RenderNodeSize16}
            value={`<p>${translations.carenav_intro_body_3}</p>`}
          />
        </View>

        <View>
          <ExpandedText
            style={styles.expandedText}
            label={translations.carenav_intro_lower_level_header_1}
            labelProps={{
              weight: 700,
              color: Colors.light.primary,
            }}
            isExpanded={expandedId === 1}
            onExpand={() => handleExpand(1)}
            icon={{ size: 16 }}>
            <HTMLView
              style={styles.HTMLView}
              renderNode={RenderNodeSize16}
              value={`<p>${translations.carenav_intro_lower_level_body_1}</p>`}
              onLinkPress={url => {
                navigation.navigate('WebViewPage', {
                  url: url,
                });
              }}
            />
          </ExpandedText>

          <ExpandedText
            style={styles.expandedText}
            label={translations.carenav_intro_lower_level_header_2}
            labelProps={{
              weight: 700,
              color: Colors.light.primary,
            }}
            isExpanded={expandedId === 2}
            onExpand={() => handleExpand(2)}
            icon={{ size: 16 }}>
            <HTMLView
              style={styles.HTMLView}
              renderNode={RenderNodeSize16}
              value={`<p>${translations.carenav_intro_lower_level_body_2}</p>`}
              onLinkPress={url =>
                navigation.navigate('WebViewPage', {
                  url: url,
                })
              }
            />
          </ExpandedText>

          <ExpandedText
            style={styles.expandedText}
            label={translations.carenav_intro_lower_level_header_3}
            labelProps={{
              weight: 700,
              color: Colors.light.primary,
            }}
            isExpanded={expandedId === 3}
            onExpand={() => handleExpand(3)}
            icon={{ size: 16 }}>
            <HTMLView
              style={styles.HTMLView}
              renderNode={RenderNodeSize16}
              value={`<p>${translations.carenav_intro_lower_level_body_3}</p>`}
              onLinkPress={url =>
                navigation.navigate('WebViewPage', {
                  url: url,
                })
              }
            />
          </ExpandedText>
        </View>

        <View style={styles.container}>
          <Button onPress={handlePress}>
            <Text color={Colors.white}>
              {isUserDataRecolected
                ? translations.see_results_button
                : translations.carenav_intro_button}
            </Text>
          </Button>
        </View>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
  },
  expandedText: {
    padding: 24,
    backgroundColor: Colors.white,
    borderColor: Colors.black,
    borderWidth: 1,
  },
  HTMLView: {
    marginTop: 10,
  },
  paragraph: {
    marginVertical: 6,
  },
  containerCenter: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  underline: {
    textDecorationLine: 'underline',
  },
});

export default WelcomePage;
