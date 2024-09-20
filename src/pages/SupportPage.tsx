import { useEffect, useState } from 'react';
import { SectionList, StyleSheet, View } from 'react-native';
import { NavigationProp } from '@react-navigation/native';
import { useInfiniteQuery } from '@tanstack/react-query';

import { FetchAllSupports, PageParamsType } from '@/adapters/supportAdapters';

import { AppHeader } from '@/components/ui/Header';
import { HeaderProviders } from '@/components/complex/HeaderProviders';
import BoxSuppportItem from '@/components/complex/BoxSupportItem';
import { AlertBox } from '@/components/ui/AlertBox';
import LoadingScreen from '@/components/ui/LoadingScreen';

import Colors from '@/lib/constants/Colors';
import { groupSupportsByStates } from '@/lib/utils/supportsUtils';
import { SupportsGroupByState } from '@/schemas/supportSchemas';
import { Text } from '@/components/ui/CustomText';
import { USA_STATES } from '@/lib/constants/usaStates';

type ProfileScreenProps = {
  navigation: NavigationProp<any>;
};

const SupportPage = ({ navigation }: ProfileScreenProps) => {
  const initialParams: PageParamsType = {
    state: 0,
    nextPage: null,
  };

  const { data, isFetching, isFetchingNextPage, fetchNextPage } =
    useInfiniteQuery({
      queryKey: ['projects'],
      queryFn: ({ pageParam }) => FetchAllSupports(pageParam),
      initialPageParam: initialParams,
      getNextPageParam: lastPage => {
        return {
          state: lastPage?.state as number,
          nextPage: lastPage?.data.next ? lastPage.data.next : null,
        };
      },
    });

  // DATA FORMAT
  const [groupedSupports, setGroupedSupports] = useState<
    SupportsGroupByState[]
  >([]);

  useEffect(() => {
    if (data?.pages) {
      const supportOrgs =
        data?.pages.flatMap(page => page?.data.supportOrgs) || [];

      const aresupportOrgsUndefined = supportOrgs[0] === undefined;
      if (!aresupportOrgsUndefined) {
        const groupedSupportsByStates = groupSupportsByStates(supportOrgs);
        setGroupedSupports(groupedSupportsByStates);
      }
    }
  }, [data, isFetching, isFetchingNextPage]);

  // END DATA FORMAT

  const handleOnPressSupport = (urlSlug: string): void => {
    navigation.navigate('supportDetail', {
      urlSlug,
    });
  };

  const renderLoader = () => {
    if (isFetching || isFetchingNextPage) {
      return <LoadingScreen style={styles.loading} />;
    }
    return null;
  };

  return (
    <View style={styles.container}>
      {/* {(isFetching || isFetchingNextPage) && <LoadingScreen />} */}
      <AppHeader navLink="welcome" title="Find care" />
      <HeaderProviders />
      <SectionList
        sections={groupedSupports}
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
          <BoxSuppportItem onPress={handleOnPressSupport} support={item} />
        )}
        ListFooterComponent={renderLoader}
        onEndReached={() => {
          if (groupedSupports.length > 0) {
            fetchNextPage();
          }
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

export default SupportPage;
