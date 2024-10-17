import Colors from '@/lib/constants/Colors';
import { FC } from 'react';
import { Alert, Modal, Pressable, StyleSheet, View } from 'react-native';
import Icon from './Icon';

type ModalProps = {
  children?: React.ReactNode;
  isVisible?: boolean;
  onClose?: () => void;
};

const ModalComponent: FC<ModalProps> = ({
  children,
  isVisible = false,
  onClose,
}) => {
  const handleOnCLose = (): void => {
    onClose && onClose();
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={isVisible}
      onRequestClose={() => {
        Alert.alert('Modal has been closed.');
      }}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Pressable
            className="absolute right-0 top-0 p-5"
            onPress={handleOnCLose}>
            <Icon color={Colors.light.primary} size={20} name="close-x" />
          </Pressable>
          {children && children}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    position: 'relative',
    flex: 1,
    justifyContent: 'center',
    padding: 30,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalView: {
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
    // width: '100%',
    // height: '100%',
  },
});

export default ModalComponent;
