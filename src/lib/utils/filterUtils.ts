import { ClinicsGroupByState } from '@/schemas/providerSchemas';

export const filterClinics = (
  filterState: any,
  allClinics: ClinicsGroupByState[],
): ClinicsGroupByState[] => {
  const { providerState, notesValue, abortionTypeOptions, modelOfCareOptions } =
    filterState;

  const filterByState = allClinics.filter(clinicGroup => {
    if (providerState) {
      return clinicGroup.state === providerState;
    }
    return true;
  });

  const filteredClinics = filterByState.map(clinicGroup => {
    const filteredClinic = clinicGroup.data.filter(clinic => {
      if (!abortionTypeOptions && !modelOfCareOptions && !notesValue) {
        return true;
      }

      // Has Notes
      let isHasNotes = false;
      if (notesValue) {
        if (notesValue === 'notes') {
          isHasNotes = !!clinic.notes;
        }
      }
      // End Has Notes

      // Medication abortion
      let isMedicationAbortion = false;
      if (abortionTypeOptions?.length > 0) {
        if (abortionTypeOptions.includes('medication-abortion')) {
          isMedicationAbortion = clinic.services.additionalinfo === undefined;
        }
      }
      // End Medication abortion

      // In clinic abortion
      let isInClinicAbortion = false;
      if (abortionTypeOptions?.length > 0) {
        if (abortionTypeOptions.includes('procedural-abortion')) {
          isInClinicAbortion =
            clinic.providerType === 'provider' && clinic.services?.surgical;
        }
      }
      // End In clinic abortion

      // In clinic visit
      let isInClinicVisit = false;
      if (modelOfCareOptions?.length > 0) {
        if (modelOfCareOptions.includes('in-clinic')) {
          isInClinicVisit =
            clinic.providerType === 'provider' ||
            clinic.services?.surgical === true;
        }
      }
      // End In clinic visit

      // Virtual visit
      let isVirtualVisit = false;
      if (modelOfCareOptions?.length > 0) {
        if (modelOfCareOptions.includes('virtual-visit')) {
          isVirtualVisit =
            clinic.providerType === 'teleProvider' ||
            clinic.services?.medicalByMail === true;
        }
      }
      // End Virtual visit

      // No visit required
      let isNoVisitRequired = false;
      if (modelOfCareOptions?.length > 0) {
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
        isNoVisitRequired
      );
    });

    return {
      ...clinicGroup,
      data: filteredClinic,
    };
  });

  return filteredClinics;
};
