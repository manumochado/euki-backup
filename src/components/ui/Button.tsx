import Colors from '@/lib/constants/Colors';
import { ReactNode } from 'react';
import {
  Pressable,
  PressableProps,
  StyleProp,
  StyleSheet,
  ViewStyle,
} from 'react-native';

type ButtonProps = PressableProps & {
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
  onPress?: () => void;
  color?: 'primary' | 'primaryInverse' | 'white';
  shape?: 'default' | 'square';
};

const Button = (props: ButtonProps) => {
  const {
    children,
    onPress,
    shape = 'default',
    color = 'primary',
    style,
    ...rest
  } = props;
  return (
    <Pressable
      style={[
        styles.button,
        styles[color],
        styles[`shape_${shape}`],
        props.disabled && styles.buttonDisabled,
        style,
      ]}
      onPress={onPress}
      {...rest}>
      {children && children}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
  },
  buttonDisabled: {
    backgroundColor: 'gray',
  },
  shape_default: {
    borderRadius: 100,
  },
  shape_square: {
    borderRadius: 0,
  },
  primary: {
    backgroundColor: Colors.light.primary,
  },
  primaryInverse: {
    backgroundColor: Colors.white,
    borderColor: Colors.light.primary,
    borderWidth: 1,
  },
  white: {
    backgroundColor: Colors.white,
    borderColor: Colors.black,
    borderWidth: 1,
  },
});

export { Button };
