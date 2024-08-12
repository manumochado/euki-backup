import {Button, View, Text} from 'react-native';

type HomeScreenProps = {
  navigation: any;
};

const HomeScreen = ({navigation}: HomeScreenProps) => {
  return (
    <View className="bg-red-600">
      <Text>HOLA</Text>
      <Button
        title="Go to Jane's profile"
        onPress={() => navigation.navigate('Profile', {name: 'Jane'})}
      />
    </View>
  );
};

export default HomeScreen;
