import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import BoxProviderItem from '@/components/complex/BoxProviderItem';
import { AlertBox } from '@/components/ui/AlertBox';
import { Text } from '@/components/ui/CustomText';
import { getProviders } from '@/adapters/providers';
import { Button } from '@/components/ui/Button';

type ProfileScreenProps = {
  navigation: any;
};

const ProfileScreen = ({ navigation }: ProfileScreenProps) => {
  useEffect(() => {
    getProviders().then(providers => {
      console.log('providers', providers);
    });
  }, []);
  return (
    <View style={styles.container}>
      <Button onPress={() => navigation.navigate('welcome', { name: 'Jane' })}>
        <Text style={{ color: 'white' }}>Home page</Text>
      </Button>
      <View>
        <AlertBox type="success" title="National">
          <Text>
            These providers serve all states, but accessing care may come with
            some legal risk.
          </Text>
        </AlertBox>
        <BoxProviderItem title="Aid Access via US-based provider in “shield law” state" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default ProfileScreen;
