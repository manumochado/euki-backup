import Colors from '@/lib/constants/Colors';
import {Alert, Modal, StyleSheet, View} from 'react-native';
import {blue} from 'react-native-reanimated/lib/typescript/Colors';

type ModalProps = {
  children?: React.ReactNode;
  isVisible?: boolean;
};

const ModalComponent = (props: ModalProps) => {
  const {children, isVisible = false} = props;
  // const [modalVisible, setModalVisible] = useState(isVisible);
  return (
    <View style={styles.centeredView}>
      <Modal
        animationType="slide"
        transparent={true}
        visible={isVisible}
        onRequestClose={() => {
          Alert.alert('Modal has been closed.');
        }}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>{children && children}</View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  modalView: {
    margin: 20,
    borderRadius: 20,
    padding: 35,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    backgroundColor: Colors.white,
    width: '100%',
    height: '100%',
  },
});

export default ModalComponent;
