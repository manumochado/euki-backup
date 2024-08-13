import {useState} from 'react';
import ModalComponent from '@/components/ui/Modal';
import {SafeAreaView, View} from 'react-native';
import {NavigationProp, ParamListBase} from '@react-navigation/native';
import {Button} from '@/components/ui/Button';
import {Text} from '@/components/ui/CustomText';
import {ProgressBar} from '@/components/ui/ProgressBar';

type HomeScreenProps = {
  navigation: NavigationProp<ParamListBase>;
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const HomeScreen = (props: HomeScreenProps) => {
  const [modalVisible, setModalVisible] = useState<boolean>(true);
  return (
    <SafeAreaView>
      <View>
        <ModalComponent isVisible={modalVisible}>
          <View>
            <Button onPress={() => setModalVisible(!modalVisible)}>
              <Text>CloseModal</Text>
            </Button>
            <ProgressBar progress={10} />
          </View>
        </ModalComponent>
        <Button onPress={() => setModalVisible(!modalVisible)}>
          <Text>OPEN MODAL</Text>
        </Button>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;
