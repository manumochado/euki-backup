import { memo, useCallback, useContext, useState, useRef, useEffect } from 'react';
import { SectionList, StyleSheet, TouchableOpacity, View } from 'react-native';
import { NavigationProp, useFocusEffect, useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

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
import ErrorModal from '@/components/ui/ErrorModal';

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

const ProvidersPage = ({ navigation }: ProvidersPageProps) => {
  const { translations } = useContext(LocalizationContext);
  const nav = useNavigation();

  const { dataUserDataStorage, saveUserDataStorage, getUserDataStoredData } =
    useUserDataLocalStorage();
  const { dataNotesStorage, getNotesStoredData } = useNotesLocalStorage();
  const { dataStorage, getStoredData, saveStorageData } = useLocalStorage();

  const [showAllResults, setShowAllResults] = useState(true);
  const [isErrorModalVisible, setIsErrorModalVisible] = useState(false);

  const [allAPIClinicsByState, setAllAPIClinicsByState] = useState<
    ClinicsGroupByState[]
  >([]);
  const [isLoading, setIsLoading] = useState(true);

  const [separatedLists, setSeparatedLists] = useState<{
    inRange: ClinicsGroupByState[];
    outOfRange: ClinicsGroupByState[];
  }>({ inRange: [], outOfRange: [] });

  const isInitialDataProcessed = useRef(false);

  const {
    data: dataProvidersAndTeleProviders,
    isLoading: isFetchingProviders,
    error: fetchError,
    refetch
  } = useFetchProvidersAndTeleProviders();

  const LOADING_TIMEOUT = 30000;

  useEffect(() => {
    console.log('🔍 Estado del error:', {
      fetchError,
      hayDatos: !!dataProvidersAndTeleProviders,
      isFetching: isFetchingProviders,
      isLoading,
      modalVisible: isErrorModalVisible
    });

    if (fetchError && !dataProvidersAndTeleProviders) {
      console.log('⚠️ Mostrando modal por error de fetch sin datos');
      setIsErrorModalVisible(true);
    }
  }, [fetchError, dataProvidersAndTeleProviders, isLoading]);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    console.log('⏱️ Estado del timeout:', {
      isFetching: isFetchingProviders,
      isLoading,
      hayDatos: !!dataProvidersAndTeleProviders,
      modalVisible: isErrorModalVisible
    });

    if ((isFetchingProviders || isLoading) && !dataProvidersAndTeleProviders) {
      console.log('⏳ Iniciando timeout de', LOADING_TIMEOUT, 'ms');
      timeoutId = setTimeout(() => {
        console.log('⚠️ Timeout alcanzado - Mostrando modal');
        setIsErrorModalVisible(true);
      }, LOADING_TIMEOUT);
    }

    return () => {
      if (timeoutId) {
        console.log('🧹 Limpiando timeout porque:', {
          isFetching: isFetchingProviders,
          isLoading,
          hayDatos: !!dataProvidersAndTeleProviders
        });
        clearTimeout(timeoutId);
      }
    };
  }, [isFetchingProviders, isLoading, dataProvidersAndTeleProviders]);

  const handleRetry = () => {
    console.log('🔄 Intentando recargar datos');
    setIsErrorModalVisible(false);
    refetch();
  };

  const handleReset = async () => {
    console.log('🗑️ Iniciando reset completo');
    setIsErrorModalVisible(false);
    try {
      console.log('🔄 Iniciando reset...');
      const keysToCheck = [
        'euky-storage',           
        'euky-userData-storage',  
      ];
      
      const beforeReset = await AsyncStorage.multiGet(keysToCheck);
      console.log('📦 Datos antes del reset:', beforeReset);
      
      await AsyncStorage.multiRemove(keysToCheck);

      const afterReset = await AsyncStorage.multiGet(keysToCheck);
      console.log('📦 Datos después del reset:', afterReset);
      
      navigation.navigate('welcomeForm' as never);
    } catch (error) {
      console.error('Error resetting storage:', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getUserDataStoredData();
      getNotesStoredData();
      getStoredData();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []),
  );

  useFocusEffect(
    useCallback(() => {
      const processData = async () => {
        const userData = await getUserDataStoredData();
        const prevRoute = userData?.prevRoute;

        if (dataProvidersAndTeleProviders && !isInitialDataProcessed.current) {
          if (prevRoute === 'providerDetail') {
            saveUserDataStorage({
              ...userData,
              prevRoute: undefined,
            });
          } else {
            await orderAndFilterInitialData(dataProvidersAndTeleProviders);
            isInitialDataProcessed.current = true;
          }
        }
      };

      processData();

      return () => {
        isInitialDataProcessed.current = false;
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [dataProvidersAndTeleProviders]),
  );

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
    let shouldShowAll = true;
    setShowAllResults(true);
    const groupedByStateAndDistanceResult = howFarCanTravel
      ? await groupByStateAndDistance(allClinicsByState, howFarCanTravel)
      : allClinicsByState;

    if (filters?.providerDistance) {
      setShowAllResults(false);
      shouldShowAll = false;
    }

    const filteredClinics = filters
      ? await filterProvidersClinics(
          filters,
          groupedByStateAndDistanceResult,
          weeksPregnant,
          dataNotesStorage,
        )
      : groupedByStateAndDistanceResult;

    const separated = filteredClinics.reduce(
      (acc, section) => {
        const inRangeItems = section.data.filter(item => item.inDistanceRange);
        const outOfRangeItems = section.data.filter(
          item => !item.inDistanceRange,
        );

        if (inRangeItems.length > 0) {
          acc.inRange.push({ ...section, data: inRangeItems });
        }
        if (outOfRangeItems.length > 0) {
          acc.outOfRange.push({ ...section, data: outOfRangeItems });
        }
        return acc;
      },
      {
        inRange: [] as ClinicsGroupByState[],
        outOfRange: [] as ClinicsGroupByState[],
      },
    );

    setSeparatedLists(separated);
    return shouldShowAll
      ? [...separated.inRange, ...separated.outOfRange]
      : separated.inRange;
  };

  const orderAndFilterInitialData = async (
    initialData: ProvidersFormatedList,
  ): Promise<void> => {
    const storedData = await getStoredData();
    const allClinicsByState = groupClinicsByStates(initialData?.clinics || []);
    const howFarCanTravel = storedData?.filters?.providerDistance?.value;
    const weeksPregnant = storedData?.userResponse?.weeksPregnant;

    setAllAPIClinicsByState(allClinicsByState);
    await applyAllFilters(
      allClinicsByState,
      storedData?.filters,
      howFarCanTravel,
      weeksPregnant,
    );
    setIsLoading(false);
  };

  const handleOnPressProvider = (
    urlSlug: string,
    providerType: string,
    state?: string,
    distance?: number,
    stateName?: string,
    medLmp?: number,
  ): void => {
    navigation.navigate('providerDetail', {
      urlSlug,
      providerType,
      state,
      distance,
      stateName,
      medLmpOverride: medLmp,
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

  const renderFooterComponent = () => {
    if (!showAllResults && separatedLists.outOfRange.length > 0) {
      return (
        <TouchableOpacity
          style={styles.moreResults}
          onPress={handleOnPressMoreResults}>
          <Text size={14} weight="bold" color={Colors.light.primary}>
            {`${translations.more_results.toLocaleUpperCase()} (${separatedLists.outOfRange.reduce(
              (acc, section) => acc + section.data.length,
              0,
            )})`}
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

      await applyAllFilters(
        allAPIClinicsByState,
        filters,
        howFarCanTravel,
        weeksPregnant,
      );
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const MemoizedBoxProviderItem = memo(BoxProviderItem);

  const renderSectionHeader = ({
    section: { state, data },
  }: {
    section: ClinicsGroupByState;
  }) => {
    return (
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
    );
  };

  return (
    <View style={styles.container}>
      
      {!isFetchingProviders && 
        !isLoading &&
        !isErrorModalVisible &&
        dataProvidersAndTeleProviders &&
        !dataUserDataStorage?.userActions?.onBoardingEnd && (
          <OverlayOnboarding onFinished={handleFinishOnboarding} />
        )}

      {(isFetchingProviders || isLoading) && !isErrorModalVisible && <LoadingScreen />}

      <ErrorModal 
        isVisible={isErrorModalVisible}
        onRetry={handleRetry}
        onReset={handleReset}
      />

      <AppHeader navLink="welcome" title={translations.findcare_button} />
      <HeaderProviders onFilter={handleOnFilter} />

      {!isErrorModalVisible && (
        <SectionList
          windowSize={5}
          initialNumToRender={10}
          maxToRenderPerBatch={5}
          updateCellsBatchingPeriod={50}
          removeClippedSubviews={true}
          onEndReachedThreshold={0.5}
          sections={
            showAllResults
              ? [...separatedLists.inRange, ...separatedLists.outOfRange]
              : separatedLists.inRange
          }
          keyExtractor={(item, index) => `${item.id}-${index}`}
          renderSectionHeader={renderSectionHeader}
          ListFooterComponent={renderFooterComponent}
          renderItem={({ item, section }) => {
            return item.inDistanceRange || showAllResults ? (
              <MemoizedBoxProviderItem
                onPress={handleOnPressProvider}
                note={dataNotesStorage[item.id]}
                provider={item}
                state={section.state as string}
                stateName={item.state}
              />
            ) : null;
          }}
        />
      )}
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

