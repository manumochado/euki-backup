import { API_URL, HEADERS } from '@/lib/constants/envConstants';
import { KeyValueType } from '@/schemas/commonShemas';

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

// export type PaginatorParamsType = {
//   state: number;
//   nextPage: string | null;
// };

// export async function FetchAllProviders(pageParams: PaginatorParamsType) {
//   let { state, nextPage } = pageParams;
//   const isTelehealth = state === 0;

//   if (nextPage === null) {
//     state += 1;
//     if (state === Object.keys(USA_STATES).length) {
//       console.log('No more');
//     }
//   }

//   const queryParams: KeyValueType = {
//     locale: 'en-US',
//     ...(!isTelehealth ? { state: Object.keys(USA_STATES)[state] } : {}),
//   };
//   const queryString = convertToQuery(queryParams);

//   const baseUrl = isTelehealth
//     ? `${API_URL}/telehealth-providers`
//     : `${API_URL}/providers`;

//   const url = nextPage ? nextPage : `${baseUrl}${queryString}`;

//   const response = await fetch(url, {
//     method: 'GET',
//     headers: HEADERS,
//   });

//   const data = await response.json();

//   const formatedData = isTelehealth
//     ? await formatTeleProviders(data as TelehealthSchemaResponse)
//     : await formatProviders(data as ProvidersSchemaResponse);

//   return {
//     data: formatedData,
//     state,
//   };
// }

export function useFetchProvidersAndTeleProviders() {
  return useQuery({
    queryKey: ['fetchProvidersAndTeleProviders'],
    queryFn: FetchProvidersAndTeleProviders,
    staleTime: 1000 * 60 * 60,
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
        return accumulatedData;
      }
    } catch (error) {
      console.error('Error fetching providers:', error);
      return accumulatedData;
    }
  };

  return fetchAllData(`${API_URL}/telehealth-providers?locale=en-US`, true);
}
