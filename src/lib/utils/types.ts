type ServiceInfo = {
  additionalinfo?: string;
  earliest?: number;
  surgicalLmp?: number;
  medLmp?: number;
  surgical?: boolean;
  translation?: string | null;
  overallLmp?: number;
  medicalByMail?: boolean;
};

export type ClinicData = {
  id: string;
  location: string;
  name: string;
  services: ServiceInfo;
  urlSlug: string;
  providerType: string;
  state: string;
  latitude: number;
  longitude: number;
  distance?: number;
};

export type StateData = {
  state: string;
  data: ClinicData[];
};

export type UserLocation = {
  zip: string;
  lat: string;
  lng: string;
  city: string;
  state_name: string;
};
