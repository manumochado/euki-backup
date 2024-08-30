import { API_URL, HEADERS } from '@/lib/constants/envConstants';

import { QueryFunctionContext, useQuery } from '@tanstack/react-query';

import {
  SupportResponse,
  SupportsFormatedList,
} from '@/schemas/supportSchemas';
import { KeyValueType } from '@/schemas/commonShemas';

import { formatSupports } from '@/lib/utils/supportsUtils';
import { convertToQuery } from '@/lib/utils/stringUtils';

export function useGetSupports(payload: KeyValueType) {
  return useQuery({
    queryKey: ['getSupports', payload],
    queryFn: GetSupports,
  });
}
export async function GetSupports(
  context: QueryFunctionContext<['getSupports', KeyValueType]>,
): Promise<SupportsFormatedList> {
  const [, queryParams] = context.queryKey;
  const queryString = convertToQuery(queryParams);
  const url: string = `${API_URL}/telehealth-provider${queryString}`;
  const response = await fetch(url, {
    method: 'GET',
    headers: HEADERS,
  });

  const jsonResponse = (await response.json()) as SupportResponse;
  const formatedResponse = formatSupports(jsonResponse);
  return formatedResponse;
}
