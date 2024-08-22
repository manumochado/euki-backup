import {
  Image,
  ImageSourcePropType,
  View,
  StyleSheet,
  ScrollView,
  NativeModules,
} from 'react-native';
import { NavigationProp, ParamListBase } from '@react-navigation/native';
import InitialForm from '@/components/complex/initialForm/InitialForm';
import { useState } from 'react';
import { Text } from '@/components/ui/CustomText';
import { Button } from '@/components/ui/Button';
import Colors from '@/lib/constants/Colors';

const imageUrl: ImageSourcePropType = require('@/assets/images/find_abortion_care_now.png');

type WelcomePageProps = {
  onActionCLick(): void;
};

const WelcomePage = (props: WelcomePageProps) => {
  const { onActionCLick } = props;
  const handlePress = (): void => {
    onActionCLick();
  };
  return (
    <View style={stylesWelcome.container}>
      <ScrollView>
        <Text size={20}>Find abortion care now</Text>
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
        <View style={stylesWelcome.buttonContainer}>
          <Button onPress={handlePress}>
            <Text color={Colors.white}>Find care now</Text>
          </Button>
        </View>

        <View>
          <Text
            weight={500}
            color={Colors.light.primary}
            style={stylesWelcome.buttonContainer}>
            How does Euki protect my privacy as I search for care?
          </Text>
          <Text weight={500} style={stylesWelcome.paragraph}>
            Personal information
          </Text>
          <Text style={stylesWelcome.paragraph}>
            Euki needs to know some personal information to present relevant
            care and support options for you. This includes zip code and
            gestational age.
          </Text>
          <Text weight={500} style={stylesWelcome.paragraph}>
            External links
          </Text>
          <Text style={stylesWelcome.paragraph}>
            When you click a link in Euki’s Care Navigator, it will open in a
            secure, in-app browser. Because links don’t open in the browser you
            usually use, they will leave no search history on your device.
          </Text>
          <Text weight={500} style={stylesWelcome.paragraph}>
            Privacy policy
          </Text>
          <Text style={stylesWelcome.paragraph}>
            Read more about how Euki protects your privacy when using other
            parts of the app.
          </Text>
        </View>

        <View>
          <Text
            weight={500}
            color={Colors.light.primary}
            style={stylesWelcome.buttonContainer}>
            Where does Euki get information about care options?
          </Text>
          <Text style={stylesWelcome.paragraph}>
            Euki’s Care Navigator uses information from I Need an A, a nonprofit
            that maintains an up-to-date database of abortion care providers and
            support organizations.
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
        </View>

        <View>
          <Text
            weight={500}
            color={Colors.light.primary}
            style={stylesWelcome.buttonContainer}>
            What care options are available to people in restrictive states?
          </Text>
          <Text style={stylesWelcome.paragraph}>
            People in states where abortion is banned or restricted still have
            options for care.
          </Text>
          <Text style={stylesWelcome.paragraph}>
            Travel out of stateOne option is traveling to a state where abortion
            is legal. Travel can be expensive, but there are ways to get
            financial and logistical support (like transportation, child care,
            etc.) through practical support organizations (PSOs). The Care
            Navigator lists several PSOs that offer a wide range of support
            options.
          </Text>
          <Text style={stylesWelcome.paragraph}>
            Medication abortionIf someone is less than 10 weeks pregnant, they
            can order abortion pills online. Abortion pills are medically safe
            and effective, but receiving them in the mail may come with legal
            risk depending on the state.
          </Text>
        </View>
        <View style={stylesWelcome.buttonContainer}>
          <Button onPress={handlePress}>
            <Text color={Colors.white}>Find care now</Text>
          </Button>
        </View>
      </ScrollView>
    </View>
  );
};

type HomeScreenProps = {
  navigation: NavigationProp<ParamListBase>;
};

const HomeScreen = (props: HomeScreenProps) => {
  const [showInitalForm, setShowInitalForm] = useState(false);
  const onCancel = (): void => {
    console.log('cancel', props.navigation);
    setShowInitalForm(false);
    NativeModules.EukiNavigation.dismiss();
  };
  const onActionCLick = (): void => {
    setShowInitalForm(true);
  };
  return (
    <View style={stylesHomeScreen.container}>
      {showInitalForm ? (
        <InitialForm onCancel={onCancel} />
      ) : (
        <WelcomePage onActionCLick={onActionCLick} />
      )}
    </View>
  );
};

const stylesHomeScreen = StyleSheet.create({
  container: {
    flex: 1,
  },
});

const stylesWelcome = StyleSheet.create({
  container: {
    padding: 24,
  },
  paragraph: {
    marginVertical: 6,
  },
  containerCenter: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonContainer: {
    marginVertical: 24,
  },
});

export default HomeScreen;
