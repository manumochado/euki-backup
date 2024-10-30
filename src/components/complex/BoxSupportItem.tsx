import { FC } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';

import Colors from '@/lib/constants/Colors';

import Icon from '@/components/ui/Icon';
import { Text } from '@/components/ui/CustomText';
import { KeyValueType } from '@/schemas/commonShemas';
import { USA_STATES } from '@/lib/constants/usaStates';
import { formatRegionsListAsShortName } from '@/lib/utils/stringUtils';

export type SupportItemSchema = {
  id: string;
  regions: string[];
  name: string;
  services: KeyValueType[];
  urlSlug: string;
  notes?: string;
  state?: keyof typeof USA_STATES;
  stateName?: string[];
};

interface BoxSuppportItemProps {
  support: SupportItemSchema;
  onPress?: Function;
  note: string;
}

const BoxSuppportItem: FC<BoxSuppportItemProps> = (
  props: BoxSuppportItemProps,
) => {
  const { support, onPress, note } = props;

  const handleOnpress = (): void => {
    onPress && onPress(support.urlSlug);
  };

  return (
    <Pressable onPress={handleOnpress} style={styles.container}>
      <View style={[styles.header]}>
        <View className="basis-11/12">
          <Text color={Colors.light.primary}>{support.name}</Text>
          <Text size={14}>{formatRegionsListAsShortName(support.regions)}</Text>
        </View>
        {/* <View className="basis-1/12">
          <Icon size={24} name="pin" color={Colors.light.primary} />
        </View> */}
      </View>
      <View style={styles.body}>
        <View style={styles.containerIcons}>
          {/* {support.services.map(service => (
            <Icon
              key={service}
              size={24}
              name="pills-by-mail"
              color={Colors.light.secondary}
            />
          ))} */}
          <CreateServices services={support.services} />
        </View>
      </View>
      {note && (
        <View className="flex-row items-center" style={[styles.footer]}>
          <Icon size={24} name="pin" color={Colors.light.primary} />
          <Text style={styles.comments} color={Colors.Gray2}>
            {note}
          </Text>
        </View>
      )}
    </Pressable>
  );
};

const CreateServices = (props: { services: KeyValueType[] }) => {
  const { services } = props;

  const hasFinancialSupport = services.some(
    service => service.key === 'gasMoney' || service.key === 'wageReplacement',
  );

  const hasLegalSupport = services.some(
    service => service.key === 'teenJudicialBypass',
  );

  const hasEmotionalSupport = services.some(
    service => service.key === 'emotionalSupport',
  );

  const hasLogisticalSupport = services.some(
    service =>
      service.key === 'childcare' ||
      service.key === 'foodAssistance' ||
      service.key === 'longDistanceTravel' ||
      service.key === 'lodging',
  );

  return (
    <View style={styles.containerIcons}>
      {hasFinancialSupport && (
        <Icon
          key="financial-support"
          size={24}
          name="financial-support"
          color={Colors.light.secondary}
        />
      )}
      {hasLegalSupport && (
        <Icon
          key="legal-support"
          size={24}
          name="legal-support"
          color={Colors.light.secondary}
        />
      )}
      {hasEmotionalSupport && (
        <Icon
          key="emotional-support"
          size={24}
          name="emotional-support"
          color={Colors.light.secondary}
        />
      )}
      {hasLogisticalSupport && (
        <Icon
          key="logistic-support"
          size={24}
          name="logistic-support"
          color={Colors.light.secondary}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderTopColor: Colors.black,
    borderTopWidth: 1,
    backgroundColor: Colors.white,
    paddingVertical: 16,
    paddingHorizontal: 12,
    gap: 12,
  },
  containerIcons: {
    flexDirection: 'row',
    gap: 10,
  },
  header: {
    flexDirection: 'row',
    gap: 12,
  },
  comments: {
    paddingRight: 16,
    fontStyle: 'italic',
    overflow: 'hidden',
    flex: 1,
  },
  body: {},
  footer: {
    position: 'relative',
    paddingTop: 13,
    borderColor: Colors.light.primary,
    borderTopWidth: 1,
    gap: 12,
  },
});

export default BoxSuppportItem;
