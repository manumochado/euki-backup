import { FC, useContext } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Text } from '@/components/ui/CustomText';
import ModalComponent from '@/components/ui/Modal';
import Colors from '@/lib/constants/Colors';
import HummIcon from '@/assets/svg/humm.svg';
import { LocalizationContext } from '@/components/ui/Translations';

type ErrorModalProps = {
  isVisible: boolean;
  onRetry: () => void;
  onReset: () => void;
};

const ErrorModal: FC<ErrorModalProps> = ({
  isVisible,
  onRetry,
  onReset,
}) => {
  const { translations } = useContext(LocalizationContext);
  return (
    <ModalComponent isVisible={isVisible} hideCloseButton>
      <View style={styles.content}>
        <HummIcon 
          width={95.13}
          height={45.87}
        />
        
        <Text style={styles.message}>
          {translations['error_loading_results']}
        </Text>

        <View style={styles.buttonContainer}>
          <Pressable 
            style={styles.button} 
            onPress={onRetry}
          >
            <Text style={[styles.buttonText, styles.retryText]}>
              {translations['retry']}
            </Text>
          </Pressable>
          
          <Pressable 
            style={styles.button}
            onPress={onReset}
          >
            <Text style={[styles.buttonText, styles.resetText]}>
              {translations['reset']}
            </Text>
          </Pressable>
        </View>
      </View>
    </ModalComponent>
  );
};

const styles = StyleSheet.create({
  content: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  message: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
    textAlign: 'left',
    color: '#000000',
  },
  buttonContainer: {
    width: 280,
    paddingHorizontal: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  button: {
    display: 'flex',
    padding: 8,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 24,
  },
  retryText: {
    color: Colors.light.primary,
  },
  resetText: {
    color: Colors.light.primary,
  }
});

export default ErrorModal; 