import { API_URL, HEADERS } from '@/lib/constants/envConstants';
import { QueryFunctionContext, useQuery } from '@tanstack/react-query';

import { SupportOrgSchema, SupportResponse } from '@/schemas/supportSchemas';
import { KeyValueType } from '@/schemas/commonShemas';

import { USA_STATES } from '@/lib/constants/usaStates';

import { formatSupports } from '@/lib/utils/supportsUtils';
import { convertToQuery } from '@/lib/utils/stringUtils';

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

export async function FetchAllSupports(pageParams: PageParamsType) {
  let { state, nextPage } = pageParams;

  if (nextPage === null) {
    state += 1;
    if (state === Object.keys(USA_STATES).length) {
      console.log('No more');
    }
  }

  const stateId = Object.keys(USA_STATES)[state];

  const queryParams: KeyValueType = {
    locale: 'en-US',
    state: stateId,
  };
  const queryString = convertToQuery(queryParams);
  const baseUrl = `${API_URL}/support-orgs/`;
  const url = nextPage ? nextPage : `${baseUrl}${queryString}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: HEADERS,
  });

  const data = await response.json();
  const formatedData = await formatSupports(data as SupportResponse, stateId);

  return {
    data: formatedData,
    state,
  };
}
