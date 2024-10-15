import { useCallback, useContext, useEffect, useState } from 'react';
import { SectionList, StyleSheet, View } from 'react-native';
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
};

const ProvidersPage = ({ navigation }: ProvidersPageProps) => {
  const { translations } = useContext(LocalizationContext);

  const { dataUserDataStorage, saveUserDataStorage, getUserDataStoredData } =
    useUserDataLocalStorage();
  const { dataNotesStorage, getNotesStoredData } = useNotesLocalStorage();
  const { dataStorage, getStoredData, saveStorageData } = useLocalStorage();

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
      // console.log('EEEEEEEEEEEEEEEE');
      // console.log(allAPIClinicsByState);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []),
  );

  const setByStateAndDistance = async (
    allClinicsByState: ClinicsGroupByState[],
    howFarCanTravel?: string,
  ): Promise<void> => {
    const storedData = await getStoredData();
    const zipCode = storedData?.userResponse?.zipCode;
    // const howFarCanTravel = storedData?.userResponse?.howFarCanTravel?.value;
    let groupedClinicsByStateResult = allClinicsByState;

    console.log('zipCode', zipCode);
    console.log('howFarCanTravel', howFarCanTravel);

    if (zipCode && howFarCanTravel) {
      const filteredByDistanceClinics = (await filterClinicsByDistance({
        distanceInMiles: Number(howFarCanTravel),
        statesClinicsData: allClinicsByState,
        zipCode: zipCode.toString(),
        minified: true,
      })) as ProvidersItemSchema[];

      groupedClinicsByStateResult = [
        {
          state: 'Nearest',
          data: filteredByDistanceClinics,
        },
        ...allClinicsByState.filter(group => group.state === 'NA'),
      ];
    }
    setAllClinicsFilter(groupedClinicsByStateResult);
  };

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

  const orderAndFilterInitialData = async (
    initialData: ProvidersFormatedList,
  ): Promise<void> => {
    const storedData = await getStoredData();
    const allClinicsByState = groupClinicsByStates(initialData?.clinics || []);
    const howFarCanTravel = storedData?.filters?.providerDistance?.value;

    setAllAPIClinicsByState(allClinicsByState);
    await setByStateAndDistance(allClinicsByState, howFarCanTravel);

    // Apply filters if they exist
    if (storedData && storedData?.filters) {
      applyFilters(storedData.filters, allClinicsByState);
    }
  };

  useEffect(() => {
    if (dataProvidersAndTeleProviders) {
      (async () => {
        await orderAndFilterInitialData(dataProvidersAndTeleProviders);
        // const allClinicsByState = groupClinicsByStates(
        //   dataProvidersAndTeleProviders?.clinics || [],
        // );

        // setAllAPIClinicsByState(allClinicsByState);
        // await setByStateAndDistance(allClinicsByState);

        // // Apply filters if they exist
        // const storedData = await getStoredData();
        // if (storedData && storedData?.filters) {
        //   applyFilters(storedData.filters, allClinicsByState);
        // }
      })();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataProvidersAndTeleProviders]);

  const handleOnPressProvider = (
    urlSlug: string,
    providerType: string,
  ): void => {
    navigation.navigate('providerDetail', {
      urlSlug,
      providerType,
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

  const renderLoader = () => {
    if (isFetchingProviders) {
      return <LoadingScreen style={styles.loading} />;
    }
    return null;
  };

  const applyFilters = async (
    filters: FiltersSchema,
    allClinicsByState: ClinicsGroupByState[],
  ): Promise<void> => {
    const howFarCanTravel = filters.providerDistance?.value;
    const filteredClinics = await filterProvidersClinics(
      filters,
      allClinicsByState,
    );
    await setByStateAndDistance(filteredClinics, howFarCanTravel);
    setIsLoading(false);
  };

  const handleOnFilter = async (filters: FiltersSchema): Promise<void> => {
    setIsLoading(true);
    // Save filters
    const newStorageData = {
      ...dataStorage,
      filters: filters,
    };
    await saveStorageData(newStorageData);

    // Apply filters
    applyFilters(filters, allAPIClinicsByState);
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <View style={styles.container}>
      {!isFetchingProviders &&
        !dataUserDataStorage?.userActions?.onBoardingEnd && (
          <OverlayOnboarding onFinished={handleFinishOnboarding} />
        )}

      <AppHeader navLink="welcome" title={translations.findcare_button} />
      <HeaderProviders onFilter={handleOnFilter} />

      <SectionList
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
        renderItem={({ item }) => (
          <BoxProviderItem
            onPress={handleOnPressProvider}
            note={dataNotesStorage[item.id]}
            provider={item}
          />
        )}
        ListFooterComponent={renderLoader}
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
});

export default ProvidersPage;
