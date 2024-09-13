import { ScrollView, StyleSheet, View } from 'react-native';
import { RouteProp, NavigationProp } from '@react-navigation/native';

import Colors from '@/lib/constants/Colors';

import { useGetSupportBySlug } from '@/adapters/supportAdapters';

import { AppRootShema } from '@/schemas/appRouterShemas';
import { HoursSchema } from '@/schemas/providerSchemas';

import {
  convertToSentence,
  formatRegionsListAsShortName,
  transformToPhoneNumber,
} from '@/lib/utils/stringUtils';

import { Text } from '@/components/ui/CustomText';
import Icon from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { AppHeader } from '@/components/ui/Header';
import LoadingScreen from '@/components/ui/LoadingScreen';
import { useState } from 'react';
import CreateNotes from '@/components/complex/CreateNotes';

export type SupportDetailPageSchema = {
  name: string;
  id: string;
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
  const { params } = route;
  const { urlSlug } = params;

  const { data, isLoading } = useGetSupportBySlug(urlSlug, { locale: 'en-US' });
  const regions: string = formatRegionsListAsShortName(data?.regions);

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
      <AppHeader title="Support" />
      <ScrollView>
        <View style={styles.content}>
          <View style={[styles.header]}>
            <View className="basis-11/12">
              <Text size={20}>{data?.name}</Text>
              <Text className="mt-2">{regions}</Text>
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
                <View className="gap-2" style={[styles.inlineItems]}>
                  <Icon
                    size={24}
                    name="financial-support"
                    color={Colors.light.secondary}
                  />
                  <Text>Financial </Text>
                </View>
              </View>
              <View className="pl-5">
                {data?.services.map(service => (
                  <View className="mb-2 mt-2">
                    <Text>
                      <Text color={Colors.light.secondary}> • </Text>
                      {convertToSentence(service.key)}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          <View style={[styles.boxBorderTop]}>
            <Text className="text-center" size={20}>
              Eligibility
            </Text>
            <View className="mt-3">
              <Text>{data?.eligibility}</Text>
            </View>
          </View>

          <View style={[styles.boxBorderTop]}>
            <Text className="text-center" size={20}>
              Contact info
            </Text>
            <View className="mt-3">
              <View style={styles.buttons}>
                {data?.website && (
                  <Button
                    style={styles.button}
                    linkingUrl={data?.website}
                    color="primaryInverse">
                    <Text color={Colors.light.primary}>Visit website</Text>
                  </Button>
                )}

                {data?.helplinePhone && (
                  <Button
                    style={styles.button}
                    linkingUrl={transformToPhoneNumber(data.helplinePhone)}
                    color="primaryInverse">
                    <Text color={Colors.light.primary}>Call Provider</Text>
                  </Button>
                )}
              </View>

              {data?.website && (
                <View className="mt-3">
                  <Text size={14} color={Colors.Gray2}>
                    Website:
                  </Text>
                  <Text color={Colors.light.primary}>{data?.website}</Text>
                </View>
              )}

              {data?.helplinePhone && (
                <View className="mt-3">
                  <Text size={14} color={Colors.Gray2}>
                    Phone number:
                  </Text>
                  <Text color={Colors.light.primary}>{data.helplinePhone}</Text>
                </View>
              )}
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

export default SupportDetailPage;
