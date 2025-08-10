import { useState, useCallback, useRef } from 'react';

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

// ✅ Sistema de caché en memoria
const storageCache = new Map<string, { data: any; timestamp: number }>();
const CACHE_DURATION = 5000; // 5 segundos

const useLocalStorage = (key: StorageKeys = 'euky-storage') => {
  const [dataStorage, setDataStorage] = useState<StorageSchema>();
  const lastFetchRef = useRef<number>(0);

  // ✅ Función para verificar si el caché es válido
  const isCacheValid = useCallback((cacheKey: string): boolean => {
    const cached = storageCache.get(cacheKey);
    if (!cached) return false;
    
    const isValid = Date.now() - cached.timestamp < CACHE_DURATION;
    if (!isValid) {
      storageCache.delete(cacheKey);
    }
    return isValid;
  }, []);

  // ✅ Función para obtener datos del caché
  const getFromCache = useCallback((cacheKey: string): any => {
    const cached = storageCache.get(cacheKey);
    return cached?.data;
  }, []);

  // ✅ Función para guardar en caché
  const saveToCache = useCallback((cacheKey: string, data: any): void => {
    storageCache.set(cacheKey, {
      data,
      timestamp: Date.now()
    });
  }, []);

  const saveStorageData = useCallback(async (value: StorageSchema) => {
    try {
      console.log('💾 [saveStorageData] Guardando:', {
        zipCode: value.userResponse?.zipCode,
        howFarCanTravel: value.userResponse?.howFarCanTravel,
        weeksPregnant: value.userResponse?.weeksPregnant
      });
      
      const stringData = JSON.stringify(value);
      await AsyncStorage.setItem(key, stringData);
      setDataStorage(value);
      
      // ✅ Actualizar caché
      saveToCache(key, value);
      
      console.log('✅ [saveStorageData] Guardado exitoso');
      
      return { result: true };
    } catch (e) {
      console.error('❌ [saveStorageData] Error:', e);
      return { result: false };
    }
  }, [key, saveToCache]);

  const removeStorage = useCallback(async () => {
    try {
      await AsyncStorage.removeItem(key);
      setDataStorage(undefined);
      
      // ✅ Limpiar caché
      storageCache.delete(key);
      
      return { result: true };
    } catch (e) {
      console.error('Error removing data', e);
      return { result: false };
    }
  }, [key]);

  const getStoredData = useCallback(async (): Promise<StorageSchema | undefined> => {
    try {
      // ✅ Verificar caché primero
      if (isCacheValid(key)) {
        const cachedData = getFromCache(key);
        console.log('🚀 [getStoredData] Datos desde caché:', {
          zipCode: cachedData?.userResponse?.zipCode,
          howFarCanTravel: cachedData?.userResponse?.howFarCanTravel,
          weeksPregnant: cachedData?.userResponse?.weeksPregnant
        });
        setDataStorage(cachedData);
        return cachedData;
      }

      // ✅ Throttling - evitar consultas muy frecuentes
      const now = Date.now();
      if (now - lastFetchRef.current < 1000) { // 1 segundo mínimo entre consultas
        console.log('⏳ [getStoredData] Throttling - consulta muy frecuente');
        return dataStorage;
      }
      lastFetchRef.current = now;

      const value = await AsyncStorage.getItem(key);
      if (!value) {
        console.log('❌ [getStoredData] No hay datos en storage');
        setDataStorage(undefined);
        return undefined;
      }
      
      const parsedValue = JSON.parse(value) as StorageSchema;
      setDataStorage(parsedValue);
      
      // ✅ Guardar en caché
      saveToCache(key, parsedValue);
      
      console.log('✅ [getStoredData] Datos obtenidos desde AsyncStorage:', {
        zipCode: parsedValue.userResponse?.zipCode,
        howFarCanTravel: parsedValue.userResponse?.howFarCanTravel,
        weeksPregnant: parsedValue.userResponse?.weeksPregnant
      });
      return parsedValue;
    } catch (error) {
      console.error('❌ [getStoredData] Error:', error);
      setDataStorage(undefined);
      return undefined;
    }
  }, [key, isCacheValid, getFromCache, saveToCache, dataStorage]);

  const removeAnswers = useCallback(async () => {
    try {
      const currentData = await getStoredData();
      if (currentData) {
        const { userResponse, ...rest } = currentData;
        await saveStorageData(rest);
      }
      return { result: true };
    } catch (e) {
      console.error('❌ [removeAnswers] Error:', e);
      return { result: false };
    }
  }, [getStoredData, saveStorageData]);

  const saveWithKey = useCallback(async (key: string, value: any) => {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
      
      // ✅ Actualizar caché para claves específicas
      saveToCache(key, value);
      
      setDataStorage(value);
    } catch (e) {
      console.error('Error saving data', e);
    }
  }, [saveToCache]);

  const getByKey = useCallback(async (key: string) => {
    try {
      // ✅ Verificar caché primero
      if (isCacheValid(key)) {
        return getFromCache(key);
      }

      const currentValue = await AsyncStorage.getItem(key);
      const jsonValue = JSON.parse(currentValue as string);
      
      // ✅ Guardar en caché
      saveToCache(key, jsonValue);
      
      return jsonValue;
    } catch (e) {
      console.error('Error retrieving data', e);
    }
  }, [isCacheValid, getFromCache, saveToCache]);

  return {
    dataStorage,
    saveStorageData,
    removeStorage,
    removeAnswers,
    getStoredData,
    saveWithKey,
    getByKey,
  };
};

export default useLocalStorage;
