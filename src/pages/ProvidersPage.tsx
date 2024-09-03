import { ScrollView, StyleSheet, View } from 'react-native';
import { NavigationProp } from '@react-navigation/native';

import Colors from '@/lib/constants/Colors';

import BoxProviderItem from '@/components/complex/BoxProviderItem';
import { AlertBox } from '@/components/ui/AlertBox';
import { Text } from '@/components/ui/CustomText';
import { Button } from '@/components/ui/Button';
import LoadingScreen from '@/components/ui/LoadingScreen';
import { AppHeader } from '@/components/ui/Header';

import {
  useGetProviders,
  useGetTeleHealthProviders,
} from '@/adapters/providersAdapters';

type ProfileScreenProps = {
  navigation: NavigationProp<any>;
};

const ProfileScreen = ({ navigation }: ProfileScreenProps) => {
  const getProvidersPayload = {
    state: 'CA',
    locale: 'en-US',
  };
  const { data: providers, isLoading: isLoadingProviders } =
    useGetProviders(getProvidersPayload);

  const { data: teleHealthProviders, isLoading: isLoadingTeleProviders } =
    useGetTeleHealthProviders(getProvidersPayload);

  if (isLoadingProviders || isLoadingTeleProviders) {
    return <LoadingScreen />;
  }

  const handleOnPressProvider = (
    urlSlug: string,
    providerType: string,
  ): void => {
    navigation.navigate('providerDetail', {
      urlSlug,
      providerType,
    });
  };

  return (
    <View style={styles.container}>
      <AppHeader navLink="welcome" title="Find care" />
      <View>
        <View style={styles.containerButtons}>
          <Button
            onPress={() => {
              navigation.navigate('providers');
            }}
            style={styles.buttons}
            shape="square"
            color="white">
            <Text color={Colors.black}>PROVIDERS</Text>
          </Button>
          <Button
            onPress={() => {
              navigation.navigate('support');
            }}
            style={styles.buttons}
            shape="square"
            color="white">
            <Text color={Colors.black}>SUPPORT</Text>
          </Button>
        </View>
        <View style={styles.containerButtons}>
          <Button
            onPress={() => navigation.navigate('welcome')}
            style={[styles.buttons, styles.buttons_simple, styles.buttons_left]}
            shape="square"
            color="white"
            className="items-end">
            <Text color={Colors.black}>EDIT ANSWERS</Text>
          </Button>
          <Button
            style={[
              styles.buttons,
              styles.buttons_simple,
              styles.buttons_right,
            ]}
            shape="square"
            color="white"
            className="items-end">
            <Text color={Colors.black}>FILTER</Text>
          </Button>
        </View>
      </View>
      <ScrollView>
        <View>
          <AlertBox style={styles.alertBox} type="success" title="National">
            <Text>
              These providers serve all states, but accessing care may come with
              some legal risk.
            </Text>
          </AlertBox>
          {teleHealthProviders?.clinics.map(clinic => (
            <View key={clinic.id}>
              <BoxProviderItem
                onPress={handleOnPressProvider}
                provider={clinic}
              />
            </View>
          ))}
        </View>

        {providers?.map(({ state, stateName, clinics }) => (
          <View key={state}>
            <AlertBox
              style={styles.alertBox}
              type="success"
              title={stateName}
            />
            {clinics?.map(clinic => (
              <View key={clinic.id}>
                <BoxProviderItem
                  onPress={handleOnPressProvider}
                  provider={clinic}
                />
              </View>
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerButtons: {
    flexDirection: 'row',
    borderBottomColor: Colors.black,
    borderBottomWidth: 1,
  },
  buttons: {
    width: '50%',
  },
  buttons_simple: {
    borderWidth: 0,
  },
  buttons_left: {
    alignItems: 'flex-start',
  },
  buttons_right: {
    alignItems: 'flex-end',
  },
  alertBox: {
    borderTopColor: Colors.black,
    borderTopWidth: 1,
  },
});

export default ProfileScreen;
