import { FC } from 'react';
import { View, StyleSheet } from 'react-native';

import { ClinicSchema } from '@/schemas/provider';

import Colors from '@/lib/constants/Colors';
import Icon from '@/components/ui/Icon';
import { Text } from '@/components/ui/CustomText';

interface BoxProviderItemProps {
  clinic: ClinicSchema;
}

const BoxProviderItem: FC<BoxProviderItemProps> = (
  props: BoxProviderItemProps,
) => {
  const { clinic } = props;
  return (
    <View style={styles.container}>
      <View style={[styles.header]}>
        <View className="basis-11/12">
          <Text color={Colors.light.primary}>{clinic.name}</Text>
          <Text size={14}>Online provider, no travel required</Text>
        </View>
        <View className="basis-1/12">
          <Icon size={24} name="pin" color={Colors.light.primary} />
        </View>
      </View>
      <View style={styles.body}>
        <View style={styles.justifyBetween}>
          <View style={[styles.inlineItems]}>
            <Icon
              size={24}
              name="medication-abortion"
              color={Colors.light.secondary}
            />
            <Text>Medication: </Text>
            <Icon
              size={24}
              name="pills-by-mail"
              color={Colors.light.secondary}
            />
          </View>
          <View style={[styles.inlineItems]}>
            {/* TODO STARS COMPONENT */}
            <Icon name="dollar-sign" color={Colors.light.secondary} />
            <Icon name="dollar-sign" color={Colors.light.secondary} />
            <Icon name="dollar-sign" color={Colors.light.secondary} />
            <Icon name="dollar-sign" color={Colors.light.secondary} />
            <Icon name="dollar-sign" color={Colors.light.secondary} />
          </View>
        </View>
      </View>
      <View style={[styles.inlineItems, styles.footer]}>
        <Icon size={24} name="pin" color={Colors.light.primary} />
        <Text style={styles.comments} color={Colors.Gray2}>
          I like that they do ultrasound and visit on the same day. I like that
          they do ultrasound and visit on the same day.
        </Text>
      </View>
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
  justifyBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  inlineItems: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  comments: {
    fontStyle: 'italic',
    overflow: 'hidden',
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    gap: 12,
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

export default BoxProviderItem;
