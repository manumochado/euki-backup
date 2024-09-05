import { ScrollView, StyleSheet, View } from 'react-native';
import { RouteProp, NavigationProp } from '@react-navigation/native';
import Colors from '@/lib/constants/Colors';

// import {
//   useGetTeleProviderBySlug,
//   useGetProviderBySlug,
// } from '@/adapters/providersAdapters';

// import {
//   transformToPhoneNumber,
//   convertToSentence,
// } from '@/lib/utils/stringUtils';

import { AppRootShema } from '@/schemas/appRouterShemas';
import { HoursSchema } from '@/schemas/providerSchemas';

import { Text } from '@/components/ui/CustomText';
// import LoadingScreen from '@/components/ui/LoadingScreen';
import Icon from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { AppHeader } from '@/components/ui/Header';

export type SupportDetailPageSchema = {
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

type SupportDetailPageProps = {
  navigation: NavigationProp<any>;
  route: RouteProp<AppRootShema, 'supportDetail'>;
};

const SupportDetailPage = ({ route }: SupportDetailPageProps) => {
  console.log(route.params);
  // const { params } = route;
  // const { providerType, urlSlug } = params;

  // const getProviderData =
  //   providerType === 'provider'
  //     ? useGetProviderBySlug
  //     : useGetTeleProviderBySlug;

  // const { data, isLoading } = getProviderData(urlSlug, { locale: 'en-US' });

  // if (isLoading) {
  //   return <LoadingScreen />;
  // }

  return (
    <View style={styles.container}>
      <AppHeader title="Support" />
      <ScrollView>
        <View style={styles.content}>
          <View style={[styles.header]}>
            <View className="basis-11/12">
              <Text size={20}>Access Reproductive Care - Southeast</Text>
              <Text>AL, FL, GA, MS, SC, TN</Text>
            </View>
            <View className="basis-1/12">
              <Icon size={24} name="pin" color={Colors.light.primary} />
            </View>
          </View>

          <View style={[styles.boxBorderTop]}>
            <Text className="text-center" size={20}>
              Support services
            </Text>
            <View className="mt-3">
              <View style={styles.justifyBetween}>
                <View style={[styles.inlineItems]}>
                  <Icon
                    size={24}
                    name="financial-support"
                    color={Colors.light.secondary}
                  />
                  <Text className="ml-5">Financial </Text>
                </View>
              </View>
            </View>
          </View>

          <View style={[styles.boxBorderTop]}>
            <Text className="text-center" size={20}>
              Eligibility
            </Text>
            <View className="mt-3">
              <Text>
                ARC - Southeast is for Southerners living in Alabama, Florida,
                Georgia, Mississippi, South Carolina, and Tennessee and seeking
                abortion in or out of state. This fund considers themselves a
                secondary source of funding. They ask that you reach out to them
                after the following options have been exhausted (or if you are
                ineligible for the following): ARC - Southeast is for
                Southerners living in Alabama, Florida, Georgia, Mississippi,
                South Carolina, and Tennessee and seeking abortion in or out of
                state. This fund considers themselves a secondary source of
                funding. They ask that you reach out to them after the following
                options have been exhausted (or if you are ineligible for the
                following): ARC - Southeast is for Southerners living in
                Alabama, Florida, Georgia, Mississippi, South Carolina, and
                Tennessee and seeking abortion in or out of state. This fund
                considers themselves a secondary source of funding. They ask
                that you reach out to them after the following options have been
                exhausted (or if you are ineligible for the following): ARC -
                Southeast is for Southerners living in Alabama, Florida,
                Georgia, Mississippi, South Carolina, and Tennessee and seeking
                abortion in or out of state. This fund considers themselves a
                secondary source of funding. They ask that you reach out to them
                after the following options have been exhausted (or if you are
                ineligible for the following):
              </Text>
            </View>
          </View>

          <View style={[styles.boxBorderTop]}>
            <Text className="text-center" size={20}>
              Contact info
            </Text>
            <View className="mt-3">
              <View style={styles.buttons}>
                <Button
                  style={styles.button}
                  linkingUrl="www.google.com"
                  color="primaryInverse">
                  <Text color={Colors.light.primary}>Visit website</Text>
                </Button>

                <Button
                  style={styles.button}
                  linkingUrl="www.google.com"
                  color="primaryInverse">
                  <Text color={Colors.light.primary}>Call support org</Text>
                </Button>
              </View>

              <View className="mt-3">
                <Text size={14} color={Colors.Gray2}>
                  Website:
                </Text>
                <Text color={Colors.light.primary}>
                  https://arc-southeast.org/assistance-form/
                </Text>
              </View>
              <View className="mt-3">
                <Text size={14} color={Colors.Gray2}>
                  Phone number:
                </Text>
                <Text color={Colors.light.primary}>(855) 227-2475</Text>
              </View>
            </View>
          </View>

          <View className="mt-4">
            <Text size={12}>
              Information was last updated May 3, 2024. Report any inaccuracies
              here.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    flex: 1,
  },
  content: {
    paddingHorizontal: 26,
    paddingVertical: 20,
  },
  boxBorderTop: {
    borderTopColor: Colors.light.primary,
    borderTopWidth: 1,
    marginTop: 32,
    paddingTop: 25,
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
    marginVertical: 15,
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

export default SupportDetailPage;
