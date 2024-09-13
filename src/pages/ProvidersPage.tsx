import { SectionList, StyleSheet, View } from 'react-native';
import { NavigationProp, useFocusEffect } from '@react-navigation/native';

import Colors from '@/lib/constants/Colors';
import { useInfiniteQuery } from '@tanstack/react-query';

import { USA_STATES } from '@/lib/constants/usaStates';

import BoxProviderItem from '@/components/complex/BoxProviderItem';
import { Text } from '@/components/ui/CustomText';
import LoadingScreen from '@/components/ui/LoadingScreen';
import { AppHeader } from '@/components/ui/Header';
import { AlertBox } from '@/components/ui/AlertBox';
import OverlayOnboarding from '@/components/ui/svg/OverlayOnboarding';

import useLocalStorage from '@/lib/hooks/useLocalStorage';

import {
  FetchAllProviders,
  PageParamsType,
} from '@/adapters/providersAdapters';
import { groupClinicsByStates } from '@/lib/utils/providersUtils';
import { HeaderProviders } from '@/components/complex/HeaderProviders';
import { useCallback, useEffect, useState } from 'react';
import { ClinicsGroupByState } from '@/schemas/providerSchemas';

type ProvidersPageProps = {
  navigation: NavigationProp<any>;
};

const ProvidersPage = ({ navigation }: ProvidersPageProps) => {
  const { dataStorage, saveStorageData, getStoredData } = useLocalStorage();
  const initialParams: PageParamsType = {
    state: 0,
    nextPage: null,
  };
  const { data, isFetching, isFetchingNextPage, fetchNextPage } =
    useInfiniteQuery({
      queryKey: ['projects'],
      queryFn: ({ pageParam }) => FetchAllProviders(pageParam),
      initialPageParam: initialParams,
      getNextPageParam: lastPage => {
        return {
          state: lastPage?.state as number,
          nextPage: lastPage?.data.next ? lastPage.data.next : null,
        };
      },
    });

  // DATA FORMAT
  const [groupedClinics, setGroupedClinics] = useState<ClinicsGroupByState[]>(
    [],
  );
  useEffect(() => {
    if (!isFetching && !isFetchingNextPage && data) {
      const clinics = data.pages.flatMap(page => page?.data.clinics) || [];
      const areClinicsUndefined = clinics[0] === undefined;
      if (!areClinicsUndefined) {
        setGroupedClinics(groupClinicsByStates(clinics));
      }
    }
  }, [data, isFetching, isFetchingNextPage]);
  // END DATA FORMAT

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
      ...dataStorage,
      userActions: {
        onBoardingEnd: true,
      },
    };
    saveStorageData(newLocalState);
  };

  useFocusEffect(
    useCallback(() => {
      getStoredData();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []),
  );

  return (
    <View style={styles.container}>
      {(isFetching || isFetchingNextPage) && <LoadingScreen />}

      {!isFetching && !dataStorage?.userActions?.onBoardingEnd && (
        <OverlayOnboarding onFinished={handleFinishOnboarding} />
      )}

      <AppHeader navLink="welcome" title="Find care" />
      <HeaderProviders />

      <SectionList
        sections={groupedClinics}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        renderSectionHeader={({ section: { state } }) => (
          <AlertBox
            style={styles.alertBox}
            type="success"
            title={USA_STATES[state]}>
            {state === 'NA' && (
              <Text>
                These providers serve all states, but accessing care may come
                with some legal risk.
              </Text>
            )}
          </AlertBox>
        )}
        renderItem={({ item }) => (
          <BoxProviderItem onPress={handleOnPressProvider} provider={item} />
        )}
        onEndReached={() => {
          fetchNextPage();
        }}
        scrollEventThrottle={16}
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
});

export default ProvidersPage;
