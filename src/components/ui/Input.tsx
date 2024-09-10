import Colors from '@/lib/constants/Colors';
import { TextInput, TextInputProps, StyleSheet, View } from 'react-native';
import Icon from '@/components/ui/Icon';

export type InputProps = TextInputProps & {
  variant?: 'default' | 'underline';
  icon?: string;
};

const Input = (props: InputProps) => {
  const { variant = 'default', icon, style, ...rest } = props;
  return (
    <View style={[styles.container, styles[variant]]}>
      {icon && (
        <View style={styles.icon}>
          <Icon color={Colors.light.primary} size={20} name={icon} />
        </View>
      )}

      <TextInput
        placeholder="Start writing your note..."
        placeholderTextColor={Colors.Gray2}
        style={[styles.input, style]}
        {...rest}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginLeft: 16,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  default: {
    backgroundColor: `${Colors.light.primary}33`,
    borderColor: Colors.light.primary,
    borderWidth: 1,
    color: Colors.black,
    marginBottom: 16,
  },
  underline: {
    borderBottomColor: Colors.light.primary,
    borderBottomWidth: 1,
  },
});

export { Input };
