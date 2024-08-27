// import { ProvidersInterface } from './providersTypes';
const API_URL = 'https://www.ineedana.com/api/v2/';
const token = 'b65cfd40-675e-41db-a490-8fb12d09f4d2';
const HEADERS = new Headers({
  Accept: 'application/json',
  'Content-Type': 'application/json',
  Authorization: `Bearer ${token}`,
});

import {
  ProvidersSchemaResponse,
  ProvidersFormatedList,
} from '@/schemas/provider';

import { QueryFunctionContext, useQuery } from '@tanstack/react-query';
import { formatProviders } from '@/lib/utils/providersUtils';

import { TelehealthProvidersSchema } from '@/schemas/telehealthProvider';

/**
 * Custom React hook that fetches and manages providers data.
 * It uses the `useQuery` hook from `@tanstack/react-query` to handle caching and fetching.
 *
 * @param state - The state for which to fetch providers.
 * @returns A `useQuery` result object containing the fetched data and various status properties.
 */
export function useGetProviders(state: string) {
  return useQuery({ queryKey: ['getProviders', state], queryFn: getProviders });
}
export async function getProviders(
  context: QueryFunctionContext<['getProviders', string]>,
): Promise<ProvidersFormatedList[]> {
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
      return formatProviders(accumulatedData.clinics);
    }
  };

  // const initialUrl = `${API_URL}providers?state=${context.queryKey[1]}&locale=en-US`;
  const initialUrl = `${API_URL}providers?locale=en-US`;
  return fetchProviders(initialUrl);
}

/**
 * Custom React hook that fetches and manages telehealth providers data.
 * It uses the `useQuery` hook from `@tanstack/react-query` to handle caching and fetching.
 *
 * @param state - The state for which to fetch telehealth providers.
 * @returns A `useQuery` result object containing the fetched data and various status properties.
 */
export function useGetTeleHealthProviders(state: string) {
  return useQuery({
    queryKey: ['getTeleHealthProviders', state],
    queryFn: GetTeleHealthProviders,
  });
}
export async function GetTeleHealthProviders(
  context: QueryFunctionContext<['getTeleHealthProviders', string]>,
): Promise<TelehealthProvidersSchema> {
  const fetchTeleHealthProviders = async (
    url: string,
    accumulatedData: TelehealthProvidersSchema = {
      telehealthProviders: [],
      next: null,
    },
  ): Promise<TelehealthProvidersSchema> => {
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
      return accumulatedData;
    }
  };

  const initialUrl = `${API_URL}telehealth-providers?state=${context.queryKey[1]}&locale=en-US`;
  return fetchTeleHealthProviders(initialUrl);
}
