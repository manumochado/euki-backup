import { ScrollView, StyleSheet, View } from 'react-native';
import { NavigationProp } from '@react-navigation/native';

import Colors from '@/lib/constants/Colors';
import BoxSuppportItem from '@/components/complex/BoxSupportItem';
import { AlertBox } from '@/components/ui/AlertBox';
import { Text } from '@/components/ui/CustomText';
import { Button } from '@/components/ui/Button';
import LoadingScreen from '@/components/ui/LoadingScreen';

import { useGetSupports } from '@/adapters/supportAdapters';
import { AppHeader } from '@/components/ui/Header';

type ProfileScreenProps = {
  navigation: NavigationProp<any>;
};

const SupportPage = ({ navigation }: ProfileScreenProps) => {
  const getProvidersPayload = {
    state: 'CA',
    locale: 'en-US',
  };
  const { data, isLoading } = useGetSupports(getProvidersPayload);

  if (isLoading) {
    return <LoadingScreen />;
  }

  const handleOnPressSupport = (urlSlug: string): void => {
    navigation.navigate('supportDetail', {
      urlSlug,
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
        {data?.map(({ state, stateName, supports }) => (
          <View key={state}>
            <AlertBox
              style={styles.alertBox}
              type="success"
              title={stateName}
            />
            {supports?.map(support => (
              <View key={support.id}>
                <BoxSuppportItem
                  onPress={handleOnPressSupport}
                  support={support}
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

export default SupportPage;
