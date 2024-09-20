import { SupportItemSchema } from '@/components/complex/BoxSupportItem';

import {
  SupportResponse,
  SupportsFormatedList,
  SupportsGroupByState,
} from '@/schemas/supportSchemas';
import { StorageNotesSchema } from '../hooks/useNotesLocalStorage';

import { getStoredData } from '@/lib/utils/localStorageUtils';

export const formatSupports = async (
  response: SupportResponse,
  state: string,
): Promise<SupportsFormatedList> => {
  const { supportOrgs, next } = response;
  const storageNotes = (await getStoredData(
    'euky-notes-storage',
  )) as StorageNotesSchema;

  const supports: SupportItemSchema[] = supportOrgs.map(supportOrg => {
    const [urlSlug] = supportOrg.url.split('/').slice(-1);
    const [services] = supportOrg.services;
    const note = storageNotes[supportOrg.id] as string;
    return {
      id: supportOrg.id,
      regions: supportOrg.regions,
      name: supportOrg.name,
      services: services,
      urlSlug: urlSlug,
      notes: note,
      state: state,
    };
  });

  return {
    next,
    supportOrgs: supports,
  };
};

export const groupSupportsByStates = (
  supportOrg: SupportItemSchema[],
): SupportsGroupByState[] => {
  return supportOrg.reduce<SupportsGroupByState[]>((accumulator, supOrg) => {
    if (!supOrg) {
      return accumulator;
    }

    const { state } = supOrg;
    const existingStateGroup = accumulator.find(group => group.state === state);

    if (existingStateGroup) {
      existingStateGroup.data = [...existingStateGroup.data, supOrg];
    } else {
      accumulator.push({
        state,
        data: [supOrg],
      });
    }

    return accumulator;
  }, []);
};
