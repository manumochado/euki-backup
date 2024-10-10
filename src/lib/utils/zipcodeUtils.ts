//import data from '../data/zip_codes.json';

export type LocationData = {
  zip: string | number;
  lat: number;
  lng: number;
  city: string;
  state_id: string;
  state_name: string;
  zcta: string;
  parent_zcta: string;
  population: number;
  density: number;
  county_fips: number;
  county_name: string;
  county_weights: { [key: string]: number };
  county_names_all: string;
  county_fips_all: string;
  imprecise: string;
  military: string;
  timezone: string;
};

export const findByZipCode = (
  zipcode: string | number,
): LocationData | undefined => {
  return data.find(item => item.zip === zipcode);
};
