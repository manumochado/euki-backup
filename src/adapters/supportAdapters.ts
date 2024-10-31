import { API_URL, HEADERS } from '@/lib/constants/envConstants';
import { QueryFunctionContext, useQuery } from '@tanstack/react-query';

import {
  SupportOrgSchema,
  SupportResponse,
  SupportsFormatedList,
} from '@/schemas/supportSchemas';
import { KeyValueType } from '@/schemas/commonShemas';

import { formatSupports } from '@/lib/utils/supportsUtils';
import { convertToQuery } from '@/lib/utils/stringUtils';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StorageSchema } from '@/lib/hooks/useLocalStorage';

export function useGetSupportBySlug(slug: string, payload: KeyValueType) {
  return useQuery({
    queryKey: ['getSupportBySlug', slug, payload],
    queryFn: GetSupportBySlug,
  });
}
export async function GetSupportBySlug(
  context: QueryFunctionContext<['getSupportBySlug', string, KeyValueType]>,
): Promise<SupportOrgSchema> {
  const [, slug, queryParams] = context.queryKey;
  const queryString = convertToQuery(queryParams);
  const url: string = `${API_URL}/support-org/${slug}${queryString}`;
  const response = await fetch(url, {
    method: 'GET',
    headers: HEADERS,
  });

  const jsonResponse = (await response.json()) as {
    supportOrg: SupportOrgSchema;
  };
  return jsonResponse.supportOrg;
}

export type PageParamsType = {
  state: number;
  nextPage: string | null;
};

export function useFetchAllSupports() {
  return useQuery({
    queryKey: ['fetchAllSupports'],
    queryFn: FetchAllSupports,
    staleTime: 1000 * 60 * 60,
    retry: 5,
    retryDelay: attemptIndex => Math.min(2000 * 2 ** attemptIndex, 30000),
  });
}

export async function FetchAllSupports(): Promise<SupportsFormatedList> {
  const fetchAllData = async (
    nextPage: string | null = null,
    accumulatedData: SupportResponse = { supportOrgs: [], next: null },
  ): Promise<SupportsFormatedList> => {
    const queryParams: KeyValueType = {
      locale: 'es',
      orderby: 'alphabetical',
    };

    const queryString = convertToQuery(queryParams);
    const baseUrl = `${API_URL}/support-orgs`;
    const url = nextPage ? nextPage : `${baseUrl}${queryString}`;

    try {
      const localStorage = await AsyncStorage.getItem('euky-storage');
      const localStorageJson = JSON.parse(
        localStorage as string,
      ) as StorageSchema;
      try {
        if (localStorageJson && localStorageJson.supports) {
          return localStorageJson.supports;
        }

        const response = await fetch(url, {
          method: 'GET',
          headers: HEADERS,
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data: SupportResponse = await response.json();

        accumulatedData.supportOrgs = accumulatedData.supportOrgs.concat(
          data.supportOrgs,
        );
        accumulatedData.next = data.next;

        if (data.next) {
          return fetchAllData(data.next, accumulatedData);
        } else {
          const formatedData = await formatSupports(accumulatedData);
          // Save data to local storage
          const newStorageData = {
            ...localStorageJson,
            supports: formatedData,
          };
          await AsyncStorage.setItem(
            'euky-storage',
            JSON.stringify(newStorageData),
          );

          return formatedData;
        }
      } catch (error) {
        console.error('Error fetching supports:', error);
        const formatedData = await formatSupports(accumulatedData);
        const newStorageData = {
          ...localStorageJson,
          supports: formatedData,
        };
        await AsyncStorage.setItem(
          'euky-storage',
          JSON.stringify(newStorageData),
        );
        return formatedData;
      }
    } catch (error) {
      console.error('Error fetching supports:', error);
      return { supportOrgs: [], next: null };
    }
  };

  return fetchAllData();
}
