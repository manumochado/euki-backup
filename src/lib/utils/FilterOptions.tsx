import { View } from 'react-native';

import Icon from '@/components/ui/Icon';
import { Text } from '@/components/ui/CustomText';
import { RankingIcons } from '@/components/ui/RankingIcons';
import Colors from '@/lib/constants/Colors';
import { USA_STATES } from '@/lib/constants/usaStates';

export const costOptions = [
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

export const careOptions = [
  {
    key: 'in-clinic',
    label: (
      <View className="flex-row items-center">
        <Icon size={20} color={Colors.light.secondary} name="in-clinic" />
        <Text> In clinic visit </Text>
      </View>
    ),
    value: 'in-clinic',
  },
  {
    key: 'virtual-visit',
    label: (
      <View className="flex-row items-center">
        <Icon size={20} color={Colors.light.secondary} name="virtual-visit" />
        <Text> In Virtual visit </Text>
      </View>
    ),
    value: 'virtual-visit',
  },
  {
    key: 'no-visit-required',
    label: (
      <View className="flex-row items-center">
        <Icon size={20} color={Colors.light.secondary} name="pills-by-mail" />
        <Text> No visit required </Text>
      </View>
    ),
    value: 'no-visit-required',
  },
];

export const supportOptions = [
  {
    key: 'financial-support',
    label: (
      <View className="flex-row items-center">
        <Icon
          size={20}
          color={Colors.light.secondary}
          name="financial-support"
        />
        <Text> Financial </Text>
      </View>
    ),
    value: 'financial-support',
  },
  {
    key: 'legal-support',
    label: (
      <View className="flex-row items-center">
        <Icon size={20} color={Colors.light.secondary} name="legal-support" />
        <Text> Legal </Text>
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
        <Text> Emotional </Text>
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
        <Text> Logistical </Text>
      </View>
    ),
    value: 'logistic-support',
  },
];

export const notesOptions = [
  {
    key: 'notes',
    label: (
      <View className="flex-row items-center">
        <Icon size={20} color={Colors.light.primary} name="edit" />
        <Text> Notes taken </Text>
      </View>
    ),
    value: 'notes',
  },
];

export const statesOptions = Object.keys(USA_STATES).map(key => {
  return {
    label: USA_STATES[key],
    value: key,
  };
});
