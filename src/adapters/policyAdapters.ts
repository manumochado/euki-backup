import { API_URL, HEADERS } from '@/lib/constants/envConstants';
import { QueryFunctionContext, useQuery } from '@tanstack/react-query';
import { GestationalLimitsShema } from '@/schemas/policyShemas';

export const useGestationalLimitsByState = (state: string) => {
  return useQuery({
    queryKey: ['gestationalLimitsByState', state],
    queryFn: GetGestationalLimitsByState,
    enabled: !!state,
  });
};
export const GetGestationalLimitsByState = async (
  context: QueryFunctionContext<['gestationalLimitsByState', string]>,
): Promise<GestationalLimitsShema> => {
  const [, state] = context.queryKey;
  const url: string = `${API_URL}/policy/gestational-limits/${state}`;
  const response = await fetch(url, {
    method: 'GET',
    headers: HEADERS,
  });

  const jsonResponse = (await response.json()) as GestationalLimitsShema;
  return jsonResponse;
};
