import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { RouteProp, NavigationProp } from '@react-navigation/native';
import Colors from '@/lib/constants/Colors';

import {
  useGetTeleProviderBySlug,
  useGetProviderBySlug,
} from '@/adapters/providersAdapters';

import {
  transformToPhoneNumber,
  // convertToSentence,
} from '@/lib/utils/stringUtils';

import { AppRootShema } from '@/schemas/appRouterShemas';
import { HoursSchema } from '@/schemas/providerSchemas';
import { KeyValueType } from '@/schemas/commonShemas';

import { Text } from '@/components/ui/CustomText';
import LoadingScreen from '@/components/ui/LoadingScreen';
import Icon from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { AppHeader } from '@/components/ui/Header';
import CreateNotes from '@/components/complex/CreateNotes';

export type ProviderDetailPageSchema = {
  name: string;
  id: string;
  location: string;
  services: KeyValueType;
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

type ProviderDetailPageProps = {
  navigation: NavigationProp<any>;
  route: RouteProp<AppRootShema, 'providerDetail'>;
};

const ProviderDetailPage = ({ route }: ProviderDetailPageProps) => {
  const { params } = route;
  const { providerType, urlSlug } = params;

  const getProviderData =
    providerType === 'provider'
      ? useGetProviderBySlug
      : useGetTeleProviderBySlug;

  const { data, isLoading } = getProviderData(urlSlug, { locale: 'en-US' });
  const [showNotes, setShowNotes] = useState<boolean>(false);

  const handleOnOverlayClose = () => {
    setShowNotes(!showNotes);
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <View style={styles.container}>
      {showNotes && (
        <CreateNotes
          noteId={data?.id as string}
          onOverlayClose={handleOnOverlayClose}
        />
      )}
      <AppHeader title="Providers" />
      <ScrollView>
        <View style={styles.content}>
          <View style={[styles.header]}>
            <View className="basis-11/12">
              <Text size={20}>{data?.name}</Text>
              <Text>{data?.location}</Text>
            </View>
            <View className="basis-1/12">
              <Icon size={24} name="pin" color={Colors.light.primary} />
            </View>
          </View>

          {data && (
            <View style={[styles.boxBorderTop]}>
              <Text className="text-center" size={20}>
                Abortion services
              </Text>
              <View className="mt-3">
                <CreateServices
                  services={data.services}
                  providerType={providerType}
                />
              </View>
            </View>
          )}

          {(data?.paymentInfo.financialSupport ||
            data?.paymentInfo.medicaid) && (
            <View style={[styles.boxBorderTop]}>
              <Text className="text-center" size={20}>
                Payment info
              </Text>
              <View className="mt-3">
                {data?.paymentInfo.financialSupport && (
                  <View style={styles.justifyBetween}>
                    <View className="flex-row gap-1">
                      <Icon
                        size={24}
                        name="abortion-fund"
                        color={Colors.light.secondary}
                      />
                      {/* <Text>{data?.paymentInfo.financialSupport}</Text> */}
                      <Text>
                        Find financial assistance from{' '}
                        <Text color={Colors.light.primary}>Abortion Funds</Text>{' '}
                        in the Support tab.
                      </Text>
                    </View>
                  </View>
                )}
                {data?.paymentInfo.medicaid && (
                  <View style={styles.justifyBetween}>
                    <View style={[styles.inlineItems]}>
                      <Icon
                        size={24}
                        name="checkmark"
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
        </View>
      </ScrollView>
      <View style={styles.notesButtonContainer}>
        <Button
          onPress={handleOnOverlayClose}
          style={styles.notesButton}
          color="lightPrimary">
          <Icon color={Colors.light.primary} size={25} name="edit" />
          <Text size={16} fontVariant="medium" color={Colors.black}>
            NOTE
          </Text>
        </Button>
      </View>
    </View>
  );
};

const CreateServices = (props: {
  services: KeyValueType;
  providerType: string;
}) => {
  const { services, providerType } = props;

  const { medical, medLmp, surgical, surgicalLmp, medicalByMail, legalstatus } =
    services;

  return (
    <View>
      {(medical === true || providerType === 'teleProvider') && (
        <View>
          <View style={[styles.inlineItems]}>
            <Icon
              size={24}
              name="medication-abortion"
              color={Colors.light.secondary}
            />
            <Text color={Colors.light.primary}> Medication abortion </Text>
            {medLmp && <Text>up to {services.medLmp} weeks</Text>}
          </View>
          {medical === true && (
            <View className="ml-5" style={[styles.inlineItems]}>
              <Icon size={24} name="in-clinic" color={Colors.light.secondary} />
              <Text color={Colors.light.primary}> In clinic visit </Text>
            </View>
          )}
          {(medicalByMail === true || legalstatus === 'legal') && (
            <View className="ml-5" style={[styles.inlineItems]}>
              <Icon
                size={24}
                name="virtual-visit"
                color={Colors.light.secondary}
              />
              <Text color={Colors.light.primary}> Virtual visit </Text>
            </View>
          )}
        </View>
      )}

      {providerType === 'teleProvider' && (
        <View>
          <View className="ml-5" style={[styles.inlineItems]}>
            <Icon
              size={24}
              name="pills-by-mail"
              color={Colors.light.secondary}
            />
            <Text color={Colors.light.primary}> No visit required </Text>
          </View>
        </View>
      )}

      {surgical === true && (
        <View>
          <View className="mt-5" style={[styles.inlineItems]}>
            <Icon
              size={24}
              name="procedural-abortion"
              color={Colors.light.secondary}
            />
            <Text color={Colors.light.primary}> Procedural abortion </Text>
            <Text>up to {surgicalLmp} weeks</Text>
          </View>
          <View className="ml-7" style={[styles.inlineItems]}>
            <Icon size={24} name="in-clinic" color={Colors.light.secondary} />
            <Text color={Colors.light.primary}> In clinic visit </Text>
          </View>
        </View>
      )}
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
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    height: '100%',
    left: 0,
    position: 'absolute',
    top: 0,
    width: '100%',
    zIndex: 1000,
  },
  notesButtonContainer: {
    alignItems: 'flex-end',
    padding: 16,
  },
  notesButton: {
    flexDirection: 'row',
    gap: 4,
    justifyContent: 'center',
  },
});

export default ProviderDetailPage;
