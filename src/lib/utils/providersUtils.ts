import {
  ProvidersSchemaResponse,
  ServicesSchema,
  ProvidersFormatedList,
  ClinicSchema,
  ClinicsGroupByState,
} from '@/schemas/providerSchemas';
import {
  TelehealthProviderSchema,
  TelehealthSchemaResponse,
  TelehealthServicesSchema,
} from '@/schemas/telehealthProvider';
import { ProvidersItemSchema } from '@/components/complex/BoxProviderItem';
import { ProviderDetailPageSchema } from '@/pages/ProviderDetailPage';
import { getStoredData } from '@/lib/utils/localStorageUtils';
import { StorageNotesSchema } from '../hooks/useNotesLocalStorage';
// import { SectionListData } from 'react-native';

const createServices = (
  services: ServicesSchema | TelehealthServicesSchema,
) => {
  return Object.entries(services)
    .filter(([, value]) => value === true)
    .map(([key]) => key);
};

const formatProviders = async (
  response: ProvidersSchemaResponse,
): Promise<ProvidersFormatedList> => {
  const { clinics, next } = response;
  const storageNotes = (await getStoredData(
    'euky-notes-storage',
  )) as StorageNotesSchema;
  const clinicList: ProvidersItemSchema[] = clinics.map(clinic => {
    const [urlSlug] = clinic.url.split('/').slice(-1);
    const note = storageNotes[clinic.id] as string;
    return {
      id: clinic.id,
      location: `${clinic.streetAddress}, ${clinic.city}, ${clinic.state} ${clinic.zipcode}`,
      name: clinic.name,
      services: createServices(clinic.services),
      urlSlug: urlSlug,
      providerType: 'provider',
      state: clinic.state,
      notes: note,
    };
  });

  return {
    next,
    clinics: clinicList,
  };
};

const formatTeleProviders = async (
  response: TelehealthSchemaResponse,
): Promise<ProvidersFormatedList> => {
  const { telehealthProviders, next } = response;
  const storageNotes = (await getStoredData(
    'euky-notes-storage',
  )) as StorageNotesSchema;

  const clinics: ProvidersItemSchema[] = telehealthProviders.map(clinic => {
    const [urlSlug] = clinic.url.split('/').slice(-1);
    const note = storageNotes[clinic.id] as string;
    return {
      id: clinic.id,
      location: 'Online provider, no travel required',
      name: clinic.name,
      services: createServices(clinic.services),
      urlSlug: urlSlug,
      providerType: 'teleProvider',
      state: 'NA',
      notes: note,
    };
  });

  return {
    // state: 'NA',
    // stateName: 'National',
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
    id: clinic.id,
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
    id: telehealthProvider.id,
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

const groupClinicsByStates = (
  clinics: ProvidersItemSchema[],
): ClinicsGroupByState[] => {
  return clinics.reduce<ClinicsGroupByState[]>((accumulator, currentClinic) => {
    const { state } = currentClinic;
    const existingStateGroup = accumulator.find(group => group.state === state);

    if (existingStateGroup) {
      existingStateGroup.data = [...existingStateGroup.data, currentClinic];
    } else {
      accumulator.push({
        state,
        data: [currentClinic],
      });
    }

    return accumulator;
  }, []);
};

export {
  groupClinicsByStates,
  formatProviders,
  formatTeleProviders,
  formatSingleProviderDetailPage,
  formatSingleTeleProviderDetailPage,
};
