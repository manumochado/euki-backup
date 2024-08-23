export type TelehealthServicesSchema = {
  additionalInfo: string;
  earliest: number;
  medLmp: number;
  translation: string;
  counseling: boolean;
  advancedProvision: boolean;
  medicaid: boolean;
  acceptsInsurance: boolean;
  acceptsFSA: boolean;
};

export type TelehealthProviderSchema = {
  id: string;
  dateUpdated: string;
  currentStatus: string;
  website: string;
  teleServiceStates: string[];
  legalStatus: string;
  acn: boolean;
  naf: boolean;
  phone: string;
  appointmentForm: string;
  priceList: string;
  medLmp: number;
  serviceEarliest: number;
  minimumAge: number;
  quickLinkToUpdate: string;
  is501c3: boolean;
  url: string;
  twitter: string;
  instagram: string;
  facebook: string;
  costPills: number;
  deliveryTimeInDays: number;
  services: TelehealthServicesSchema;
};

export type TelehealthProvidersSchema = {
  telehealthProviders: TelehealthProviderSchema[];
  next: string;
};

export default TelehealthProvidersSchema;
