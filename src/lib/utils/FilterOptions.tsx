import { View } from 'react-native';

import Icon from '@/components/ui/Icon';
import { Text } from '@/components/ui/CustomText';
import Colors from '@/lib/constants/Colors';
import { USA_STATES } from '@/lib/constants/usaStates';

export const GetAbortionTypeOptions = (translations: any) => {
  return [
    {
      key: 'medication-abortion',
      label: (
        <View className="flex-row items-center">
          <Icon
            size={20}
            color={Colors.light.secondary}
            name="medication-abortion"
          />
          <Text> {translations.filter_abortion_type_medication} </Text>
        </View>
      ),
      value: 'medication-abortion',
    },
    {
      key: 'procedural-abortion',
      label: (
        <View className="flex-row items-center">
          <Icon
            size={20}
            color={Colors.light.secondary}
            name="procedural-abortion"
          />
          <Text> {translations.filter_abortion_type_procedural} </Text>
        </View>
      ),
      value: 'procedural-abortion',
    },
  ];
};

export const GetModelOfCareOptions = (translations: any) => {
  return [
    {
      key: 'in-clinic',
      label: (
        <View className="flex-row items-center">
          <Icon size={20} color={Colors.light.secondary} name="in-clinic" />
          <Text> {translations.filter_model_in_clinic} </Text>
        </View>
      ),
      value: 'in-clinic',
    },
    {
      key: 'virtual-visit',
      label: (
        <View className="flex-row items-center">
          <Icon size={20} color={Colors.light.secondary} name="virtual-visit" />
          <Text> {translations.filter_model_virtual} </Text>
        </View>
      ),
      value: 'virtual-visit',
    },
    {
      key: 'no-visit-required',
      label: (
        <View className="flex-row items-center">
          <Icon size={20} color={Colors.light.secondary} name="pills-by-mail" />
          <Text> {translations.no_visit_required} </Text>
        </View>
      ),
      value: 'no-visit-required',
    },
  ];
};

export const GetNotesOptions = (translations: any) => {
  return [
    {
      key: 'notes',
      label: (
        <View className="flex-row items-center">
          <Icon size={20} color={Colors.light.primary} name="edit" />
          <Text> {translations.filter_notestaken_mynotes} </Text>
        </View>
      ),
      value: 'notes',
    },
  ];
};

export const GetstatesOptions = () => {
  return Object.keys(USA_STATES).map(key => {
    return {
      label: USA_STATES[key],
      value: key,
    };
  });
};
