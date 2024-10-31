import { useCallback, useContext, useEffect, useState } from 'react';
import { SectionList, StyleSheet, View } from 'react-native';
import { NavigationProp, useFocusEffect } from '@react-navigation/native';

import { useFetchAllSupports } from '@/adapters/supportAdapters';

import { AppHeader } from '@/components/ui/Header';
import { HeaderProviders } from '@/components/complex/HeaderProviders';
import BoxSuppportItem from '@/components/complex/BoxSupportItem';
import { AlertBox } from '@/components/ui/AlertBox';
import LoadingScreen from '@/components/ui/LoadingScreen';

import Colors from '@/lib/constants/Colors';
import { orderSupportsByStates } from '@/lib/utils/supportsUtils';
import { SupportsGroupByState } from '@/schemas/supportSchemas';
import { Text } from '@/components/ui/CustomText';
import { USA_STATES } from '@/lib/constants/usaStates';
import { filterSupports } from '@/lib/utils/filterUtils';

import useNotesLocalStorage from '@/lib/hooks/useNotesLocalStorage';
import useLocalStorage, { FiltersSchema } from '@/lib/hooks/useLocalStorage';
import { LocalizationContext } from '@/components/ui/Translations';

type ProfileScreenProps = {
  navigation: NavigationProp<any>;
};

const SupportPage = ({ navigation }: ProfileScreenProps) => {
  const { translations } = useContext(LocalizationContext);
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
  } = useFetchAllSupports();

  const [allSupports, setAllSupports] = useState<SupportsGroupByState[]>([]);
  const [allSupportsFilter, setAllSupportsFilter] = useState<
    SupportsGroupByState[]
  >([]);

  useEffect(() => {
    (async () => {
      if (dataProvidersAndTeleProviders) {
        const groupedSupportsByStates = orderSupportsByStates(
          dataProvidersAndTeleProviders,
        );

        setAllSupports(groupedSupportsByStates);
        setAllSupportsFilter(groupedSupportsByStates);

        const storedData = await getStoredData();
        if (storedData && storedData?.filters) {
          applyFilters(storedData.filters, groupedSupportsByStates);
        }
      }
    })();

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

  const applyFilters = async (
    filters: FiltersSchema,
    supports: SupportsGroupByState[],
  ): Promise<void> => {
    const notesStorage = await getNotesStoredData();
    const filtered = filterSupports(filters, supports, notesStorage);
    setAllSupportsFilter(filtered);
  };

  const handleOnFilter = async (filters: FiltersSchema): Promise<void> => {
    // Save filters
    const newStorageData = {
      ...dataStorage,
      filters: filters,
    };
    await saveStorageData(newStorageData);

    // Apply filters
    applyFilters(filters, allSupports);
  };

  return (
    <View style={styles.container}>
      <AppHeader navLink="welcome" title="Find care" />
      <HeaderProviders onFilter={handleOnFilter} />
      <SectionList
        sections={allSupportsFilter}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        bounces={true}
        alwaysBounceVertical={true}
        showsVerticalScrollIndicator={true}
        renderSectionHeader={({ section: { state } }) => (
          <AlertBox
            style={styles.alertBox}
            type="success"
            title={USA_STATES[state]}>
            {state === 'NA' && <Text>{translations.national_copy}</Text>}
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
