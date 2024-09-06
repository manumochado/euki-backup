import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type StorageKeys = 'euky-storage';

export type StorageSchema = {
  userResponse?: {
    lastPrediod?: string;
    zipCode?: number;
    areMinor?: boolean;
    howFarCanTravel?: string;
    deleteDataOn?: string;
  };
};

const useLocalStorage = (key: StorageKeys = 'euky-storage') => {
  const [dataStorage, setDataStorage] = useState<StorageSchema | undefined>();

  const saveStorageData = async (value: StorageSchema) => {
    const stringData = JSON.stringify(value);
    try {
      await AsyncStorage.setItem(key, stringData);
      setDataStorage(value);
    } catch (e) {
      console.error('Error saving data', e);
    }
  };

  // const updateData = async (updateValue: StorageSchema) => {
  //   const stringData = JSON.stringify(updateValue);
  //   console.log(stringData);
  //   try {
  //     await AsyncStorage.mergeItem(key, JSON.stringify(stringData));
  //   } catch (e) {
  //     console.error('Error saving data', e);
  //   }
  // };

  const removeStorage = async () => {
    try {
      await AsyncStorage.removeItem(key);
      setDataStorage(undefined);
    } catch (e) {
      console.error('Error removing data', e);
    }
  };

  const getStoredData = async () => {
    try {
      const currentValue = await AsyncStorage.getItem(key);
      const jsonValue = JSON.parse(currentValue as string) as StorageSchema;
      setDataStorage(jsonValue);
    } catch (e) {
      console.error('Error retrieving data', e);
    }
  };

  return { dataStorage, saveStorageData, removeStorage, getStoredData };
};

export default useLocalStorage;
