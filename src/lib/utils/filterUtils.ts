import { ClinicsGroupByState } from '@/schemas/providerSchemas';
import { SupportsGroupByState } from '@/schemas/supportSchemas';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FiltersSchema } from '../hooks/useLocalStorage';

export const filterProvidersClinics = async (
  filterState: FiltersSchema,
  allClinics: ClinicsGroupByState[],
  weeksPregnant?: string,
): Promise<ClinicsGroupByState[]> => {
  const {
    providerState,
    notesValue,
    abortionTypeOptions,
    modelOfCareOptions,
    providerDistance,
  } = filterState;

  // Save providerDistance on local storage
  if (providerDistance) {
    AsyncStorage.getItem('euky-storage')
      .then(data => {
        const storage = JSON.parse(data || '{}');
        const newUserResponse = {
          ...storage.userResponse,
          howFarCanTravel: providerDistance,
        };
        storage.userResponse = newUserResponse;

        AsyncStorage.setItem('euky-storage', JSON.stringify(storage));
      })
      .catch(error => {
        console.log(error);
      });
  }

  let filterByState = allClinics.filter(clinicGroup => {
    if (providerState) {
      return clinicGroup.state === providerState.value;
    }
    return true;
  });

  const filteredClinics = filterByState.map(clinicGroup => {
    const filteredClinic = clinicGroup.data.filter(clinic => {
      if (
        (!abortionTypeOptions || abortionTypeOptions.length === 0) &&
        (!modelOfCareOptions || modelOfCareOptions.length === 0) &&
        (!notesValue || notesValue.length === 0) &&
        !weeksPregnant
      ) {
        return true;
      }

      // weeksPregnant
      let isWeeksPregnant = false;
      if (weeksPregnant) {
        const weeksPregnantNumber = Number(weeksPregnant);
        const overallLmpNumber = Number(clinic.services.overallLmp);
        if (weeksPregnantNumber > 12) {
          isWeeksPregnant = overallLmpNumber > 12;
        } else {
          isWeeksPregnant = weeksPregnantNumber <= overallLmpNumber;
        }
      }
      // End weeksPregnant

      // Has Notes
      let isHasNotes = false;
      if (notesValue && notesValue.length > 0) {
        if (notesValue.includes('notes')) {
          isHasNotes = !!clinic.notes;
        }
      }
      // End Has Notes

      // Medication abortion
      let isMedicationAbortion = false;
      if (abortionTypeOptions && abortionTypeOptions.length > 0) {
        if (abortionTypeOptions.includes('medication-abortion')) {
          isMedicationAbortion = clinic.services.additionalinfo === undefined;
        }
      }
      // End Medication abortion

      // In clinic abortion
      let isInClinicAbortion = false;
      if (abortionTypeOptions && abortionTypeOptions?.length > 0) {
        if (abortionTypeOptions.includes('procedural-abortion')) {
          isInClinicAbortion = clinic.services?.surgical;
        }
      }
      // End In clinic abortion

      // In clinic visit
      let isInClinicVisit = false;
      if (modelOfCareOptions && modelOfCareOptions?.length > 0) {
        if (modelOfCareOptions.includes('in-clinic')) {
          isInClinicVisit =
            clinic.providerType === 'provider' ||
            clinic.services?.surgical === true;
        }
      }
      // End In clinic visit

      // Virtual visit
      let isVirtualVisit = false;
      if (modelOfCareOptions && modelOfCareOptions?.length > 0) {
        if (modelOfCareOptions.includes('virtual-visit')) {
          isVirtualVisit =
            clinic.providerType === 'teleProvider' ||
            clinic.services?.medicalByMail === true;
        }
      }
      // End Virtual visit

      // No visit required
      let isNoVisitRequired = false;
      if (modelOfCareOptions && modelOfCareOptions?.length > 0) {
        if (modelOfCareOptions.includes('no-visit-required')) {
          isNoVisitRequired =
            clinic.providerType === 'teleProvider' ||
            clinic.services?.medicalByMail === true;
        }
      }
      // End No visit required

      return (
        isHasNotes ||
        isMedicationAbortion ||
        isInClinicAbortion ||
        isInClinicVisit ||
        isVirtualVisit ||
        isNoVisitRequired ||
        isWeeksPregnant
      );
    });

    return {
      ...clinicGroup,
      data: filteredClinic,
    };
  });

  return filteredClinics;
};

export const filterSupports = (
  filterState: FiltersSchema,
  allSupports: SupportsGroupByState[],
): SupportsGroupByState[] => {
  const { supportState, notesValue, supportOptions } = filterState;

  const filterByState = allSupports.filter(supportGroup => {
    if (supportState) {
      return supportGroup.state === supportState.value;
    }
    return true;
  });

  const filteredSupports = filterByState.map(supportGroup => {
    const filteredSupport = supportGroup.data.filter(support => {
      if (
        (!supportOptions || supportOptions.length === 0) &&
        (!notesValue || notesValue.length === 0)
      ) {
        return true;
      }

      // Has Notes
      let isHasNotes = false;
      if (notesValue && notesValue.length > 0) {
        if (notesValue.includes('notes')) {
          isHasNotes = !!support.notes;
        }
      }
      // End Has Notes

      // Financial support
      let isFinancialSupport = false;
      if (supportOptions && supportOptions?.length > 0) {
        if (supportOptions.includes('financial-support')) {
          isFinancialSupport = support.services.some(
            service =>
              service.key === 'gasMoney' || service.key === 'wageReplacement',
          );
        }
      }
      // End Financial support

      // Legal support
      let isLegalSupport = false;
      if (supportOptions && supportOptions?.length > 0) {
        if (supportOptions.includes('legal-support')) {
          isLegalSupport = support.services.some(
            service => service.key === 'teenJudicialBypass',
          );
        }
      }
      // End Legal support

      // Emotional support
      let isEmotionalSupport = false;
      if (supportOptions && supportOptions?.length > 0) {
        if (supportOptions.includes('emotional-support')) {
          isEmotionalSupport = support.services.some(
            service => service.key === 'emotionalSupport',
          );
        }
      }
      // End Emotional support

      // Logistic support
      let isLogisticSupport = false;
      if (supportOptions && supportOptions?.length > 0) {
        if (supportOptions.includes('logistic-support')) {
          isLogisticSupport = support.services.some(
            service =>
              service.key === 'childcare' ||
              service.key === 'foodAssistance' ||
              service.key === 'longDistanceTravel' ||
              service.key === 'lodging',
          );
        }
      }
      // End Logistic support

      return (
        isHasNotes ||
        isFinancialSupport ||
        isLegalSupport ||
        isEmotionalSupport ||
        isLogisticSupport
      );
    });

    return {
      ...supportGroup,
      data: filteredSupport,
    };
  });

  return filteredSupports;
};
