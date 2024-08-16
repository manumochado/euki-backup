import Colors from '@/lib/constants/Colors';
import { ReactNode } from 'react';
import { Pressable, PressableProps, StyleSheet } from 'react-native';

type ButtonProps = PressableProps & {
  children?: ReactNode;
  onPress?: () => void;
  type?: 'primary' | 'primaryInverse';
};

const Button = (props: ButtonProps) => {
  const { children, onPress, type = 'primary', ...rest } = props;
  return (
    <Pressable
      style={[
        styles.button,
        styles[type],
        props.disabled && styles.buttonDisabled,
      ]}
      className="items-center justify-center rounded-md bg-slate-300 p-3"
      onPress={onPress}
      {...rest}>
      {children && children}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    color: Colors.white,
    borderRadius: 100,
  },
  buttonDisabled: {
    backgroundColor: 'gray',
  },
  primary: {
    backgroundColor: Colors.light.primary,
  },
  primaryInverse: {
    backgroundColor: Colors.white,
    borderColor: Colors.light.primary,
    borderWidth: 1,
  },
});

export { Button };
