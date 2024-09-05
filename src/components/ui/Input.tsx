import Colors from '@/lib/constants/Colors';
import { TextInput, TextInputProps, StyleSheet } from 'react-native';

const Input = (props: TextInputProps) => {
  const { style, ...rest } = props;
  return (
    <TextInput
      placeholderTextColor={Colors.black}
      style={[styles.input, style]}
      {...rest}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    backgroundColor: `${Colors.light.primary}33`,
    borderColor: Colors.light.primary,
    borderWidth: 1,
    color: Colors.black,
    fontSize: 16,
    marginBottom: 16,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
});

export { Input };
