type SupportSubserviceSchema = {
  modelName: string;
  id: string;
  key: string;
  label: string;
  category: string[];
  optionType: string;
  active: boolean;
  hideOnCard: boolean;
  hideOnForm: boolean;
  listingOrder: number;
};

type SupportServiceSchema = {
  id: string;
  key: string;
  label: string;
  category: string;
  icon: string;
  subservices: SupportSubserviceSchema[];
  hideOnCard: boolean;
  isOrgType: boolean;
  listingOrder: number;
};

type SupportStatusSchema = {
  closure: string;
  display: string;
  preview: string;
};

type SupportOrgSchema = {
  id: string;
  aka: string;
  name: string;
  regions: string[];
  website: string;
  url: string;
  reach: string;
  eligibility: string;
  helplinePhone: string;
  lastModified: string;
  intakeForm: string;
  status: SupportStatusSchema;
  services: SupportServiceSchema[];
};

export type SupportResponse = {
  supportOrgs: SupportOrgSchema[];
  next: string;
};

// FORMATED SCHEMAS //
// FORMATED SCHEMAS //

export type SupportFormated = {
  id: string;
  regions: string[];
  name: string;
  services: string[];
  urlSlug: string;
};

export type SupportsFormatedState = {
  state: string;
  stateName: string;
  next: string | null;
  supports: SupportFormated[];
};

export type SupportsFormatedList = SupportsFormatedState[];
