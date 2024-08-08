import {Text, type TextProps, StyleSheet} from 'react-native';

export type CustomTextProps = TextProps;

export function CustomText(props: CustomTextProps) {
  const {style, ...rest} = props;

  return <Text style={[styles.default, style]} {...rest} />;
}

const fontFamily: string = 'Montserrat';

const styles = StyleSheet.create({
  default: {
    fontFamily: fontFamily,
  },
});
