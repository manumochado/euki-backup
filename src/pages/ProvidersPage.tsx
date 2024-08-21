import { SafeAreaView, View } from 'react-native';
import BoxProviderItem from '@/components/complex/BoxProviderItem';
import { AlertBox } from '@/components/ui/AlertBox';
import { Text } from '@/components/ui/CustomText';

type ProfileScreenProps = {
  navigation: any;
};

const ProfileScreen = ({ navigation }: ProfileScreenProps) => {
  return (
    <SafeAreaView>
      <View>
        {/* <Button
          title="Go to Welcome Page"
          onPress={() => navigation.navigate('welcome', { name: 'Jane' })}
        /> */}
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
    </SafeAreaView>
  );
};

export default ProfileScreen;
