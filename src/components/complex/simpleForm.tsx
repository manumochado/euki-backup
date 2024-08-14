import { View, TextInput, Button } from 'react-native';
import { useForm, Controller, SubmitHandler } from 'react-hook-form';

import Colors from '@/lib/constants/Colors';
import { Text } from '@/components/ui/CustomText';

interface FormValues {
  firstName: string;
  lastName: string;
}

const SimpleForm = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      firstName: '',
      lastName: '',
    },
  });

  const onSubmit: SubmitHandler<FormValues> = data => {
    console.log('XXXXXXXXX', data);
  };

  return (
    <View>
      <Controller
        control={control}
        rules={{ required: true }}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            placeholder="First name"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
          />
        )}
        name="firstName"
      />
      {errors.firstName && (
        <Text color={Colors.light.errorText} size={12}>
          This is required.
        </Text>
      )}

      <Controller
        control={control}
        rules={{ maxLength: 100 }}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            placeholder="Last name"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
          />
        )}
        name="lastName"
      />
      {errors.lastName && (
        <Text color={Colors.light.errorText} size={12}>
          Max length is 100 characters.
        </Text>
      )}

      <Button title="Submit" onPress={handleSubmit(onSubmit)} />
    </View>
  );
};

export default SimpleForm;
