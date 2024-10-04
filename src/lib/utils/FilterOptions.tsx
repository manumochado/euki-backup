import { View } from 'react-native';

import Icon from '@/components/ui/Icon';
import { Text } from '@/components/ui/CustomText';
import { RankingIcons } from '@/components/ui/RankingIcons';
import Colors from '@/lib/constants/Colors';
import { USA_STATES } from '@/lib/constants/usaStates';

export const GetCostOptions = () => {
  return [
    {
      key: '200',
      label: (
        <View className="flex-row items-center">
          <RankingIcons value={1} />
          <Text>Below $200</Text>
        </View>
      ),
      value: '200',
    },
    {
      key: '200-500',
      label: (
        <View className="flex-row items-center">
          <RankingIcons value={2} />
          <Text>$200-$500</Text>
        </View>
      ),
      value: '200-500',
    },
    {
      key: '500-1000',
      label: (
        <View className="flex-row items-center">
          <RankingIcons value={4} />
          <Text>$500-$1000</Text>
        </View>
      ),
      value: '500-1000',
    },
    {
      key: '1000',
      label: (
        <View className="flex-row items-center">
          <RankingIcons value={5} />
          <Text>Above $1000</Text>
        </View>
      ),
      value: '1000',
    },
  ];
};

export const GetCareOptions = (translations: any) => {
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

export const GetSupportOptions = (translations: any) => {
  return [
    {
      key: 'financial-support',
      label: (
        <View className="flex-row items-center">
          <Icon
            size={20}
            color={Colors.light.secondary}
            name="financial-support"
          />
          <Text> {translations.filter_support_financial} </Text>
        </View>
      ),
      value: 'financial-support',
    },
    {
      key: 'legal-support',
      label: (
        <View className="flex-row items-center">
          <Icon size={20} color={Colors.light.secondary} name="legal-support" />
          <Text> {translations.filter_support_legal} </Text>
        </View>
      ),
      value: 'legal-support',
    },
    {
      key: 'emotional-support',
      label: (
        <View className="flex-row items-center">
          <Icon
            size={20}
            color={Colors.light.secondary}
            name="emotional-support"
          />
          <Text> {translations.filter_support_emotional} </Text>
        </View>
      ),
      value: 'emotional-support',
    },
    {
      key: 'logistic-support',
      label: (
        <View className="flex-row items-center">
          <Icon
            size={20}
            color={Colors.light.secondary}
            name="logistic-support"
          />
          <Text> {translations.filter_support_logistical} </Text>
        </View>
      ),
      value: 'logistic-support',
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
