import { ScrollView, StyleSheet, View } from 'react-native';

import BoxProviderItem from '@/components/complex/BoxProviderItem';
import { AlertBox } from '@/components/ui/AlertBox';
import { Text } from '@/components/ui/CustomText';
import { useGetProviders } from '@/adapters/providers';

type ProfileScreenProps = {
  navigation: any;
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const ProfileScreen = ({ navigation }: ProfileScreenProps) => {
  const { data } = useGetProviders('CA');
  return (
    <View style={styles.container}>
      <ScrollView>
        <View>
          <AlertBox type="success" title="National">
            <Text>
              These providers serve all states, but accessing care may come with
              some legal risk.
            </Text>
          </AlertBox>
        </View>
        {data?.clinics.map(clinic => (
          <View>
            <BoxProviderItem clinic={clinic} />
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
});

export default ProfileScreen;
