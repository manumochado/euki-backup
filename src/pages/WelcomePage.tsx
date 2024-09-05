import { FC, useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  View,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';
import { NavigationProp, ParamListBase } from '@react-navigation/native';

import Colors from '@/lib/constants/Colors';

import { AppHeader } from '@/components/ui/Header';
import { Button } from '@/components/ui/Button';
import { ExpandedText } from '@/components/ui/ExpandedText';
import { Text } from '@/components/ui/CustomText';
import Icon from '@/components/ui/Icon';
import InitialForm from '@/components/complex/initialForm/InitialForm';

const imageUrl: ImageSourcePropType = require('@/assets/images/find_abortion_care_now.png');

type WelcomePageProps = {
  onActionClick(): void;
};

const WelcomePage = (props: WelcomePageProps) => {
  const { onActionClick } = props;
  const handlePress = (): void => {
    onActionClick();
  };
  return (
    <ScrollView>
      <AppHeader navLink="welcome" title="Abortion" showBookMark={false} />
      <View style={stylesWelcome.container}>
        <View className="flex-row justify-between">
          <Text size={20}>Find abortion care now</Text>
          <Pressable>
            <Icon color={Colors.light.primary} size={25} name="book-mark" />
          </Pressable>
        </View>
        <View style={stylesWelcome.containerCenter}>
          <Image style={{ width: 216, height: 200 }} source={imageUrl} />
        </View>
        <View>
          <Text style={stylesWelcome.paragraph}>
            Abortion is legally restricted in several US states, which makes it
            difficult for people to safely access care.
          </Text>
          <Text style={stylesWelcome.paragraph}>
            Euki is here to help you securely find the abortion care you want
            and need—no matter where you live.
          </Text>
        </View>
      </View>

      <View style={stylesWelcome.container}>
        <Button onPress={handlePress}>
          <Text color={Colors.white}>FIND CARE NOW</Text>
        </Button>
      </View>

      <View style={stylesWelcome.container}>
        <Text size={20} style={stylesWelcome.paragraph}>
          How Euki helps you find care
        </Text>
        <Text style={stylesWelcome.paragraph}>
          You may be wondering how Euki finds the best care options for you.
          Here are answers to the most common questions:
        </Text>
      </View>

      <View>
        <ExpandedText
          style={stylesWelcome.expandedText}
          label="How does Euki protect my privacy as I search for care?"
          labelProps={{
            weight: 700,
            color: Colors.light.primary,
          }}
          icon={{ size: 16 }}>
          <Text weight={700} style={stylesWelcome.paragraph}>
            Personal information
          </Text>
          <Text style={stylesWelcome.paragraph}>
            Euki needs to know some personal information to present relevant
            care and support options for you. This includes zip code and
            gestational age.
          </Text>
          <Text style={stylesWelcome.paragraph}>
            Euki does not store this information anywhere—it is only used to
            filter your options for care and support.
          </Text>

          <Text weight={700} style={stylesWelcome.paragraph}>
            External links
          </Text>
          <Text style={stylesWelcome.paragraph}>
            When you click a link in Euki’s Care Navigator, it will open in a
            secure, in-app browser. Because links don’t open in the browser you
            usually use, they will leave no search history on your device.
          </Text>

          <Text weight={700} style={stylesWelcome.paragraph}>
            Privacy policy
          </Text>
          <Text style={stylesWelcome.paragraph}>
            Read more about how Euki protects your privacy when using other
            parts of the app.
          </Text>
        </ExpandedText>

        <ExpandedText
          style={stylesWelcome.expandedText}
          label="Where does Euki get information about care options?"
          labelProps={{
            weight: 700,
            color: Colors.light.primary,
          }}
          icon={{ size: 16 }}>
          <Text style={stylesWelcome.paragraph}>
            Euki’s Care Navigator uses information from{' '}
            <Text style={stylesWelcome.underline}>I Need an A</Text>, a
            nonprofit that maintains an up-to-date database of abortion care
            providers and support organizations.
          </Text>
          <Text style={stylesWelcome.paragraph}>
            Euki continuously updates the information from I Need an A in the
            app, and these updates will automatically be reflected in your Care
            Navigator search results.
          </Text>
          <Text style={stylesWelcome.paragraph}>
            Searches in the Care Navigator cannot be traced, and all search
            results or data entered are stored locally in Euki.
          </Text>
        </ExpandedText>

        <ExpandedText
          style={stylesWelcome.expandedText}
          label="What care options are available to people in restrictive states?"
          labelProps={{
            weight: 700,
            color: Colors.light.primary,
          }}
          icon={{ size: 16 }}>
          <Text style={stylesWelcome.paragraph}>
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

      <View style={stylesWelcome.container}>
        <Button onPress={handlePress}>
          <Text color={Colors.white}>FIND CARE NOW</Text>
        </Button>
      </View>
    </ScrollView>
  );
};

type HomeScreenProps = {
  navigation: NavigationProp<ParamListBase>;
};

const HomeScreen: FC<HomeScreenProps> = ({ navigation }) => {
  // const { latestBleedingTracking } = route.params;
  const [showInitalForm, setShowInitalForm] = useState(false);

  const onCancel = (): void => {
    navigation.navigate('providers');
  };

  const onActionClick = (): void => {
    setShowInitalForm(true);
  };

  return (
    <View style={stylesHomeScreen.container}>
      {showInitalForm ? (
        <InitialForm onCancel={onCancel} />
      ) : (
        <WelcomePage onActionClick={onActionClick} />
      )}
    </View>
  );
};

const stylesHomeScreen = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    flex: 1,
  },
});

const stylesWelcome = StyleSheet.create({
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

export default HomeScreen;
