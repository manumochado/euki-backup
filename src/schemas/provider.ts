export type HoursSchema = {
  source: string;
  Monday: string;
  Tuesday: string;
  Wednesday: string;
  Thursday: string;
  Friday: string;
  Saturday: string;
  Sunday: string;
  timeZone: string;
};

export type ServicesSchema = {
  additionalinfo: string;
  earliest: number;
  medicaid: boolean;
  medicalByMail: boolean;
  surgicalLmp: number;
  surgical: boolean;
  translation: string;
  overallLmp: number;
};

export type ClinicSchema = {
  id: string;
  addressLink: string;
  city: string;
  formattedCityState: string;
  hours: HoursSchema;
  dateupdated: string;
  driveTime: number | null;
  latitude: number;
  longitude: number;
  name: string;
  phone: string;
  services: ServicesSchema;
  state: string;
  streetAddress: string;
  teleServiceStates: string[];
  url: string;
  urlSlug: string;
  website: string;
  yelp: string;
  zipcode: string;
};

export type ProvidersSchema = {
  clinics: ClinicSchema[];
  next: string;
};

export default ProvidersSchema;
