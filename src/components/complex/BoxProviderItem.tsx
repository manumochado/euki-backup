import { FC, useContext } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';

import Colors from '@/lib/constants/Colors';

import Icon from '@/components/ui/Icon';
import { Text } from '@/components/ui/CustomText';
// import { RankingIcons } from '@/components/ui/RankingIcons';

import { KeyValueType } from '@/schemas/commonShemas';
import { LocalizationContext } from '@/components/ui/Translations';
import { customRound } from '@/lib/utils/helper';

export type ProvidersItemSchema = {
  id: string;
  location: string;
  name: string;
  services: KeyValueType;
  urlSlug: string;
  providerType: 'provider' | 'teleProvider';
  state: string[];
  notes?: string;
  latitude?: number;
  longitude?: number;
  distance?: number;
  inDistanceRange?: boolean;
  stateName?: string;
};

interface BoxProviderItemProps {
  provider: ProvidersItemSchema;
  state?: string;
  onPress?: Function;
  note?: string;
  stateName?: string[];
}

const BoxProviderItem: FC<BoxProviderItemProps> = (
  props: BoxProviderItemProps,
) => {
  const { translations } = useContext(LocalizationContext);

  const { provider, onPress, note, state, stateName } = props;

  const handleOnpress = (): void => {
    console.log('providerxxx', provider.services.medLmp);
    onPress &&
      onPress(
        provider.urlSlug,
        provider.providerType,
        state,
        provider.distance,
        stateName,
        provider.services.medLmp,
      );
  };

  return (
    <Pressable onPress={handleOnpress} style={styles.container}>
      <View style={[styles.header]}>
        <View className="basis-11/12">
          <Text color={Colors.light.primary}>{provider.name}</Text>
          <Text size={14}>
            {provider.providerType === 'teleProvider'
              ? translations.online_provider
              : provider.distance
              ? `${provider.location}, ${translations.formatString(
                  translations.distance,
                  { miles: customRound(provider.distance) },
                )}`
              : provider.location}
          </Text>
        </View>
        {/* <View className="basis-1/12">
          <Icon size={24} name="pin" color={Colors.light.primary} />
        </View> */}
      </View>
      <View style={styles.body}>
        <CreateServices
          services={provider.services}
          providerType={provider.providerType}
        />
      </View>
      {note && (
        <View style={[styles.inlineItems, styles.footer]}>
          <Icon size={24} name="edit" color={Colors.light.primary} />
          <Text style={styles.comments} color={Colors.Gray2}>
            {note}
          </Text>
        </View>
      )}
    </Pressable>
  );
};

const CreateServices = (props: {
  services: KeyValueType;
  providerType: string;
}) => {
  const { translations } = useContext(LocalizationContext);
  const { services, providerType } = props;
  const { surgical, medicalByMail, medLmp } = services;

  return (
    <View>
      {providerType === 'teleProvider' && (
        <View>
          <View style={[styles.inlineItems, styles.service]}>
            <Icon
              size={24}
              name="medication-abortion"
              color={Colors.light.secondary}
            />
            <Text>{translations.medication_abortion_preview} </Text>
            <Icon
              size={24}
              name="pills-by-mail"
              color={Colors.light.secondary}
            />
          </View>
          {/* <View className="ml-5" style={[styles.inlineItems, styles.service]}>
            <Icon
              size={24}
              name="pills-by-mail"
              color={Colors.light.secondary}
            />
            <Text>{translations.no_visit_required} </Text>
          </View> */}
        </View>
      )}

      {providerType === 'provider' &&
        (surgical === true || medicalByMail === true || medLmp > 0) && (
          <View style={[styles.inlineItems, styles.service]}>
            <Icon
              size={24}
              name="medication-abortion"
              color={Colors.light.secondary}
            />
            <Text>{translations.medication_abortion_preview}</Text>
            {(surgical || medLmp > 0) && (
              <Icon size={24} name="in-clinic" color={Colors.light.secondary} />
            )}
            {medicalByMail && (
              <Icon
                size={24}
                name="virtual-visit"
                color={Colors.light.secondary}
              />
            )}
          </View>
        )}

      {surgical === true && (
        <View style={[styles.inlineItems, styles.service]}>
          <Icon
            size={24}
            name="procedural-abortion"
            color={Colors.light.secondary}
          />
          <Text>{translations.procedural_abortion_preview}</Text>
          <Icon size={24} name="in-clinic" color={Colors.light.secondary} />
        </View>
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
  justifyBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  inlineItems: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  comments: {
    paddingRight: 16,
    fontStyle: 'italic',
    overflow: 'hidden',
    flex: 1,
  },
  service: {
    gap: 5,
    marginBottom: 2,
    marginTop: 2,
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
