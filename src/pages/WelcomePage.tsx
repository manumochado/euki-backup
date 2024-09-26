import { FC, useCallback, useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  View,
  StyleSheet,
  ScrollView,
  Pressable,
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
import Icon from '@/components/ui/Icon';

import useLocalStorage from '@/lib/hooks/useLocalStorage';

const imageUrl: ImageSourcePropType = require('@/assets/images/find_abortion_care_now.png');

type WelcomePageProps = {
  navigation: NavigationProp<ParamListBase>;
};

const WelcomePage: FC<WelcomePageProps> = ({ navigation }) => {
  const { dataStorage, getStoredData } = useLocalStorage();
  const isUserDataRecolected = !!dataStorage;
  const [expandedId, setExpandedId] = useState<number | null>(null);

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
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []),
  );

  return (
    <ScrollView>
      <AppHeader navLink="backToNative" title="Abortion" showBookMark={false} />
      <View style={styles.container}>
        <View className="flex-row justify-between">
          <Text size={20}>Find abortion care now</Text>
          <Pressable>
            <Icon color={Colors.light.primary} size={25} name="book-mark" />
          </Pressable>
        </View>
        <View style={styles.containerCenter}>
          <Image style={{ width: 216, height: 200 }} source={imageUrl} />
        </View>
        <View>
          <Text style={styles.paragraph}>
            Abortion is legally restricted in several US states, which makes it
            difficult for people to safely access care.
          </Text>
          <Text style={styles.paragraph}>
            Euki is here to help you securely find the abortion care you want
            and need—no matter where you live.
          </Text>
        </View>
      </View>

      <View style={styles.container}>
        <Button onPress={handlePress}>
          <Text color={Colors.white}>
            {isUserDataRecolected ? 'SEE CARE RESULTS' : 'FIND CARE NOW'}
          </Text>
        </Button>
      </View>

      <View style={styles.container}>
        <Text size={20} style={styles.paragraph}>
          How Euki helps you find care
        </Text>
        <Text style={styles.paragraph}>
          You may be wondering how Euki finds the best care options for you.
          Here are answers to the most common questions:
        </Text>
      </View>

      <View>
        <ExpandedText
          style={styles.expandedText}
          label="How does Euki protect my privacy as I search for care?"
          labelProps={{
            weight: 700,
            color: Colors.light.primary,
          }}
          isExpanded={expandedId === 1}
          onExpand={() => handleExpand(1)}
          icon={{ size: 16 }}>
          <Text weight={700} style={styles.paragraph}>
            Personal information
          </Text>
          <Text style={styles.paragraph}>
            Euki needs to know some personal information to present relevant
            care and support options for you. This includes zip code and
            gestational age.
          </Text>
          <Text style={styles.paragraph}>
            Euki does not store this information anywhere—it is only used to
            filter your options for care and support.
          </Text>

          <Text weight={700} style={styles.paragraph}>
            External links
          </Text>
          <Text style={styles.paragraph}>
            When you click a link in Euki’s Care Navigator, it will open in a
            secure, in-app browser. Because links don’t open in the browser you
            usually use, they will leave no search history on your device.
          </Text>

          <Text weight={700} style={styles.paragraph}>
            Privacy policy
          </Text>
          <Text style={styles.paragraph}>
            Read more about how Euki protects your privacy when using other
            parts of the app.
          </Text>
        </ExpandedText>

        <ExpandedText
          style={styles.expandedText}
          label="Where does Euki get information about care options?"
          labelProps={{
            weight: 700,
            color: Colors.light.primary,
          }}
          isExpanded={expandedId === 2}
          onExpand={() => handleExpand(2)}
          icon={{ size: 16 }}>
          <Text style={styles.paragraph}>
            Euki’s Care Navigator uses information from{' '}
            <Text style={styles.underline}>I Need an A</Text>, a nonprofit that
            maintains an up-to-date database of abortion care providers and
            support organizations.
          </Text>
          <Text style={styles.paragraph}>
            Euki continuously updates the information from I Need an A in the
            app, and these updates will automatically be reflected in your Care
            Navigator search results.
          </Text>
          <Text style={styles.paragraph}>
            Searches in the Care Navigator cannot be traced, and all search
            results or data entered are stored locally in Euki.
          </Text>
        </ExpandedText>

        <ExpandedText
          style={styles.expandedText}
          label="What care options are available to people in restrictive states?"
          labelProps={{
            weight: 700,
            color: Colors.light.primary,
          }}
          isExpanded={expandedId === 3}
          onExpand={() => handleExpand(3)}
          icon={{ size: 16 }}>
          <Text style={styles.paragraph}>
            People in states where abortion is banned or restricted still have
            options for care.
          </Text>
          <Text>Travel out of state</Text>
          <Text>
            One option is traveling to a state where abortion is legal. Travel
            can be expensive, but there are ways to get financial and logistical
            support (like transportation, child care, etc.) through practical
            support organizations (PSOs). The Care Navigator lists several PSOs
            that offer a wide range of support options.
          </Text>
          <Text className="mt-3">Medication abortion</Text>
          <Text>
            If someone is less than 10 weeks pregnant, they can order abortion
            pills online. Abortion pills are medically safe and effective, but
            receiving them in the mail may come with legal risk depending on the
            state.
          </Text>
        </ExpandedText>
      </View>

      <View style={styles.container}>
        <Button onPress={handlePress}>
          <Text color={Colors.white}>
            {isUserDataRecolected ? 'SEE CARE RESULTS' : 'FIND CARE NOW'}
          </Text>
        </Button>
      </View>
    </ScrollView>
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
