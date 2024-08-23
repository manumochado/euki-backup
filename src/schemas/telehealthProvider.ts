export type TelehealthServicesSchema = {
  additionalInfo: string;
  earliest: number;
  medLmp: number;
  translation: string;
  counseling: boolean;
  advancedProvision: boolean;
};

export type TelehealthProviderSchema = {
  id: string;
  name: string;
  dateUpdated: string;
  currentStatus: string;
  website: string;
  teleServiceStates: string[];
  legalStatus: string;
  naf: boolean;
  phone: string;
  appointmentForm: string;
  medLmp: number;
  serviceEarliest: number;
  quickLinkToUpdate: string;
  url: string;
  twitter: string;
  instagram: string;
  facebook: string;
  displayOnSite: boolean;
  deliveryTimeInDays: number;
  services: TelehealthServicesSchema;
};

export type TelehealthProvidersSchema = {
  telehealthProviders: TelehealthProviderSchema[];
  next: string | null;
};
