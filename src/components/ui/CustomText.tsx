import {Text as DefaultText, type TextProps, StyleSheet} from 'react-native';

export type CustomTextProps = TextProps;

export function Text(props: CustomTextProps) {
  const {style, ...rest} = props;

  return <DefaultText style={[styles.default, style]} {...rest} />;
}

const styles = StyleSheet.create({
  default: {
    fontSize: 16,
  },
});
