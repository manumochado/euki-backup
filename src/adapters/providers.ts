const API_URL = 'https://www.ineedana.com/api/v2';
const token = 'b65cfd40-675e-41db-a490-8fb12d09f4d2';
const HEADERS = new Headers({
  Accept: 'application/json',
  'Content-Type': 'application/json',
  Authorization: `Bearer ${token}`,
});

import { KeyValueType } from '@/schemas/commonShemas';

import {
  ProvidersSchemaResponse,
  ProvidersFormatedList,
  ClinicSchema,
} from '@/schemas/providerSchemas';

import {
  formatProvidersByStates,
  formatSingleProviderDetailPage,
  formatSingleTeleProviderDetailPage,
  formatTeleProviders,
} from '@/lib/utils/providersUtils';

import {
  TelehealthProviderSchema,
  TelehealthProvidersSchema,
} from '@/schemas/telehealthProvider';

import { convertToQuery } from '@/lib/utils/stringUtils';
import { QueryFunctionContext, useQuery } from '@tanstack/react-query';
import { ProviderDetailPageSchema } from '@/pages/ProviderDetailPage';

/**
 * Custom React hook that fetches and manages providers data.
 * It uses the `useQuery` hook from `@tanstack/react-query` to handle caching and fetching.
 *
 * @param state - The state for which to fetch providers.
 * @returns A `useQuery` result object containing the fetched data and various status properties.
 */
export function useGetProviders(payload: KeyValueType) {
  return useQuery({
    queryKey: ['getProviders', payload],
    queryFn: getProviders,
  });
}
export async function getProviders(
  context: QueryFunctionContext<['getProviders', KeyValueType]>,
): Promise<ProvidersFormatedList[]> {
  const [, queryParams] = context.queryKey;
  const fetchProviders = async (
    url: string,
    accumulatedData: ProvidersSchemaResponse = { clinics: [], next: null },
  ): Promise<ProvidersFormatedList[]> => {
    const response = await fetch(url, {
      method: 'GET',
      headers: HEADERS,
    });

    const data = (await response.json()) as ProvidersSchemaResponse;

    accumulatedData.clinics = accumulatedData.clinics.concat(data.clinics);

    if (data.next) {
      return fetchProviders(data.next, accumulatedData);
    } else {
      return formatProvidersByStates(accumulatedData);
    }
  };

  const queryString = convertToQuery(queryParams);
  const initialUrl = `${API_URL}/providers${queryString}`;
  return fetchProviders(initialUrl);
}

/**
 * Custom React hook that fetches and manages telehealth providers data.
 * It uses the `useQuery` hook from `@tanstack/react-query` to handle caching and fetching.
 *
 * @param state - The state for which to fetch telehealth providers.
 * @returns A `useQuery` result object containing the fetched data and various status properties.
 */
export function useGetTeleHealthProviders(payload: KeyValueType) {
  return useQuery({
    queryKey: ['getTeleHealthProviders', payload],
    queryFn: GetTeleHealthProviders,
  });
}
export async function GetTeleHealthProviders(
  context: QueryFunctionContext<['getTeleHealthProviders', KeyValueType]>,
): Promise<ProvidersFormatedList> {
  const [, queryParams] = context.queryKey;

  const fetchTeleHealthProviders = async (
    url: string,
    accumulatedData: TelehealthProvidersSchema = {
      telehealthProviders: [],
      next: null,
    },
  ): Promise<ProvidersFormatedList> => {
    const response = await fetch(url, {
      method: 'GET',
      headers: HEADERS,
    });

    const data = (await response.json()) as TelehealthProvidersSchema;

    accumulatedData.telehealthProviders =
      accumulatedData.telehealthProviders.concat(data.telehealthProviders);

    if (data.next) {
      return fetchTeleHealthProviders(data.next, accumulatedData);
    } else {
      return formatTeleProviders(accumulatedData);
    }
  };

  const queryString = convertToQuery(queryParams);
  const initialUrl = `${API_URL}/telehealth-providers${queryString}`;
  return fetchTeleHealthProviders(initialUrl);
}

//
//
//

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

//
//
//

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
