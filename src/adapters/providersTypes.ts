interface Hours {
  source: string;
  Monday: string;
  Tuesday: string;
  Wednesday: string;
  Thursday: string;
  Friday: string;
  Saturday: string;
  Sunday: string;
  timeZone: string;
}

interface Services {
  additionalinfo: string;
  earliest: number;
  medicaid: boolean;
  medicalByMail: boolean;
  surgicalLmp: number;
  surgical: boolean;
  translation: string;
  overallLmp: number;
}

interface Clinic {
  id: string;
  addressLink: string;
  city: string;
  formattedCityState: string;
  hours: Hours;
  dateupdated: string;
  driveTime: number | null;
  latitude: number;
  longitude: number;
  name: string;
  phone: string;
  services: Services;
  state: string;
  streetAddress: string;
  teleServiceStates: string[];
  url: string;
  urlSlug: string;
  website: string;
  yelp: string;
  zipcode: string;
}

export interface ProvidersInterface {
  clinics: Clinic[];
  next: string;
}
