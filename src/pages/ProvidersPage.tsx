import { ScrollView, StyleSheet, View } from 'react-native';

import Colors from '@/lib/constants/Colors';
import BoxProviderItem from '@/components/complex/BoxProviderItem';
import { AlertBox } from '@/components/ui/AlertBox';
import { Text } from '@/components/ui/CustomText';
import {
  useGetProviders,
  useGetTeleHealthProviders,
} from '@/adapters/providers';
import { Button } from '@/components/ui/Button';

type ProfileScreenProps = {
  navigation: any;
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const ProfileScreen = ({ navigation }: ProfileScreenProps) => {
  const { data: providers } = useGetProviders('CA');
  const { data: teleHealthProviders } = useGetTeleHealthProviders('CA');
  return (
    <View style={styles.container}>
      <View>
        <View style={styles.containerButtons}>
          <Button style={styles.buttons} shape="square" color="white">
            <Text color={Colors.black}>PROVIDERS</Text>
          </Button>
          <Button style={styles.buttons} shape="square" color="white">
            <Text color={Colors.black}>SUPPORT</Text>
          </Button>
        </View>
        <View style={styles.containerButtons}>
          <Button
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
          <AlertBox type="success" title="National">
            <Text>
              These providers serve all states, but accessing care may come with
              some legal risk.
            </Text>
          </AlertBox>
          {teleHealthProviders?.telehealthProviders.map(clinic => (
            <View key={clinic.id}>
              <BoxProviderItem title={clinic.name} />
            </View>
          ))}
        </View>
        <View>
          <AlertBox type="success" title="Alabama" />
          {providers?.clinics.map(clinic => (
            <View key={clinic.id}>
              <BoxProviderItem title={clinic.name} />
            </View>
          ))}
        </View>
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
});

export default ProfileScreen;
