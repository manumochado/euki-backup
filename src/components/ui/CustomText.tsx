import Colors from '@/lib/constants/Colors';
import { Text as DefaultText, type TextProps, ColorValue } from 'react-native';

export type CustomTextProps = TextProps & {
  color?: ColorValue;
  size?: number;
};

export const Text = (props: CustomTextProps) => {
  const { style, color = Colors.black, size = 16, ...rest } = props;

  return (
    <DefaultText style={[{ color: color, fontSize: size }, style]} {...rest} />
  );
};
