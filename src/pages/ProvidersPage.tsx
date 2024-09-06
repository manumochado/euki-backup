import { SectionList, StyleSheet, View } from 'react-native';
import { NavigationProp } from '@react-navigation/native';

import Colors from '@/lib/constants/Colors';
import { useInfiniteQuery } from '@tanstack/react-query';

import { USA_STATES } from '@/lib/constants/usaStates';

import BoxProviderItem from '@/components/complex/BoxProviderItem';
import { Text } from '@/components/ui/CustomText';
import LoadingScreen from '@/components/ui/LoadingScreen';
import { AppHeader } from '@/components/ui/Header';
import { AlertBox } from '@/components/ui/AlertBox';

import {
  FetchAllProviders,
  PageParamsType,
} from '@/adapters/providersAdapters';
import { groupClinicsByStates } from '@/lib/utils/providersUtils';
import { HeaderProviders } from '@/components/complex/HeaderProviders';

type ProvidersPageProps = {
  navigation: NavigationProp<any>;
};

const ProvidersPage = ({ navigation }: ProvidersPageProps) => {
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

  const clinics = data?.pages.flatMap(page => page?.data.clinics) || [];
  const groupedClinics = groupClinicsByStates(clinics);

  const handleOnPressProvider = (
    urlSlug: string,
    providerType: string,
  ): void => {
    navigation.navigate('providerDetail', {
      urlSlug,
      providerType,
    });
  };

  return (
    <View style={styles.container}>
      {(isFetching || isFetchingNextPage) && <LoadingScreen />}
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
