import { useCallback, useEffect, useState } from 'react';
import { SectionList, StyleSheet, View } from 'react-native';
import { NavigationProp, useFocusEffect } from '@react-navigation/native';

import { useFetchAllSupportsNew } from '@/adapters/supportAdapters';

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
import { filterSupports } from '@/lib/utils/filterUtils';

import useNotesLocalStorage from '@/lib/hooks/useNotesLocalStorage';
import useLocalStorage from '@/lib/hooks/useLocalStorage';

type ProfileScreenProps = {
  navigation: NavigationProp<any>;
};

const SupportPage = ({ navigation }: ProfileScreenProps) => {
  const { dataNotesStorage, getNotesStoredData } = useNotesLocalStorage();
  const { dataStorage, getStoredData, saveStorageData } = useLocalStorage();

  useFocusEffect(
    useCallback(() => {
      getNotesStoredData();
      getStoredData();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []),
  );

  const {
    data: dataProvidersAndTeleProviders,
    isLoading: isFetchingProviders,
  } = useFetchAllSupportsNew();

  const [allSupports, setAllSupports] = useState<SupportsGroupByState[]>([]);
  const [allSupportsFilter, setAllSupportsFilter] = useState<
    SupportsGroupByState[]
  >([]);

  useEffect(() => {
    if (dataProvidersAndTeleProviders) {
      const groupedSupportsByStates = groupSupportsByStates(
        dataProvidersAndTeleProviders?.supportOrgs || [],
      );
      // Save allClinics to local storage
      const newStorageData = {
        ...dataStorage,
        supports: groupedSupportsByStates,
      };

      saveStorageData(newStorageData);
      setAllSupports(groupedSupportsByStates);
      setAllSupportsFilter(groupedSupportsByStates);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataProvidersAndTeleProviders]);

  const handleOnPressSupport = (urlSlug: string): void => {
    navigation.navigate('supportDetail', {
      urlSlug,
    });
  };

  const renderLoader = () => {
    if (isFetchingProviders) {
      return <LoadingScreen style={styles.loading} />;
    }
    return null;
  };

  const handleOnFilter = (filterState: any): void => {
    const filtered = filterSupports(filterState, allSupports);
    setAllSupportsFilter(filtered);
    const newStorageData = {
      ...dataStorage,
      filters: filterState,
    };
    saveStorageData(newStorageData);
  };

  return (
    <View style={styles.container}>
      <AppHeader navLink="welcome" title="Find care" />
      <HeaderProviders onFilter={handleOnFilter} />
      <SectionList
        sections={allSupportsFilter}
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
          <BoxSuppportItem
            note={dataNotesStorage[item.id]}
            onPress={handleOnPressSupport}
            support={item}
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

export default SupportPage;
