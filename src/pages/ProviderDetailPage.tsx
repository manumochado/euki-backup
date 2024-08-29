import { ScrollView, StyleSheet, View } from 'react-native';
import { RouteProp, NavigationProp } from '@react-navigation/native';
import Colors from '@/lib/constants/Colors';

import {
  useGetTeleProviderBySlug,
  useGetProviderBySlug,
} from '@/adapters/providers';

import { transformToPhoneNumber } from '@/lib/utils/stringUtils';

import { Text } from '@/components/ui/CustomText';
import LoadingScreen from '@/components/ui/LoadingScreen';
import Icon from '@/components/ui/Icon';
import { convertToSentence } from '@/lib/utils/stringUtils';
import { HoursSchema } from '@/schemas/providerSchemas';
import { Button } from '@/components/ui/Button';

export type ProviderDetailPageSchema = {
  name: string;
  location: string;
  services: any[];
  paymentInfo: {
    financialSupport?: string;
    medicaid?: string;
  };
  providerInfo: {
    website: string;
    phone: string;
  };
  address?: string;
  hours?: HoursSchema;
  about: string;
  dateupdated: string;
};

type ProfileScreenProps = {
  navigation: NavigationProp<any>;
  route: RouteProp<{
    params: { urlSlug: string; providerType: 'provider' | 'teleProvider' };
  }>;
};

const ProfileScreen = ({ route }: ProfileScreenProps) => {
  const { params } = route;
  const { providerType, urlSlug } = params;

  const getProviderData =
    providerType === 'provider'
      ? useGetProviderBySlug
      : useGetTeleProviderBySlug;

  const { data, isLoading } = getProviderData(urlSlug, { locale: 'en-US' });

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={[styles.header]}>
          <View className="basis-11/12">
            <Text size={20}>{data?.name}</Text>
            <Text>{data?.location}</Text>
          </View>
          <View className="basis-1/12">
            <Icon size={24} name="pin" color={Colors.light.primary} />
          </View>
        </View>

        {data && data.services.length > 0 && (
          <View style={[styles.boxBorderTop]}>
            <Text className="text-center" size={20}>
              Abortion services
            </Text>
            <View className="mt-3">
              {data?.services.map(service => (
                <View key={service} style={styles.justifyBetween}>
                  <View style={[styles.inlineItems]}>
                    <Icon
                      size={24}
                      name="medication-abortion"
                      color={Colors.light.secondary}
                    />
                    <Text>{convertToSentence(service)}: </Text>
                    <Icon
                      size={24}
                      name="pills-by-mail"
                      color={Colors.light.secondary}
                    />
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {data?.paymentInfo.financialSupport && data?.paymentInfo.medicaid && (
          <View style={[styles.boxBorderTop]}>
            <Text className="text-center" size={20}>
              Payment info
            </Text>
            <View className="mt-3">
              {data?.paymentInfo.financialSupport && (
                <View style={styles.justifyBetween}>
                  <View style={[styles.inlineItems]}>
                    <Icon
                      size={24}
                      name="medication-abortion"
                      color={Colors.light.secondary}
                    />
                    <Text>{data?.paymentInfo.financialSupport}</Text>
                  </View>
                </View>
              )}
              {data?.paymentInfo.medicaid && (
                <View style={styles.justifyBetween}>
                  <View style={[styles.inlineItems]}>
                    <Icon
                      size={24}
                      name="medication-abortion"
                      color={Colors.light.secondary}
                    />
                    <Text>{data?.paymentInfo.medicaid}</Text>
                  </View>
                </View>
              )}
            </View>
          </View>
        )}

        <View style={[styles.boxBorderTop]}>
          <Text className="text-center" size={20}>
            Provider info
          </Text>
          <View className="mt-3">
            <View style={styles.buttons}>
              {data?.providerInfo.website && (
                <Button
                  style={styles.button}
                  linkingUrl={data?.providerInfo.website}
                  color="primaryInverse">
                  <Text color={Colors.light.primary}>Visit website</Text>
                </Button>
              )}

              {data?.providerInfo.phone && (
                <Button
                  style={styles.button}
                  linkingUrl={transformToPhoneNumber(data.providerInfo.phone)}
                  color="primaryInverse">
                  <Text color={Colors.light.primary}>Call Provider</Text>
                </Button>
              )}
            </View>

            {data?.about && (
              <View className="mt-3">
                <Text size={14} color={Colors.Gray2}>
                  About:
                </Text>
                <Text>{data?.about}</Text>
              </View>
            )}
          </View>
        </View>

        <View className="mt-4">
          <Text size={12}>
            Provider information was last updated {data?.dateupdated}. Report
            any inaccuracies here. This information comes from ineedana.com.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 20,
  },
  boxBorderTop: {
    borderTopColor: Colors.light.primary,
    borderTopWidth: 1,
    marginTop: 12,
    paddingTop: 12,
  },
  header: {
    flexDirection: 'row',
    gap: 12,
  },
  justifyBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  buttons: {
    flex: 2,
    flexDirection: 'row',
    gap: 16,
    justifyContent: 'center',
  },
  button: {
    flex: 1,
    maxWidth: '50%',
  },
  inlineItems: {
    alignItems: 'center',
    flexDirection: 'row',
  },
});

export default ProfileScreen;
