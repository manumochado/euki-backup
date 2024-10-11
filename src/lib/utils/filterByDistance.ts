import type { StateData, UserLocation, ClinicData } from './types';
import { getDistanceInMiles } from './distance';
import { getZipCodeByZip } from '../data/dbQueries';

type FilterParams = {
  distanceInMiles: number;
  statesClinicsData: StateData[];
  zipCode: string;
  minified?: boolean;
};

const filterClinicsByDistance = async ({
  distanceInMiles,
  statesClinicsData,
  zipCode,
  minified = false,
}: FilterParams): Promise<StateData[] | ClinicData[]> => {
  const userLocation: UserLocation | null = await getZipCodeByZip(zipCode);

  if (!userLocation) {
    return statesClinicsData;
  }

  let allClinics: ClinicData[] = [];
  let filteredStates: StateData[] = statesClinicsData.map(stateData => {
    const filteredClinics = stateData.data
      .map(clinic => {
        const clinicDistance = getDistanceInMiles(
          {
            lat: userLocation.lat,
            lon: userLocation.lng,
          },
          {
            lat: clinic.latitude.toString(),
            lon: clinic.longitude.toString(),
          },
        );

        return {
          ...clinic,
          distance: clinicDistance,
        };
      })
      .filter(clinic => clinic.distance && clinic.distance <= distanceInMiles);

    if (minified) {
      allClinics = [...allClinics, ...filteredClinics];
    }

    return {
      ...stateData,
      data: filteredClinics,
    };
  });

  filteredStates = filteredStates.filter(
    stateData => stateData.data.length > 0,
  );

  if (minified) {
    return allClinics.sort((a, b) => a.distance! - b.distance!);
  }

  return filteredStates;
};

export default filterClinicsByDistance;
