import {Pressable, PressableProps} from 'react-native';

type ButtonProps = PressableProps & {
  children?: React.ReactNode;
  onPress?: () => void;
};

const Button = (props: ButtonProps) => {
  const {onPress, children, ...rest} = props;
  return (
    <Pressable onPress={onPress} {...rest}>
      {children && children}
    </Pressable>
  );
};

export default Button;
