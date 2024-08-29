export type TelehealthServicesSchema = {
  additionalInfo: string;
  earliest: number;
  medLmp: number;
  translation: string;
  counseling: boolean;
  advancedProvision: boolean;
};

export type TelehealthProviderSchema = {
  acn: boolean;
  appointmentForm: string;
  costPills: number;
  currentStatus: string;
  dateUpdated: string;
  deliveryTimeInDays: number;
  displayOnSite: boolean;
  facebook: string;
  id: string;
  instagram: string;
  legalStatus: string;
  medLmp: number;
  minimumAge: number;
  naf: boolean;
  name: string;
  phone: string;
  priceList: string;
  quickLinkToUpdate: string;
  serviceEarliest: number;
  services: TelehealthServicesSchema;
  teleServiceStates: string[];
  twitter: string;
  url: string;
  website: string;
};

export type TelehealthProvidersSchema = {
  telehealthProviders: TelehealthProviderSchema[];
  next: string | null;
};
