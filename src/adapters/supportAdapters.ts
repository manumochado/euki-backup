import { API_URL, HEADERS } from '@/lib/constants/envConstants';
import { QueryFunctionContext, useQuery } from '@tanstack/react-query';

import {
  SupportOrgSchema,
  SupportResponse,
  SupportsFormatedList,
} from '@/schemas/supportSchemas';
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
    locale: 'es',
    state: stateId,
  };
  const queryString = convertToQuery(queryParams);
  const baseUrl = `${API_URL}/support-orgs/`;
  const url = nextPage ? nextPage : `${baseUrl}${queryString}`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: HEADERS,
    });

    const data: SupportResponse = await response.json();
    if (data.supportOrgs.length) {
      const formatedData = await formatSupports(data, stateId);
      return {
        data: formatedData,
        state,
      };
    }
  } catch (error) {
    console.error(error);
  }
}

export function useFetchAllSupportsNew() {
  return useQuery({
    queryKey: ['fetchAllSupports'],
    queryFn: FetchAllSupportsNew,
    staleTime: 1000 * 60 * 60,
    retry: 5,
    retryDelay: attemptIndex => Math.min(2000 * 2 ** attemptIndex, 30000),
  });
}

export async function FetchAllSupportsNew(): Promise<SupportsFormatedList> {
  const fetchAllData = async (
    stateIndex: number = 1,
    nextPage: string | null = null,
    accumulatedData: SupportsFormatedList = { supportOrgs: [], next: null },
  ): Promise<SupportsFormatedList> => {
    if (stateIndex >= Object.keys(USA_STATES).length) {
      console.log('No more states to fetch');
      return accumulatedData;
    }

    const stateId = Object.keys(USA_STATES)[stateIndex];

    const queryParams: KeyValueType = {
      locale: 'es',
      state: stateId,
    };

    const queryString = convertToQuery(queryParams);
    const baseUrl = `${API_URL}/support-orgs/`;
    const url = nextPage ? nextPage : `${baseUrl}${queryString}`;

    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: HEADERS,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: SupportResponse = await response.json();
      const formattedData = await formatSupports(data, stateId);

      accumulatedData.supportOrgs = accumulatedData.supportOrgs.concat(
        formattedData.supportOrgs,
      );
      accumulatedData.next = data.next;

      if (data.next) {
        return fetchAllData(stateIndex, data.next, accumulatedData);
      } else {
        return fetchAllData(stateIndex + 1, null, accumulatedData);
      }
    } catch (error) {
      console.error('Error fetching supports:', error);
      return accumulatedData;
    }
  };

  return fetchAllData();
}
