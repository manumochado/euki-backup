import {Button, View} from 'react-native';

type ProfileScreenProps = {
  navigation: any;
};

const ProfileScreen = ({navigation}: ProfileScreenProps) => {
  return (
    <View>
      <Button
        title="Go to Jane's profile"
        onPress={() => navigation.navigate('Profile', {name: 'Jane'})}
      />
    </View>
  );
};

export default ProfileScreen;
