import { useContext, useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import {
  RouteProp,
  NavigationProp,
  useNavigation,
} from '@react-navigation/native';
import Colors from '@/lib/constants/Colors';
import { LANGUAGE_API } from '@/lib/constants/envConstants';

import {
  useGetTeleProviderBySlug,
  useGetProviderBySlug,
} from '@/adapters/providersAdapters';

import {
  sanitizeHtml,
  transformToPhoneNumber,
  // convertToSentence,
} from '@/lib/utils/stringUtils';
import { renderNodeSize16 } from '@/lib/utils/htmlRenderUtils';

import { AppRootShema } from '@/schemas/appRouterShemas';
import { HoursSchema } from '@/schemas/providerSchemas';
import { KeyValueType } from '@/schemas/commonShemas';

import HTMLView from 'react-native-htmlview';
import { Text } from '@/components/ui/CustomText';
import LoadingScreen from '@/components/ui/LoadingScreen';
import Icon from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { AppHeader } from '@/components/ui/Header';
import CreateNotes from '@/components/complex/CreateNotes';
import { LocalizationContext } from '@/components/ui/Translations';
import { AlertBox } from '@/components/ui/AlertBox';
import {
  useGestationalLimitsByState,
  usePolicyMinorsByState,
  useWaitingPeriodsByState,
} from '@/adapters/policyAdapters';
import { USA_STATES } from '@/lib/constants/usaStates';
import ModalComponent from '@/components/ui/Modal';

export type ProviderDetailPageSchema = {
  name: string;
  id: string;
  location: string;
  isVirtual: boolean;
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
  legalStatus?: string;
  state?: string;
  maxCostPills?: number;
  costPills?: number;
  priceList?: string;
};

type ProviderDetailPageProps = {
  navigation: NavigationProp<any>;
  route: RouteProp<AppRootShema, 'providerDetail'>;
};

const renderUpdatedText = (
  node: any,
  index: number,
  siblings: any,
  parent: any,
  defaultRenderer: any,
) => {
  if (node.name === 'p') {
    return (
      <Text size={12} key={index}>
        {defaultRenderer(node.children, parent)}
      </Text>
    );
  }
};

const ProviderDetailPage = ({ route }: ProviderDetailPageProps) => {
  const { translations } = useContext(LocalizationContext);
  const { params } = route;
  const { providerType, urlSlug } = params;
  const navigation = useNavigation<any>();

  const [showNotes, setShowNotes] = useState<boolean>(false);

  const getProviderFn =
    providerType === 'provider'
      ? useGetProviderBySlug
      : useGetTeleProviderBySlug;
  const { data, isLoading } = getProviderFn(urlSlug, {
    locale:
      LANGUAGE_API[translations.getLanguage() as keyof typeof LANGUAGE_API],
  });
  const stateFullName = USA_STATES[data?.state as keyof typeof USA_STATES];
  const abortionCost = data?.maxCostPills ?? data?.costPills;

  // Get GestationalLimits
  const {
    data: dataGestationalLimits,
    isLoading: isLoadingDataGestationalLimits,
  } = useGestationalLimitsByState(stateFullName);
  const gestationalLimit =
    dataGestationalLimits?.gestational_limits?.[stateFullName];
  // END Get GestationalLimits

  // Get Policy minors
  const { data: dataPolicyMinors, isLoading: isLoadingDataPolicyMinors } =
    usePolicyMinorsByState(stateFullName);
  const policyMinors = dataPolicyMinors?.minors?.[stateFullName];
  // END Get Policy minors

  // Get WaitingPeriods
  const { data: dataWaitingPeriods, isLoading: isLoadingDataWaitingPeriods } =
    useWaitingPeriodsByState(stateFullName);
  const waitingPeriods = dataWaitingPeriods?.waiting_periods?.[stateFullName];
  // END Get WaitingPeriods

  const handleOnOverlayClose = () => {
    setShowNotes(!showNotes);
  };

  if (
    isLoading ||
    isLoadingDataGestationalLimits ||
    isLoadingDataWaitingPeriods ||
    isLoadingDataPolicyMinors
  ) {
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
      <AppHeader title={translations.nav_bar_providers} />
      <ScrollView>
        <View style={styles.content}>
          <View style={[styles.header]}>
            <View className="basis-11/12">
              <Text size={20}>{data?.name}</Text>
              <Text>
                {data?.isVirtual
                  ? translations.online_provider
                  : data?.location}
              </Text>
            </View>
            <View className="basis-1/12">
              <Icon size={24} name="pin" color={Colors.light.primary} />
            </View>
          </View>

          {/* {data?.legalStatus === 'extraLegal' && (
          )} */}

          <View className="pt-5 mt-4">
            <AlertBox
              title={translations.some_legal_risks_header}
              type="warning">
              <View>
                <View className="flex-row gap-2">
                  <Icon
                    size={16}
                    name="warning"
                    color={Colors.light.warningYellow}
                  />
                  <View className="flex-1">
                    <HTMLView
                      renderNode={renderNodeSize16}
                      value={`<p>${translations.some_legal_risks_shield_laws_copy}</p>`}
                      onLinkPress={url =>
                        navigation.navigate('WebViewPage', {
                          url: url,
                        })
                      }
                    />
                  </View>
                </View>

                {gestationalLimit?.banned_after_weeks_since_LMP && (
                  <View className="flex-row gap-2 mt-3">
                    <Icon
                      size={16}
                      name="warning"
                      color={Colors.light.warningYellow}
                    />
                    <View className="flex-1">
                      <HTMLView
                        renderNode={renderNodeSize16}
                        value={`<p>${translations.formatString(
                          translations.some_legal_risks_state_GA_limit_viability,
                          {
                            weeks:
                              gestationalLimit?.banned_after_weeks_since_LMP,
                            days: 0,
                          },
                        )}</p>`}
                      />
                    </View>
                  </View>
                )}

                {policyMinors &&
                  (policyMinors.parental_consent_required ||
                    policyMinors.judicial_bypass_available) && (
                    <View className="flex-row gap-2 mt-3">
                      <Icon
                        size={16}
                        name="warning"
                        color={Colors.light.warningYellow}
                      />
                      <View className="flex-1">
                        <HTMLView
                          renderNode={renderNodeSize16}
                          value={`<p>${translations.formatString(
                            translations.some_legal_risks_parental_consent_copy,
                          )}</p>`}
                        />
                      </View>
                    </View>
                  )}

                {waitingPeriods && waitingPeriods.waiting_period_hours > 0 && (
                  <View className="flex-row gap-2 mt-3">
                    <Icon
                      size={16}
                      name="warning"
                      color={Colors.light.warningYellow}
                    />
                    <View className="flex-1">
                      <HTMLView
                        renderNode={renderNodeSize16}
                        value={`<p>${translations.formatString(
                          translations.some_legal_risks_waiting_copy,
                          {
                            hours: waitingPeriods.waiting_period_hours,
                          },
                        )}</p>`}
                      />
                    </View>
                  </View>
                )}

                <View className="flex-row gap-2 mt-3">
                  <Icon
                    size={16}
                    name="warning"
                    color={Colors.light.warningYellow}
                  />
                  <View className="flex-1">
                    <HTMLView
                      renderNode={renderNodeSize16}
                      onLinkPress={url => {
                        Linking.openURL(url);
                      }}
                      value={`<p>${sanitizeHtml(
                        translations.some_legal_risks_helpline_copy,
                      )}</p>`}
                    />
                  </View>
                </View>

                <View className="mt-2">
                  <Text size={12}>
                    {translations.formatString(
                      translations.some_legal_risks_date_updated,
                      {
                        date: data?.dateupdated ?? '',
                      },
                    )}
                  </Text>
                </View>
              </View>
            </AlertBox>
          </View>

          {data && (
            <View style={[styles.boxBorderTop]}>
              <Text className="text-center" size={20}>
                {translations.abortion_services_header_provider_page}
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
            data?.paymentInfo.medicaid ||
            data?.priceList ||
            abortionCost) && (
            <View style={[styles.boxBorderTop]}>
              <Text className="text-center" size={20}>
                {translations.payment_info_header}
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
                      <HTMLView
                        renderNode={renderNodeSize16}
                        value={`<p>${translations.payment_info_4}</p>`}
                        onLinkPress={url =>
                          navigation.navigate('WebViewPage', {
                            url: url,
                          })
                        }
                      />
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
                      <HTMLView
                        renderNode={renderNodeSize16}
                        value={`<p>${translations.payment_info_3}</p>`}
                        onLinkPress={url =>
                          navigation.navigate('WebViewPage', {
                            url: url,
                          })
                        }
                      />
                    </View>
                  </View>
                )}
                {abortionCost && (
                  <View style={styles.justifyBetween}>
                    <View style={[styles.inlineItems]}>
                      <Icon
                        size={24}
                        name="medication-abortion"
                        color={Colors.light.secondary}
                      />
                      <HTMLView
                        renderNode={renderNodeSize16}
                        value={`<p>${translations.formatString(
                          translations.payment_info_1,
                          {
                            dollars: abortionCost,
                          },
                        )}</p>`}
                        onLinkPress={url =>
                          navigation.navigate('WebViewPage', {
                            url: url,
                          })
                        }
                      />
                    </View>
                  </View>
                )}

                {data?.priceList && (
                  <View style={styles.justifyBetween}>
                    <View style={[styles.inlineItems]}>
                      <Icon
                        size={24}
                        name="checkmark"
                        color={Colors.light.secondary}
                      />
                      <Text
                        color={Colors.light.primary}
                        onPress={() =>
                          navigation.navigate('WebViewPage', {
                            url: data.priceList,
                          })
                        }>
                        {translations.formatString(translations.payment_info_2)}
                      </Text>
                    </View>
                  </View>
                )}
              </View>
            </View>
          )}

          <View style={[styles.boxBorderTop]}>
            <Text className="text-center" size={20}>
              {translations.provider_info_provider_page}
            </Text>
            <View className="mt-3">
              <View style={styles.buttons}>
                {data?.providerInfo.website && (
                  <Button
                    style={styles.button}
                    linkingUrl={data?.providerInfo.website}
                    color="primaryInverse">
                    <Text color={Colors.light.primary}>
                      {translations.visit_website_button}
                    </Text>
                  </Button>
                )}

                {data?.providerInfo.phone && (
                  <Button
                    style={styles.button}
                    linkingUrl={transformToPhoneNumber(data.providerInfo.phone)}
                    color="primaryInverse">
                    <Text color={Colors.light.primary}>
                      {translations.call_provider_button}
                    </Text>
                  </Button>
                )}
              </View>

              {data?.about && (
                <View className="mt-3">
                  <Text size={14} color={Colors.Gray2}>
                    {translations.about_provider_header}
                  </Text>
                  <Text>{data?.about}</Text>
                </View>
              )}
            </View>
          </View>

          <View className="mt-4">
            <HTMLView
              renderNode={renderUpdatedText}
              onLinkPress={url =>
                navigation.navigate('WebViewPage', {
                  url: url,
                })
              }
              value={`<p>${translations
                .formatString(translations.provider_info_last_updated, {
                  date: data?.dateupdated ?? '',
                })
                .toLocaleString()}</p>`}
            />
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
            {translations.note_button.toLocaleUpperCase()}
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
  const { translations } = useContext(LocalizationContext);
  const { services, providerType } = props;

  const navigation = useNavigation<any>();

  const { medical, medLmp, surgical, surgicalLmp, medicalByMail, legalstatus } =
    services;

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [modalLabel, setModalLabel] = useState('');

  const handleToggleModal = (): void => {
    setIsModalVisible(!isModalVisible);
  };

  const openModal = (titleKey: string, titleLabel: string): void => {
    handleToggleModal();
    setModalTitle(titleKey);
    setModalLabel(titleLabel);
  };

  return (
    <View>
      <ModalComponent onClose={handleToggleModal} isVisible={isModalVisible}>
        <Text size={20}>{modalTitle}</Text>
        <Text className="mt-4">{modalLabel}</Text>
      </ModalComponent>

      {(medical === true || providerType === 'teleProvider') && (
        <View>
          <View style={[styles.inlineItems]}>
            <Icon
              size={24}
              name="medication-abortion"
              color={Colors.light.secondary}
            />
            <Text
              onPress={() => {
                openModal(
                  translations.filter_abortion_type_medication,
                  translations.definition_overlay_medication_abortion_copy,
                );
              }}>
              {translations.formatString(
                translations['medication_abortion_GA_limit_[x] wk'],
                { weeks: medLmp },
              )}
            </Text>
          </View>
          {medical === true && (
            <View className="ml-5" style={[styles.inlineItems]}>
              <Icon size={24} name="in-clinic" color={Colors.light.secondary} />
              <Text
                color={Colors.light.primary}
                onPress={() => {
                  openModal(
                    translations.filter_model_in_clinic,
                    translations.definition_overlay_in_clinic_copy,
                  );
                }}>
                {translations.filter_model_in_clinic}
              </Text>
            </View>
          )}
          {(medicalByMail === true || legalstatus === 'legal') && (
            <View className="ml-5" style={[styles.inlineItems]}>
              <Icon
                size={24}
                name="virtual-visit"
                color={Colors.light.secondary}
              />
              <Text
                color={Colors.light.primary}
                onPress={() => {
                  openModal(
                    translations.filter_model_virtual,
                    translations.definition_overlay_virtual_visit_copy,
                  );
                }}>
                {translations.filter_model_virtual}
              </Text>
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
            <Text
              onPress={() => {
                openModal(
                  translations.no_visit_required,
                  translations.definition_overlay_no_visit_copy,
                );
              }}
              color={Colors.light.primary}>
              {translations.no_visit_required}
            </Text>
          </View>
        </View>
      )}

      {surgical === true && (
        <View>
          <Pressable
            onPress={() => {
              openModal(
                translations.filter_abortion_type_procedural,
                translations.definition_overlay_procedural_abortion_copy,
              );
            }}
            className="mt-5"
            style={[styles.inlineItems]}>
            <Icon
              size={24}
              name="procedural-abortion"
              color={Colors.light.secondary}
            />
            <HTMLView
              renderNode={renderNodeSize16}
              value={`<p>${translations.formatString(
                translations['procedural_abortion_GA_limit_[x] wk'],
                {
                  weeks: surgicalLmp,
                },
              )}</p>`}
              onLinkPress={url =>
                navigation.navigate('WebViewPage', {
                  url: url,
                })
              }
            />
          </Pressable>

          <View className="ml-7" style={[styles.inlineItems]}>
            <Icon size={24} name="in-clinic" color={Colors.light.secondary} />
            <Text
              onPress={() => {
                openModal(
                  translations.filter_model_in_clinic,
                  translations.definition_overlay_in_clinic_copy,
                );
              }}
              color={Colors.light.primary}>
              {translations.filter_model_in_clinic}
            </Text>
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
    gap: 3,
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
