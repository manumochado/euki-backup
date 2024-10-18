import { SupportItemSchema } from '@/components/complex/BoxSupportItem';
import { USA_STATES } from '@/lib/constants/usaStates';
import { KeyValueType } from './commonShemas';

type SupportServiceSchema = KeyValueType[];

type SupportStatusSchema = {
  closure: string;
  display: string;
  preview: string;
};

export type SupportOrgSchema = {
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
  next: string | null;
};

// FORMATED SCHEMAS //
// FORMATED SCHEMAS //

export type SupportsFormatedList = {
  supportOrgs: SupportItemSchema[];
  next: string | null;
};

export type SupportsGroupByState = {
  state: keyof typeof USA_STATES;
  data: SupportItemSchema[];
};
