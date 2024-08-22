// import { ProvidersInterface } from './providersTypes';
const API_URL = 'https://www.ineedana.com/api/v2/';
const token = 'b65cfd40-675e-41db-a490-8fb12d09f4d2';
const HEADERS = new Headers({
  Accept: 'application/json',
  'Content-Type': 'application/json',
  Authorization: `Bearer ${token}`,
});

// const getProviders = async (): Promise<ProvidersInterface> => {
//   try {
//     const response = await fetch(`${API_URL}providers?state=CA&locale=en-US`, {
//       method: 'GET',
//       headers: HEADERS,
//     });

//     if (!response.ok) {
//       throw new Error(`Error: ${response.statusText}`);
//     }

//     const data = await response.json();
//     return data as ProvidersInterface;
//   } catch (error) {
//     throw error;
//   }
// };

// export { getProviders };

import { ProvidersSchemas } from '@/schemas/provider';
import { QueryFunctionContext, useQuery } from '@tanstack/react-query';

export type User = {
  name: string;
  email?: string | undefined;
};

export function useGetProviders() {
  return useQuery({ queryKey: ['getProviders'], queryFn: getProviders });
}

export async function getProviders(
  context: QueryFunctionContext<['getUser', number]>,
) {
  const response = await fetch(`${API_URL}/users/${context.queryKey[1]}`, {
    method: 'GET',
    headers: HEADERS,
  });

  return (await response.json()) as ProvidersSchemas;
}
