import { API_URL, HEADERS } from '@/lib/constants/envConstants';
import { KeyValueType } from '@/schemas/commonShemas';

import {
  ProvidersSchemaResponse,
  ClinicSchema,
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
import { USA_STATES } from '@/lib/constants/usaStates';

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

export type PageParamsType = {
  state: number;
  nextPage: string | null;
};

export async function FetchAllProviders(pageParams: PageParamsType) {
  let { state, nextPage } = pageParams;
  const isTelehealth = state === 0;

  if (nextPage === null) {
    state += 1;
    if (state === Object.keys(USA_STATES).length) {
      console.log('No more');
    }
  }

  const queryParams: KeyValueType = {
    locale: 'en-US',
    ...(!isTelehealth ? { state: Object.keys(USA_STATES)[state] } : {}),
  };
  const queryString = convertToQuery(queryParams);

  const baseUrl = isTelehealth
    ? `${API_URL}/telehealth-providers/`
    : `${API_URL}/providers/`;

  const url = nextPage ? nextPage : `${baseUrl}${queryString}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: HEADERS,
  });

  const data = await response.json();

  const formatedData = isTelehealth
    ? await formatTeleProviders(data as TelehealthSchemaResponse)
    : await formatProviders(data as ProvidersSchemaResponse);

  return {
    data: formatedData,
    state,
  };
}
