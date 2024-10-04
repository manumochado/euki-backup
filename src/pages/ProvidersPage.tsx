import { useCallback, useContext, useEffect, useState } from 'react';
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
import { HeaderProviders } from '@/components/complex/HeaderProviders';

import {
  FetchAllProviders,
  PageParamsType,
} from '@/adapters/providersAdapters';
import { groupClinicsByStates } from '@/lib/utils/providersUtils';
import { ClinicsGroupByState } from '@/schemas/providerSchemas';

import useNotesLocalStorage from '@/lib/hooks/useNotesLocalStorage';
import useUserDataLocalStorage from '@/lib/hooks/useUserDataLocalStorage';
import { LocalizationContext } from '@/components/ui/Translations';

type ProvidersPageProps = {
  navigation: NavigationProp<any>;
};

const ProvidersPage = ({ navigation }: ProvidersPageProps) => {
  const { translations } = useContext(LocalizationContext);

  const { dataUserDataStorage, saveUserDataStorage, getUserDataStoredData } =
    useUserDataLocalStorage();
  const { dataNotesStorage, getNotesStoredData } = useNotesLocalStorage();

  useFocusEffect(
    useCallback(() => {
      getUserDataStoredData();
      getNotesStoredData();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []),
  );

  const initialParams: PageParamsType = {
    state: 0,
    nextPage: null,
  };
  const {
    data: dataProviders,
    isFetching: isFetchingProviders,
    isFetchingNextPage: isFetchingNextPageProviders,
    fetchNextPage,
  } = useInfiniteQuery({
    queryKey: ['providers'],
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
    if (dataProviders?.pages) {
      const clinics =
        dataProviders.pages.flatMap(page => page?.data.clinics) || [];
      const areClinicsUndefined = clinics[0] === undefined;

      if (!areClinicsUndefined) {
        const groupedClinicsByStates = groupClinicsByStates(clinics);
        setGroupedClinics(groupedClinicsByStates);
      }
    }
  }, [dataProviders]);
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
      ...dataUserDataStorage,
      userActions: {
        onBoardingEnd: true,
      },
    };
    saveUserDataStorage(newLocalState);
  };

  const renderLoader = () => {
    if (isFetchingProviders || isFetchingNextPageProviders) {
      return <LoadingScreen style={styles.loading} />;
    }
    return null;
  };

  return (
    <View style={styles.container}>
      {!isFetchingProviders &&
        !dataUserDataStorage?.userActions?.onBoardingEnd && (
          <OverlayOnboarding onFinished={handleFinishOnboarding} />
        )}

      <AppHeader navLink="welcome" title={translations.findcare_button} />
      <HeaderProviders />

      <SectionList
        sections={groupedClinics}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        renderSectionHeader={({ section: { state } }) => (
          <AlertBox
            style={styles.alertBox}
            type="success"
            title={
              state === 'NA' ? translations.national_header : USA_STATES[state]
            }>
            {state === 'NA' && <Text>{translations.national_copy}</Text>}
          </AlertBox>
        )}
        renderItem={({ item }) => (
          <BoxProviderItem
            onPress={handleOnPressProvider}
            note={dataNotesStorage[item.id]}
            provider={item}
          />
        )}
        ListFooterComponent={renderLoader}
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
  loading: {
    position: 'static',
    padding: 20,
  },
});

export default ProvidersPage;
