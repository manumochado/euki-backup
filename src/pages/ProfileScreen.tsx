import { Button, SafeAreaView, View } from 'react-native';

type ProfileScreenProps = {
  navigation: any;
};

const ProfileScreen = ({ navigation }: ProfileScreenProps) => {
  return (
    <SafeAreaView>
      <View>
        <Button
          title="Go to Jane's profile"
          onPress={() => navigation.navigate('Profile', { name: 'Jane' })}
        />
      </View>
    </SafeAreaView>
  );
};

export default ProfileScreen;
