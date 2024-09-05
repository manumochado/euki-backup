import { ScrollView, StyleSheet, View } from 'react-native';
import { NavigationProp } from '@react-navigation/native';

import Colors from '@/lib/constants/Colors';
import BoxSuppportItem from '@/components/complex/BoxSupportItem';
import { AlertBox } from '@/components/ui/AlertBox';
import LoadingScreen from '@/components/ui/LoadingScreen';

import { useGetSupports } from '@/adapters/supportAdapters';
import { AppHeader } from '@/components/ui/Header';
import { HeaderProviders } from '@/components/complex/HeaderProviders';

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
      <HeaderProviders />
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
  alertBox: {
    borderTopColor: Colors.black,
    borderTopWidth: 1,
  },
});

export default SupportPage;
