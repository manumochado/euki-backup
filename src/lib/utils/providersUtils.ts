import {
  ClinicSchema,
  ServicesSchema,
  ProvidersFormatedList,
} from '@/schemas/provider';
import { ProvidersItemSchema } from '@/components/complex/BoxProviderItem';
import { USA_STATES } from '@/lib/constants/Info';

const createServices = (services: ServicesSchema) => {
  return Object.entries(services)
    .filter(([, value]) => value === true)
    .map(([key]) => key);
};

const formatProviders = (clinics: ClinicSchema[]): ProvidersFormatedList[] => {
  return clinics.reduce((acc, currentClinic) => {
    const state = currentClinic.state;

    const providerItem: ProvidersItemSchema = {
      id: currentClinic.id,
      name: currentClinic.name,
      location: `${currentClinic.streetAddress}, ${currentClinic.city}, ${currentClinic.state} ${currentClinic.zipcode}`,
      services: createServices(currentClinic.services),
    };

    const stateProviders = acc.find(item => item.state === state);

    if (stateProviders) {
      stateProviders.clinics.push(providerItem);
    } else {
      acc.push({
        state,
        stateName: USA_STATES[state],
        clinics: [providerItem],
      });
    }
    return acc;
  }, [] as ProvidersFormatedList[]);
};

export { formatProviders };
