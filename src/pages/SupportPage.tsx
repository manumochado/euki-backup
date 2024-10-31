import { useCallback, useContext, useEffect, useState, memo } from 'react';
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

// Memoizar el componente BoxSupportItem
const MemoizedBoxSupportItem = memo(BoxSuppportItem);

// Memoizar los renderizadores
const renderSectionHeader =
  translations =>
  ({ section: { state } }) =>
    (
      <AlertBox
        style={styles.alertBox}
        type="success"
        title={USA_STATES[state]}>
        {state === 'NA' && <Text>{translations.national_copy}</Text>}
      </AlertBox>
    );

const renderItem =
  (dataNotesStorage, onPressSupport) =>
  ({ item }) =>
    (
      <MemoizedBoxSupportItem
        note={dataNotesStorage[item.id]}
        onPress={onPressSupport}
        support={item}
      />
    );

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

  const handleOnPressSupport = useCallback(
    (urlSlug: string): void => {
      navigation.navigate('supportDetail', {
        urlSlug,
      });
    },
    [navigation],
  );

  const renderLoader = useCallback(() => {
    if (isFetchingProviders) {
      return <LoadingScreen style={styles.loading} />;
    }
    return null;
  }, [isFetchingProviders]);

  const applyFilters = useCallback(
    async (
      filters: FiltersSchema,
      supports: SupportsGroupByState[],
    ): Promise<void> => {
      const notesStorage = await getNotesStoredData();
      const filtered = filterSupports(filters, supports, notesStorage);
      setAllSupportsFilter(filtered);
    },
    [getNotesStoredData],
  );

  const handleOnFilter = useCallback(
    async (filters: FiltersSchema): Promise<void> => {
      const newStorageData = {
        ...dataStorage,
        filters: filters,
      };
      await saveStorageData(newStorageData);
      applyFilters(filters, allSupports);
    },
    [dataStorage, saveStorageData, applyFilters, allSupports],
  );

  // Memoizar los renderizadores con sus dependencias
  const memoizedRenderItem = useCallback(
    renderItem(dataNotesStorage, handleOnPressSupport),
    [dataNotesStorage, handleOnPressSupport],
  );

  const memoizedRenderSectionHeader = useCallback(
    renderSectionHeader(translations),
    [translations],
  );

  return (
    <View style={styles.container}>
      <AppHeader navLink="welcome" title="Find care" />
      <HeaderProviders onFilter={handleOnFilter} />
      <SectionList
        sections={allSupportsFilter}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        renderSectionHeader={memoizedRenderSectionHeader}
        renderItem={memoizedRenderItem}
        ListFooterComponent={renderLoader}
        windowSize={5}
        initialNumToRender={10}
        maxToRenderPerBatch={5}
        updateCellsBatchingPeriod={50}
        removeClippedSubviews={true}
        getItemLayout={(data, index) => ({
          length: 100,
          offset: 100 * index,
          index,
        })}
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

export default memo(SupportPage);
