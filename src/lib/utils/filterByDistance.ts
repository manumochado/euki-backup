import { getDistanceInMiles } from './distance';
import { getZipCodeByZip } from '../data/dbQueries';
import { ClinicsGroupByState } from '@/schemas/providerSchemas';
import { ProvidersItemSchema } from '@/components/complex/BoxProviderItem';
import type { UserLocation } from './types';

type FilterParams = {
  distanceInMiles: number;
  statesClinicsData: ClinicsGroupByState[];
  zipCode: string;
};

const filterClinicsByDistance = async ({
  distanceInMiles,
  statesClinicsData,
  zipCode,
}: FilterParams): Promise<ProvidersItemSchema[]> => {
  const userLocation: UserLocation | null = await getZipCodeByZip(zipCode);

  if (!userLocation) {
    return statesClinicsData.flatMap(stateData => stateData.data);
  }

  let allClinics: ProvidersItemSchema[] = [];

  const teleProvidersSetting = { distance: 0, inDistanceRange: true };

  statesClinicsData.forEach(stateData => {
    const clinicsWithDistance = stateData.data
      .map(clinic => {
        if (clinic.providerType === 'teleProvider') {
          const isInUserState = clinic.state.includes(userLocation.state_name);
          if (!isInUserState) {
            return null; // Retira los teleProviders fuera del estado.
          }
          return {
            ...clinic,
            ...teleProvidersSetting,
          };
        }

        const clinicDistance = getDistanceInMiles(
          {
            lat: userLocation.lat,
            lon: userLocation.lng,
          },
          {
            lat: clinic.latitude?.toString() || '',
            lon: clinic.longitude?.toString() || '',
          },
        );

        return {
          ...clinic,
          distance: clinicDistance,
          inDistanceRange: clinicDistance <= distanceInMiles,
        };
      })
      .filter((clinic): clinic is ProvidersItemSchema => clinic !== null); // Filtrar los valores nulos.

    allClinics = [...allClinics, ...clinicsWithDistance];
  });

  const uniqueClinics = Array.from(
    new Map(allClinics.map(clinic => [clinic.id, clinic])).values(),
  );

  return uniqueClinics.sort((a, b) => a.distance! - b.distance!);
};

export default filterClinicsByDistance;
