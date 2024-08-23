// import { ProvidersInterface } from './providersTypes';
const API_URL = 'https://www.ineedana.com/api/v2/';
const token = 'b65cfd40-675e-41db-a490-8fb12d09f4d2';
const HEADERS = new Headers({
  Accept: 'application/json',
  'Content-Type': 'application/json',
  Authorization: `Bearer ${token}`,
});

import { ProvidersSchema } from '@/schemas/provider';
import { TelehealthProvidersSchema } from '@/schemas/telehealthProvider';
import { QueryFunctionContext, useQuery } from '@tanstack/react-query';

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
) {
  let providersData: ProvidersSchema = { clinics: [], next: null };
  let nextUrl:
    | string
    | null = `${API_URL}providers?state=${context.queryKey[1]}&locale=en-US`;

  while (nextUrl) {
    const response = await fetch(nextUrl, {
      method: 'GET',
      headers: HEADERS,
    });

    const data = (await response.json()) as ProvidersSchema;

    providersData.clinics = providersData.clinics.concat(data.clinics);
    nextUrl = data.next;
  }

  return providersData;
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
) {
  let providersData: TelehealthProvidersSchema = {
    telehealthProviders: [],
    next: null,
  };
  let nextUrl:
    | string
    | null = `${API_URL}telehealth-providers?state=${context.queryKey[1]}&locale=en-US`;

  while (nextUrl) {
    const response = await fetch(nextUrl, {
      method: 'GET',
      headers: HEADERS,
    });

    const data = (await response.json()) as TelehealthProvidersSchema;

    providersData.telehealthProviders =
      providersData.telehealthProviders.concat(data.telehealthProviders);
    nextUrl = data.next;
  }

  return providersData;
}
