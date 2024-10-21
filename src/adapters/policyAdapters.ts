import { API_URL, HEADERS } from '@/lib/constants/envConstants';
import { QueryFunctionContext, useQuery } from '@tanstack/react-query';
import {
  GestationalLimitsSchema,
  PolicyMinorsSchema,
  WaitingPeriodsSchema,
} from '@/schemas/policyShemas';

export const useGestationalLimitsByState = (state: string) => {
  return useQuery({
    queryKey: ['gestationalLimitsByState', state],
    queryFn: GetGestationalLimitsByState,
    enabled: !!state,
  });
};
export const GetGestationalLimitsByState = async (
  context: QueryFunctionContext<['gestationalLimitsByState', string]>,
): Promise<GestationalLimitsSchema> => {
  const [, state] = context.queryKey;
  const url: string = `${API_URL}/policy/gestational-limits/${state}`;
  const response = await fetch(url, {
    method: 'GET',
    headers: HEADERS,
  });

  const jsonResponse = (await response.json()) as GestationalLimitsSchema;
  return jsonResponse;
};

export const getGestationalLimits =
  async (): Promise<GestationalLimitsSchema> => {
    const url: string = `${API_URL}/policy/gestational-limits`;
    const response = await fetch(url, {
      method: 'GET',
      headers: HEADERS,
    });

    const jsonResponse = (await response.json()) as GestationalLimitsSchema;
    return jsonResponse;
  };

//

export const usePolicyMinorsByState = (state: string) => {
  return useQuery({
    queryKey: ['policyMinorsByState', state],
    queryFn: getPolicyMinorsByState,
    enabled: !!state,
  });
};

export const getPolicyMinorsByState = async (
  context: QueryFunctionContext<['policyMinorsByState', string]>,
): Promise<PolicyMinorsSchema> => {
  const [, state] = context.queryKey;
  const url: string = `${API_URL}/policy/minors/${state}`;
  const response = await fetch(url, {
    method: 'GET',
    headers: HEADERS,
  });

  const jsonResponse = (await response.json()) as PolicyMinorsSchema;
  return jsonResponse;
};

export const getPolicyMinors = async (): Promise<PolicyMinorsSchema> => {
  const url: string = `${API_URL}/policy/minors`;
  const response = await fetch(url, {
    method: 'GET',
    headers: HEADERS,
  });

  const jsonResponse = (await response.json()) as PolicyMinorsSchema;
  return jsonResponse;
};

//

export const useWaitingPeriodsByState = (state: string) => {
  return useQuery({
    queryKey: ['waitingPeriodsByState', state],
    queryFn: getWaitingPeriodsByState,
    enabled: !!state,
  });
};

export const getWaitingPeriodsByState = async (
  context: QueryFunctionContext<['waitingPeriodsByState', string]>,
): Promise<WaitingPeriodsSchema> => {
  const [, state] = context.queryKey;
  const url: string = `${API_URL}/policy/waiting-periods/${state}`;
  const response = await fetch(url, {
    method: 'GET',
    headers: HEADERS,
  });

  const jsonResponse = (await response.json()) as WaitingPeriodsSchema;
  return jsonResponse;
};

export const getWaitingPeriods = async (): Promise<WaitingPeriodsSchema[]> => {
  const url: string = `${API_URL}/policy/waiting-periods`;
  const response = await fetch(url, {
    method: 'GET',
    headers: HEADERS,
  });

  const jsonResponse = (await response.json()) as WaitingPeriodsSchema[];
  return jsonResponse;
};
