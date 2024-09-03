import Colors from '@/lib/constants/Colors';
import {
  Text as DefaultText,
  type TextProps,
  TextStyle,
  ColorValue,
} from 'react-native';

export type CustomTextProps = TextProps & {
  color?: ColorValue;
  size?: number;
  weight?: TextStyle['fontWeight'];
  lineHeight?: number;
};

export const Text = (props: CustomTextProps) => {
  const {
    style,
    color = Colors.black,
    weight = 'normal',
    lineHeight,
    size = 16,
    ...rest
  } = props;

  return (
    <DefaultText
      style={[
        {
          color: color,
          fontSize: size,
          fontWeight: weight,
          lineHeight: lineHeight ? lineHeight : size + 4,
        },
        style,
      ]}
      {...rest}
    />
  );
};
