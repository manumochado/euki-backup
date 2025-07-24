import { useState } from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { DropdownSchema } from '@/components/ui/DropDown';

import { ProvidersFormatedList } from '@/schemas/providerSchemas';
import { SupportsFormatedList } from '@/schemas/supportSchemas';

type StorageKeys = 'euky-storage';

export type FiltersSchema = {
  abortionTypeOptions?: string[];
  modelOfCareOptions?: string[];
  supportOptions?: string[];
  providerDistance?: DropdownSchema;
  providerState?: DropdownSchema;
  supportState?: DropdownSchema;
  notesValue?: string[];
};

export type StorageSchema = {
  userResponse?: {
    weeksPregnant?: string;
    zipCode?: number;
    areMinor?: boolean;
    howFarCanTravel?: DropdownSchema;
    deleteDataOn?: string;
  };
  filters?: FiltersSchema;
  providers?: ProvidersFormatedList;
  supports?: SupportsFormatedList;
  waitingPeriod?: string;
};

const useLocalStorage = (key: StorageKeys = 'euky-storage') => {
  const [dataStorage, setDataStorage] = useState<StorageSchema>();

  const saveStorageData = async (value: StorageSchema) => {
    try {
      const stringData = JSON.stringify(value);
      await AsyncStorage.setItem(key, stringData);
      setDataStorage(value);
      return { result: true };
    } catch (e) {
      console.error('Error saving data', e);
      return { result: false };
    }
  };

  const removeStorage = async () => {
    try {
      await AsyncStorage.removeItem(key);
      setDataStorage(undefined);
      return { result: true };
    } catch (e) {
      console.error('Error removing data', e);
      return { result: false };
    }
  };

  const getStoredData = async (): Promise<StorageSchema | undefined> => {
    try {
      const value = await AsyncStorage.getItem(key);
      if (!value) {
        setDataStorage(undefined);
        return undefined;
      }
      const parsedValue = JSON.parse(value) as StorageSchema;
      setDataStorage(parsedValue);
      return parsedValue;
    } catch (error) {
      console.error('Error getting data from storage:', error);
      setDataStorage(undefined);
      return undefined;
    }
  };

  const saveWithKey = async (key: string, value: any) => {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
      setDataStorage(value);
    } catch (e) {
      console.error('Error saving data', e);
    }
  };

  const getByKey = async (key: string) => {
    try {
      const currentValue = await AsyncStorage.getItem(key);
      const jsonValue = JSON.parse(currentValue as string);
      return jsonValue;
    } catch (e) {
      console.error('Error retrieving data', e);
    }
  };

  return {
    dataStorage,
    saveStorageData,
    removeStorage,
    getStoredData,
    saveWithKey,
    getByKey,
  };
};

export default useLocalStorage;
