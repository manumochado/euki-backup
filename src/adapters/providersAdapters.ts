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

  if (!response.ok) {
    if (response.status === 429) {
      console.log('⛔️ Error 429: Too Many Requests - Rate limit exceeded');
    }
    throw new Error(`HTTP error! status: ${response.status}`);
  }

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

  if (!response.ok) {
    if (response.status === 429) {
      console.log('⛔️ Error 429: Too Many Requests - Rate limit exceeded');
    }
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const jsonResponse = (await response.json()) as {
    telehealthProvider: TelehealthProviderSchema;
  };
  const formatedResponse = formatSingleTeleProviderDetailPage(jsonResponse);
  return formatedResponse;
}

export function useFetchProvidersAndTeleProviders() {
  return useQuery({
    queryKey: ['fetchProvidersAndTeleProviders'],
    queryFn: async () => {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 30000);
      
      try {
        const result = await FetchProvidersAndTeleProviders();
        clearTimeout(timeoutId);
        return result;
      } catch (error) {
        clearTimeout(timeoutId);
        throw error;
      }
    },
    staleTime: 0,
    retry: 3,
    retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000),
    placeholderData: undefined,
  });
}

export async function FetchProvidersAndTeleProviders(): Promise<ProvidersFormatedList> {
  
  const fetchAllData = async (
    url: string,
    isTelehealth: boolean,
    accumulatedData: ProvidersFormatedList = { clinics: [], next: null },
  ): Promise<ProvidersFormatedList> => {
    const localStorage = await AsyncStorage.getItem('euky-storage');
    const localStorageJson = JSON.parse(
      localStorage as string,
    ) as StorageSchema;

    if (localStorageJson?.providers) {
      return localStorageJson.providers;
    }

    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: HEADERS,
      });

      if (!response.ok) {
        if (response.status === 429) {
          console.log('⛔️ Error 429: Too Many Requests - Rate limit exceeded');
        }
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
        return fetchAllData(
          `${API_URL}/providers?locale=en-US`,
          false,
          accumulatedData,
        );
      } else {
        const newStorageData = {
          ...localStorageJson,
          providers: accumulatedData,
        };
        AsyncStorage.setItem('euky-storage', JSON.stringify(newStorageData));

        return accumulatedData;
      }
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        throw new Error('Request timeout');
      }
      throw error;
    }
  };

  return fetchAllData(`${API_URL}/telehealth-providers?locale=en-US`, true);
}
