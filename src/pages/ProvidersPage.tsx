import { memo, useCallback, useContext, useEffect, useState } from 'react';
import { SectionList, StyleSheet, TouchableOpacity, View } from 'react-native';
import { NavigationProp, useFocusEffect } from '@react-navigation/native';

import Colors from '@/lib/constants/Colors';

import { USA_STATES } from '@/lib/constants/usaStates';

import BoxProviderItem, {
  ProvidersItemSchema,
} from '@/components/complex/BoxProviderItem';
import { Text } from '@/components/ui/CustomText';
import LoadingScreen from '@/components/ui/LoadingScreen';
import { AppHeader } from '@/components/ui/Header';
import { AlertBox } from '@/components/ui/AlertBox';
import OverlayOnboarding from '@/components/ui/svg/OverlayOnboarding';
import { HeaderProviders } from '@/components/complex/HeaderProviders';

import { useFetchProvidersAndTeleProviders } from '@/adapters/providersAdapters';
import {
  ClinicsGroupByState,
  ProvidersFormatedList,
} from '@/schemas/providerSchemas';

import { groupClinicsByStates } from '@/lib/utils/providersUtils';
import { filterProvidersClinics } from '@/lib/utils/filterUtils';
import filterClinicsByDistance from '@/lib/utils/filterByDistance';

import { LocalizationContext } from '@/components/ui/Translations';
import useNotesLocalStorage from '@/lib/hooks/useNotesLocalStorage';
import useUserDataLocalStorage from '@/lib/hooks/useUserDataLocalStorage';
import useLocalStorage, { FiltersSchema } from '@/lib/hooks/useLocalStorage';

type ProvidersPageProps = {
  navigation: NavigationProp<any>;
  route: {
    params?: {
      from?: string;
    };
  };
};

const ProvidersPage = ({ navigation, route }: ProvidersPageProps) => {
  const { translations } = useContext(LocalizationContext);

  const { dataUserDataStorage, saveUserDataStorage, getUserDataStoredData } =
    useUserDataLocalStorage();
  const { dataNotesStorage, getNotesStoredData } = useNotesLocalStorage();
  const { dataStorage, getStoredData, saveStorageData } = useLocalStorage();

  const [showAllResults, setShowAllResults] = useState(true);
  const [previousRoute, setPreviousRoute] = useState(route.params?.from);

  const [allAPIClinicsByState, setAllAPIClinicsByState] = useState<
    ClinicsGroupByState[]
  >([]);
  const [allClinicsFilter, setAllClinicsFilter] = useState<
    ClinicsGroupByState[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);

  useFocusEffect(
    useCallback(() => {
      getUserDataStoredData();
      getNotesStoredData();
      getStoredData();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []),
  );

  const {
    data: dataProvidersAndTeleProviders,
    isLoading: isFetchingProviders,
  } = useFetchProvidersAndTeleProviders();

  useFocusEffect(
    useCallback(() => {
      (async () => {
        const storedData = await getStoredData();
        const apiCacheData = storedData?.providers;
        if (apiCacheData) {
          orderAndFilterInitialData(apiCacheData);
        }
      })();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []),
  );

  useEffect(() => {
    if (dataProvidersAndTeleProviders) {
      (async () => {
        await orderAndFilterInitialData(dataProvidersAndTeleProviders);
      })();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataProvidersAndTeleProviders]);

  const groupByStateAndDistance = async (
    allClinicsByState: ClinicsGroupByState[],
    howFarCanTravel?: string,
  ): Promise<ClinicsGroupByState[]> => {
    const storedData = await getStoredData();
    const zipCode = storedData?.userResponse?.zipCode;
    let groupedClinicsByStateResult = allClinicsByState;

    if (zipCode && howFarCanTravel) {
      const filteredByDistanceClinics: ProvidersItemSchema[] =
        await filterClinicsByDistance({
          distanceInMiles: Number(howFarCanTravel),
          statesClinicsData: allClinicsByState,
          zipCode: zipCode.toString(),
        });

      groupedClinicsByStateResult = [
        {
          state: 'Nearest',
          data: filteredByDistanceClinics,
        },
        ...allClinicsByState.filter(group => group.state === 'NA'),
      ];
    }
    return groupedClinicsByStateResult;
  };

  const applyAllFilters = async (
    allClinicsByState: ClinicsGroupByState[],
    filters?: FiltersSchema,
    howFarCanTravel?: string,
    weeksPregnant?: string,
  ): Promise<ClinicsGroupByState[]> => {
    setShowAllResults(true);
    const groupedByStateAndDistanceResult = howFarCanTravel
      ? await groupByStateAndDistance(allClinicsByState, howFarCanTravel)
      : allClinicsByState;

    // If the user is applying a distance filter, we need to check if the previous route was the provider detail page.
    if (filters?.providerDistance) {
      if (previousRoute === 'providerDetail') {
        setPreviousRoute('');
      } else {
        setShowAllResults(false);
      }
    }

    const filteredClinics = filters
      ? await filterProvidersClinics(
          filters,
          groupedByStateAndDistanceResult,
          weeksPregnant,
        )
      : groupedByStateAndDistanceResult;

    return filteredClinics;
  };

  const orderAndFilterInitialData = async (
    initialData: ProvidersFormatedList,
  ): Promise<void> => {
    const storedData = await getStoredData();
    const allClinicsByState = groupClinicsByStates(initialData?.clinics || []);
    const howFarCanTravel = storedData?.filters?.providerDistance?.value;
    const weeksPregnant = storedData?.userResponse?.weeksPregnant;

    setAllAPIClinicsByState(allClinicsByState);
    const filteredClinics = await applyAllFilters(
      allClinicsByState,
      storedData?.filters,
      howFarCanTravel,
      weeksPregnant,
    );

    setAllClinicsFilter(filteredClinics);
  };

  const handleOnPressProvider = (
    urlSlug: string,
    providerType: string,
    state?: string,
    distance?: number,
  ): void => {
    navigation.navigate('providerDetail', {
      urlSlug,
      providerType,
      state,
      distance,
    });
  };

  const handleFinishOnboarding = (): void => {
    const newLocalState = {
      ...dataUserDataStorage,
      userActions: {
        onBoardingEnd: true,
      },
    };
    saveUserDataStorage(newLocalState);
  };

  const handleOnPressMoreResults = (): void => {
    setShowAllResults(true);
  };

  const renderFooterList = () => {
    if (isFetchingProviders) {
      return <LoadingScreen style={styles.loading} />;
    } else if (!showAllResults) {
      return (
        <TouchableOpacity
          style={styles.moreResults}
          onPress={handleOnPressMoreResults}>
          <Text size={14} weight="bold" color={Colors.light.primary}>
            {translations.more_results.toLocaleUpperCase()}
          </Text>
        </TouchableOpacity>
      );
    }
    return null;
  };

  const handleOnFilter = async (filters: FiltersSchema): Promise<void> => {
    try {
      setIsLoading(true);

      const newStorageData = { ...dataStorage, filters: filters };
      await saveStorageData(newStorageData);

      const howFarCanTravel = filters.providerDistance?.value;
      const weeksPregnant = dataStorage?.userResponse?.weeksPregnant;

      const filteredClinics = await applyAllFilters(
        allAPIClinicsByState,
        filters,
        howFarCanTravel,
        weeksPregnant,
      );

      setAllClinicsFilter(filteredClinics);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  const MemoizedBoxProviderItem = memo(BoxProviderItem);

  return (
    <View style={styles.container}>
      {!isFetchingProviders &&
        !dataUserDataStorage?.userActions?.onBoardingEnd && (
          <OverlayOnboarding onFinished={handleFinishOnboarding} />
        )}

      <AppHeader navLink="welcome" title={translations.findcare_button} />
      <HeaderProviders onFilter={handleOnFilter} />

      <SectionList
        windowSize={5}
        initialNumToRender={10}
        maxToRenderPerBatch={20}
        sections={allClinicsFilter}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        renderSectionHeader={({ section: { state, data } }) => (
          <View>
            {data.length > 0 && (
              <AlertBox
                style={styles.alertBox}
                type="success"
                title={
                  state === 'NA'
                    ? translations.national_header
                    : state === 'Nearest'
                    ? translations.other_options_header
                    : USA_STATES[state]
                }>
                {state === 'NA' && <Text>{translations.national_copy}</Text>}
                {state === 'Nearest' && (
                  <Text>{translations.other_options_copy}</Text>
                )}
              </AlertBox>
            )}
          </View>
        )}
        renderItem={({ item, section }) =>
          item.inDistanceRange || showAllResults ? (
            <MemoizedBoxProviderItem
              onPress={handleOnPressProvider}
              note={dataNotesStorage[item.id]}
              provider={item}
              state={section.state as string}
            />
          ) : null
        }
        ListFooterComponent={renderFooterList}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  alertBox: {
    borderTopColor: Colors.black,
    borderTopWidth: 1,
  },
  loading: {
    position: 'static',
    padding: 20,
  },
  moreResults: {
    alignItems: 'center',
    borderBottomColor: Colors.black,
    borderBottomWidth: 1,
    borderTopColor: Colors.black,
    borderTopWidth: 1,
    justifyContent: 'center',
    paddingVertical: 24,
    paddingHorizontal: 6,
  },
});

export default ProvidersPage;
