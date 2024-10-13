import { FC, useContext, useState, useEffect } from 'react';
import { View, StyleSheet, Pressable, ScrollView, Alert } from 'react-native';

import Colors from '@/lib/constants/Colors';

import { Text } from '@/components/ui/CustomText';
import { ExpandedText } from '@/components/ui/ExpandedText';
import CheckBoxButtons from '@/components/ui/CheckBoxButtons';
import { Button } from '@/components/ui/Button';
import { LocalizationContext } from '@/components/ui/Translations';
import { DropdownComponent, DropdownSchema } from '../ui/DropDown';
import useLocalStorage, { FiltersSchema } from '@/lib/hooks/useLocalStorage';

const statesOptions = GetstatesOptions();

import {
  GetAbortionTypeOptions,
  GetDistanceOptions,
  GetModelOfCareOptions,
  GetNotesOptions,
  GetstatesOptions,
  GetSupportOptions,
} from '@/lib/utils/FilterOptions';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type FiltersProps = {
  onCancel?: () => void;
  onFilter?: (filterState: any) => void;
};

const Filters: FC<FiltersProps> = props => {
  const { onCancel, onFilter } = props;
  const { dataStorage, getStoredData } = useLocalStorage();
  const { translations } = useContext(LocalizationContext);

  useEffect(() => {
    getStoredData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (dataStorage && dataStorage?.filters) {
      setFilterState(dataStorage?.filters);
    }
  }, [dataStorage]);

  const handleOnFilter = (): void => {
    onFilter && onFilter(filterState);
  };

  const handleOnCancel = (): void => {
    onCancel && onCancel();
  };

  const handleOnClear = (): void => {
    Alert.alert('Confirm', 'Are you sure you want to clear all filters?', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'OK',
        onPress: async () => {
          onFilter && onFilter({});
        },
      },
    ]);
  };

  const [filterState, setFilterState] = useState<FiltersSchema>({
    abortionTypeOptions: undefined,
    modelOfCareOptions: undefined,
    supportOptions: undefined,
    providerDistance: undefined,
    providerState: undefined,
    supportState: undefined,
    notesValue: undefined,
  });

  const updateFilterState = (key: string, value: any): void => {
    setFilterState(prevState => ({ ...prevState, [key]: value }));
  };

  const handleOnSelectAbortionType = (value: string[]): void => {
    updateFilterState('abortionTypeOptions', value);
  };

  const handleOnSelectModelOfCareOptions = (value: string[]): void => {
    updateFilterState('modelOfCareOptions', value);
  };

  const handleOnSelectSupportOptions = (value: string[]): void => {
    updateFilterState('supportOptions', value);
  };

  const handleOnSelectProviderDistance = (value: DropdownSchema): void => {
    updateFilterState('providerDistance', value);

    AsyncStorage.getItem('euky-storage')
      .then(data => {
        const storage = JSON.parse(data || '{}');
        const newUserResponse = {
          ...storage.userResponse,
          howFarCanTravel: value.value,
        };
        storage.userResponse = newUserResponse;

        AsyncStorage.setItem('euky-storage', JSON.stringify(storage));
      })
      .catch(error => {
        console.log(error);
      });
  };

  const handleOnSelectProviderState = (value: DropdownSchema): void => {
    updateFilterState('providerState', value);
  };

  const handleOnSelectSupportState = (value: DropdownSchema): void => {
    updateFilterState('supportState', value);
  };

  const handleOnSelectNotes = (value: string[]): void => {
    updateFilterState('notesValue', value);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={handleOnCancel}>
          <Text fontVariant="medium" size={12}>
            {translations.cancel}
          </Text>
        </Pressable>
      </View>
      <ScrollView>
        <View style={styles.body}>
          <View>
            <View className="mt-8">
              <Text weight={'bold'} size={20}>
                {translations.nav_bar_providers}
              </Text>

              <View className="mt-4 pl-5 bg-white">
                <ExpandedText
                  isExpanded
                  labelProps={{ style: styles.labelExpanded }}
                  icon={{ size: 20 }}
                  label={translations['filter_header_abortion type']}>
                  <CheckBoxButtons
                    defaultValues={filterState.abortionTypeOptions}
                    onChange={handleOnSelectAbortionType}
                    options={GetAbortionTypeOptions(translations)}
                  />
                </ExpandedText>
              </View>

              <View className="mt-4 pl-5 bg-white">
                <ExpandedText
                  isExpanded
                  labelProps={{ style: styles.labelExpanded }}
                  icon={{ size: 20 }}
                  label={translations['filter_header_model of care']}>
                  <CheckBoxButtons
                    defaultValues={filterState.modelOfCareOptions}
                    onChange={handleOnSelectModelOfCareOptions}
                    options={GetModelOfCareOptions(translations)}
                  />
                </ExpandedText>
              </View>

              {dataStorage?.userResponse?.zipCode && (
                <View className="mt-4 pl-5 bg-white">
                  <ExpandedText
                    isExpanded
                    labelProps={{ style: styles.labelExpanded }}
                    icon={{ size: 20 }}
                    label={translations.filter_header_distance}>
                    <View className="mt-2">
                      <DropdownComponent
                        defaultValue={filterState.providerDistance}
                        placeholder={translations.select_distance_dropdown}
                        onChange={handleOnSelectProviderDistance}
                        options={GetDistanceOptions(translations)}
                      />
                    </View>
                  </ExpandedText>
                </View>
              )}

              <View className="mt-4 pl-5 bg-white">
                <ExpandedText
                  isExpanded
                  labelProps={{ style: styles.labelExpanded }}
                  icon={{ size: 20 }}
                  label={translations.filter_header_state}>
                  <View className="mt-2">
                    <DropdownComponent
                      defaultValue={filterState.providerState}
                      onChange={handleOnSelectProviderState}
                      options={statesOptions}
                    />
                  </View>
                </ExpandedText>
              </View>
            </View>

            <View className="mt-8">
              <Text weight={'bold'} size={20}>
                {translations.nav_bar_support}
              </Text>

              <View className="mt-4 pl-5 bg-white">
                <ExpandedText
                  isExpanded
                  labelProps={{ style: styles.labelExpanded }}
                  icon={{ size: 20 }}
                  label={translations['filter_header_model of care']}>
                  <CheckBoxButtons
                    defaultValues={filterState.supportOptions}
                    onChange={handleOnSelectSupportOptions}
                    options={GetSupportOptions(translations)}
                  />
                </ExpandedText>
              </View>

              <View className="mt-4 pl-5 bg-white">
                <ExpandedText
                  isExpanded
                  labelProps={{ style: styles.labelExpanded }}
                  icon={{ size: 20 }}
                  label={translations.filter_header_state}>
                  <View className="mt-2">
                    <DropdownComponent
                      defaultValue={filterState.supportState}
                      onChange={handleOnSelectSupportState}
                      options={statesOptions}
                    />
                  </View>
                </ExpandedText>
              </View>
            </View>

            <View className="mt-8">
              <Text weight={'bold'} size={20}>
                {translations.filter_header_notes}
              </Text>
              <View className="mt-4 pl-5 bg-white">
                <ExpandedText
                  isExpanded
                  labelProps={{ style: styles.labelExpanded }}
                  icon={{ size: 20 }}
                  label={translations.filter_header_my_notes}>
                  <CheckBoxButtons
                    defaultValues={filterState.notesValue}
                    onChange={handleOnSelectNotes}
                    options={GetNotesOptions(translations)}
                  />
                </ExpandedText>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View>
          <Button onPress={handleOnFilter}>
            <Text color={Colors.white}>
              {translations.filter_show_results_button.toLocaleUpperCase()}
            </Text>
          </Button>
        </View>
        <View className="mt-4">
          <Button onPress={handleOnClear} color="transparent">
            <Text color={Colors.black}>
              {translations.filter_clear_all_button.toLocaleUpperCase()}
            </Text>
          </Button>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    height: '100%',
    left: 0,
    position: 'absolute',
    top: 0,
    width: '100%',
    zIndex: 1000,
    padding: 16,
  },
  header: {
    justifyContent: 'flex-end',
    flexDirection: 'row',
  },
  body: {
    padding: 16,
  },
  footer: {
    padding: 16,
  },
  labelExpanded: {
    fontSize: 20,
  },
});

export default Filters;
