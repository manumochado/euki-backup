import { ProvidersInterface } from './providersTypes';
const API_URL = 'https://www.ineedana.com/api/v2/';
const token = 'b65cfd40-675e-41db-a490-8fb12d09f4d2';

const getProviders = async (): Promise<ProvidersInterface> => {
  try {
    const response = await fetch(`${API_URL}providers?state=CA&locale=en-US`, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }

    const data = await response.json();
    return data as ProvidersInterface;
  } catch (error) {
    console.error('Failed to fetch providers:', error);
    throw error;
  }
};

export { getProviders };
