import {Button, View} from 'react-native';

type HomeScreenProps = {
  navigation: any;
};

const HomeScreen = ({navigation}: HomeScreenProps) => {
  return (
    <View>
      <Button
        title="Go to Jane's profile"
        onPress={() => navigation.navigate('Profile', {name: 'Jane'})}
      />
    </View>
  );
};

export default HomeScreen;
