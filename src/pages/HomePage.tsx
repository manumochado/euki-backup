import {SafeAreaView, View} from 'react-native';
import {NavigationProp, ParamListBase} from '@react-navigation/native';
import InitialForm from '@/components/complex/InitialForm';

type HomeScreenProps = {
  navigation: NavigationProp<ParamListBase>;
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const HomeScreen = (props: HomeScreenProps) => {
  const onCancel = (): void => {
    console.log('cancel', props.navigation);
  };
  return (
    <SafeAreaView>
      <View>
        <InitialForm onCancel={onCancel} />
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;
