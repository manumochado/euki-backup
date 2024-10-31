import { API_URL, HEADERS } from '@/lib/constants/envConstants';
import { KeyValueType } from '@/schemas/commonShemas';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  ProvidersSchemaResponse,
  ClinicSchema,
  ProvidersFormatedList,
} from '@/schemas/providerSchemas';

import {
  formatProviders,
  formatSingleProviderDetailPage,
  formatSingleTeleProviderDetailPage,
  formatTeleProviders,
} from '@/lib/utils/providersUtils';

import {
  TelehealthProviderSchema,
  TelehealthSchemaResponse,
} from '@/schemas/telehealthProviderSchemas';

import { convertToQuery } from '@/lib/utils/stringUtils';
import { QueryFunctionContext, useQuery } from '@tanstack/react-query';
import { ProviderDetailPageSchema } from '@/pages/ProviderDetailPage';
import { StorageSchema } from '@/lib/hooks/useLocalStorage';

export function useGetProviderBySlug(slug: string, payload: KeyValueType) {
  return useQuery({
    queryKey: ['getProviderBySlug', slug, payload],
    queryFn: GetProviderBySlug,
  });
}
export async function GetProviderBySlug(
  context: QueryFunctionContext<['getProviderBySlug', string, KeyValueType]>,
): Promise<ProviderDetailPageSchema> {
  const [, slug, queryParams] = context.queryKey;
  const queryString = convertToQuery(queryParams);
  const url: string = `${API_URL}/provider/${slug}${queryString}`;
  const response = await fetch(url, {
    method: 'GET',
    headers: HEADERS,
  });

  const jsonResponse = (await response.json()) as { clinic: ClinicSchema };
  const formatedResponse = formatSingleProviderDetailPage(jsonResponse);
  return formatedResponse;
}

export function useGetTeleProviderBySlug(slug: string, payload: KeyValueType) {
  return useQuery({
    queryKey: ['getTeleProviderBySlug', slug, payload],
    queryFn: GetTeleProviderBySlug,
  });
}
export async function GetTeleProviderBySlug(
  context: QueryFunctionContext<
    ['getTeleProviderBySlug', string, KeyValueType]
  >,
): Promise<ProviderDetailPageSchema> {
  const [, slug, queryParams] = context.queryKey;
  const queryString = convertToQuery(queryParams);
  const url: string = `${API_URL}/telehealth-provider/${slug}${queryString}`;
  const response = await fetch(url, {
    method: 'GET',
    headers: HEADERS,
  });

  const jsonResponse = (await response.json()) as {
    telehealthProvider: TelehealthProviderSchema;
  };
  const formatedResponse = formatSingleTeleProviderDetailPage(jsonResponse);
  return formatedResponse;
}

export function useFetchProvidersAndTeleProviders() {
  return useQuery({
    queryKey: ['fetchProvidersAndTeleProviders'],
    queryFn: FetchProvidersAndTeleProviders,
    staleTime: 0,
    retry: 3,
    retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
}

export async function FetchProvidersAndTeleProviders(): Promise<ProvidersFormatedList> {
  const fetchAllData = async (
    url: string,
    isTelehealth: boolean,
    accumulatedData: ProvidersFormatedList = { clinics: [], next: null },
  ): Promise<ProvidersFormatedList> => {
    try {
      const localStorage = await AsyncStorage.getItem('euky-storage');
      const localStorageJson = JSON.parse(
        localStorage as string,
      ) as StorageSchema;

      try {
        if (localStorageJson && localStorageJson.providers) {
          return localStorageJson.providers;
        }

        const response = await fetch(url, {
          method: 'GET',
          headers: HEADERS,
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        const formattedData = isTelehealth
          ? await formatTeleProviders(data as TelehealthSchemaResponse)
          : await formatProviders(data as ProvidersSchemaResponse);

        accumulatedData.clinics = accumulatedData.clinics.concat(
          formattedData.clinics,
        );
        accumulatedData.next = data.next;

        if (data.next) {
          return fetchAllData(data.next, isTelehealth, accumulatedData);
        } else if (isTelehealth) {
          // Switch to fetching regular providers
          return fetchAllData(
            `${API_URL}/providers?locale=en-US`,
            false,
            accumulatedData,
          );
        } else {
          // Save data to local storage
          const newStorageData = {
            ...localStorageJson,
            providers: accumulatedData,
          };
          AsyncStorage.setItem('euky-storage', JSON.stringify(newStorageData));

          return accumulatedData;
        }
      } catch (error) {
        console.error('Error fetching providers:', error);
        const newStorageData = {
          ...localStorageJson,
          providers: accumulatedData,
        };
        AsyncStorage.setItem('euky-storage', JSON.stringify(newStorageData));
        return accumulatedData;
      }
    } catch (error) {
      console.error('Error fetching providers:', error);
      return { clinics: [], next: null };
    }
  };

  return fetchAllData(`${API_URL}/telehealth-providers?locale=en-US`, true);
}
