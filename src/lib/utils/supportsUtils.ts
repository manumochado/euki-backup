import { SupportItemSchema } from '@/components/complex/BoxSupportItem';

import {
  SupportResponse,
  SupportsFormatedList,
  SupportsGroupByState,
} from '@/schemas/supportSchemas';
import { StorageNotesSchema } from '../hooks/useNotesLocalStorage';

import { getStoredData } from '@/lib/utils/localStorageUtils';
import { USA_STATES } from '../constants/usaStates';
import { getRegionName } from './stringUtils';

// export const formatSupports = async (
//   response: SupportResponse,
//   state: string,
// ): Promise<SupportsFormatedList> => {
//   const { supportOrgs, next } = response;
//   const storageNotes = (await getStoredData(
//     'euky-notes-storage',
//   )) as StorageNotesSchema;

//   const supports: SupportItemSchema[] = supportOrgs.map(supportOrg => {
//     const [urlSlug] = supportOrg.url.split('/').slice(-1);
//     const [services] = supportOrg.services;
//     const note = storageNotes[supportOrg.id] as string;
//     return {
//       id: supportOrg.id,
//       regions: supportOrg.regions,
//       name: supportOrg.name,
//       services: services,
//       urlSlug: urlSlug,
//       notes: note,
//       state: state,
//     };
//   });

//   return {
//     next,
//     supportOrgs: supports,
//   };
// };

export const formatSupports = async (
  response: SupportResponse,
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
    };
  });

  return {
    next,
    supportOrgs: supports,
  };
};

// export const groupSupportsByStates = (
//   supportOrg: SupportItemSchema[],
// ): SupportsGroupByState[] => {
//   return supportOrg.reduce<SupportsGroupByState[]>((accumulator, supOrg) => {
//     if (!supOrg) {
//       return accumulator;
//     }

//     const { state } = supOrg;
//     const existingStateGroup = accumulator.find(group => group.state === state);

//     if (existingStateGroup) {
//       existingStateGroup.data = [...existingStateGroup.data, supOrg];
//     } else {
//       accumulator.push({
//         state,
//         data: [supOrg],
//       });
//     }

//     return accumulator;
//   }, []);
// };

export const orderSupportsByStates = (
  supports: SupportsFormatedList,
): SupportsGroupByState[] => {
  const groupedSupports: { [key: string]: SupportItemSchema[] } = {};

  if (supports && Array.isArray(supports.supportOrgs)) {
    try {
      supports.supportOrgs.forEach(support => {
        if (Array.isArray(support.regions)) {
          support.regions.forEach(region => {
            if (!groupedSupports[region]) {
              groupedSupports[region] = [];
            }
            groupedSupports[region].push(support);
          });
        }
      });

      const groupedSupportsByStates = Object.entries(groupedSupports).map(
        ([state, data]) => {
          const stateKey = getRegionName(state) as keyof typeof USA_STATES;
          return {
            state: stateKey,
            data,
          };
        },
      );

      // Sort the grouped supports alphabetically by state name
      groupedSupportsByStates.sort((a, b) => {
        const stateA = USA_STATES[a.state] || a.state;
        const stateB = USA_STATES[b.state] || b.state;
        return String(stateA).localeCompare(String(stateB));
      });

      // Move 'National' to the beginning if it exists
      const nationalIndex = groupedSupportsByStates.findIndex(
        group => group.state === 'NA',
      );
      if (nationalIndex !== -1) {
        const [nationalGroup] = groupedSupportsByStates.splice(
          nationalIndex,
          1,
        );
        groupedSupportsByStates.unshift(nationalGroup);
      }

      return groupedSupportsByStates;
    } catch (error) {
      console.error('Error ordering supports by states:', error);
      return [];
    }
  }

  console.error('Invalid supports data structure');
  return [];
};
