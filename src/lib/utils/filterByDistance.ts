import type { StateData, UserLocation } from './types';
import { getDistanceInMiles } from './distance';
import { getZipCodeByZip } from '../data/dbQueries';

type FilterParams = {
  distanceInMiles: number;
  statesClinicsData: StateData[];
  zipCode: string;
  minified?: boolean; // Nueva propiedad para controlar si se devuelven estados sin clínicas
};

const filterClinicsByDistance = async ({
  distanceInMiles,
  statesClinicsData,
  zipCode,
  minified = false,
}: FilterParams): Promise<StateData[]> => {
  console.log('--- Iniciando filtrado de clínicas ---');
  console.log(`ZipCode del usuario: ${zipCode}`);
  console.log(`Distancia máxima permitida: ${distanceInMiles} millas`);
  console.log(`Minified: ${minified}`);

  // Obtener la ubicación del usuario (latitud/longitud) a partir del zipCode
  const userLocation: UserLocation | null = await getZipCodeByZip(zipCode);
  console.log('Ubicación del usuario obtenida:', userLocation);

  if (!userLocation) {
    throw new Error('No se pudo obtener la ubicación del usuario');
  }

  // Mapear y filtrar las clínicas por distancia dentro de cada estado
  let filteredStates: StateData[] = statesClinicsData.map(stateData => {
    console.log(`Filtrando clínicas en el estado: ${stateData.state}`);

    const filteredClinics = stateData.data.filter(clinic => {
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
      console.log(
        `Distancia a la clínica ${clinic.name}: ${clinicDistance} millas`,
      );

      return clinicDistance <= distanceInMiles;
    });

    return {
      ...stateData,
      data: filteredClinics,
    };
  });

  // Si minified es true, eliminamos los estados que no tienen clínicas tras el filtrado
  if (minified) {
    filteredStates = filteredStates.filter(
      stateData => stateData.data.length > 0,
    );
  }

  console.log('--- Filtrado completado ---');
  return filteredStates;
};

export default filterClinicsByDistance;
