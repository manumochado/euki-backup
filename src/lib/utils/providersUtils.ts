import {
  ProvidersSchemaResponse,
  ServicesSchema,
  ProvidersFormatedList,
  ClinicSchema,
} from '@/schemas/providerSchemas';
import {
  TelehealthProviderSchema,
  TelehealthProvidersSchema,
  TelehealthServicesSchema,
} from '@/schemas/telehealthProvider';
import { ProvidersItemSchema } from '@/components/complex/BoxProviderItem';
import { USA_STATES } from '@/lib/constants/usaStates';
import { ProviderDetailPageSchema } from '@/pages/ProviderDetailPage';

const createServices = (
  services: ServicesSchema | TelehealthServicesSchema,
) => {
  return Object.entries(services)
    .filter(([, value]) => value === true)
    .map(([key]) => key);
};

const formatProvidersByStates = (
  response: ProvidersSchemaResponse,
): ProvidersFormatedList[] => {
  const { clinics, next } = response;
  return clinics.reduce((acc, currentClinic) => {
    const state = currentClinic.state;

    const providerItem: ProvidersItemSchema = {
      id: currentClinic.id,
      location: `${currentClinic.streetAddress}, ${currentClinic.city}, ${currentClinic.state} ${currentClinic.zipcode}`,
      name: currentClinic.name,
      services: createServices(currentClinic.services),
      urlSlug: currentClinic.urlSlug,
      providerType: 'provider',
    };

    const stateProviders = acc.find(item => item.state === state);

    if (stateProviders) {
      stateProviders.clinics.push(providerItem);
    } else {
      acc.push({
        state,
        stateName: USA_STATES[state],
        next,
        clinics: [providerItem],
      });
    }
    return acc;
  }, [] as ProvidersFormatedList[]);
};

const formatTeleProviders = (
  response: TelehealthProvidersSchema,
): ProvidersFormatedList => {
  const { telehealthProviders, next } = response;

  const clinics: ProvidersItemSchema[] = telehealthProviders.map(clinic => {
    const [urlSlug] = clinic.url.split('/').slice(-1);
    return {
      id: clinic.id,
      location: 'Online provider, no travel required',
      name: clinic.name,
      services: createServices(clinic.services),
      urlSlug: urlSlug,
      providerType: 'teleProvider',
    };
  });

  return {
    state: 'National',
    stateName: 'National',
    next,
    clinics: clinics,
  };
};

const formatSingleProviderDetailPage = (response: {
  clinic: ClinicSchema;
}): ProviderDetailPageSchema => {
  const { clinic } = response;
  const result = {
    name: clinic.name,
    location: clinic.formattedCityState,
    services: createServices(clinic.services),
    paymentInfo: {
      financialSupport: clinic.pricelist
        ? 'Offers financial support'
        : undefined,
      medicaid: clinic.services.medicaid
        ? 'Accepts insurance and medicaid'
        : undefined,
    },
    providerInfo: {
      website: clinic.website,
      phone: clinic.phone,
    },
    address: clinic.streetAddress,
    hours: clinic.hours,
    about: clinic.services.additionalinfo,
    dateupdated: clinic.dateupdated,
  };
  return result;
};

const formatSingleTeleProviderDetailPage = (response: {
  telehealthProvider: TelehealthProviderSchema;
}): ProviderDetailPageSchema => {
  const { telehealthProvider } = response;
  const result = {
    name: telehealthProvider.name,
    location: 'Online provider, no travel required',
    services: createServices(telehealthProvider.services),
    paymentInfo: {
      financialSupport: telehealthProvider.priceList
        ? 'Offers financial support'
        : undefined,
    },
    providerInfo: {
      website: telehealthProvider.website,
      phone: telehealthProvider.phone,
    },
    about: telehealthProvider.services.additionalInfo,
    dateupdated: telehealthProvider.dateUpdated,
  };
  return result;
};

export {
  formatProvidersByStates,
  formatTeleProviders,
  formatSingleProviderDetailPage,
  formatSingleTeleProviderDetailPage,
};
