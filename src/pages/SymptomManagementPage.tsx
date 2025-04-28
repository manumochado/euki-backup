import React, { useContext } from 'react';
import { menstruationData } from '@/data/menstruation/menstruationData';
import { LocalizationContext } from '@/components/ui/Translations';
import { getTranslation } from '@/utils/translations';
import ExpandableSectionsLayout from '@/components/layouts/ExpandableSectionsLayout';

const SymptomManagementPage = () => {
  const sectionData = menstruationData.sections[4].details;
  const { translations } = useContext(LocalizationContext);

  if (!sectionData || !sectionData.title || !sectionData.sectionTitle) return null;

  return (
    <ExpandableSectionsLayout
      title={getTranslation(translations, sectionData.title)}
      sectionTitle={getTranslation(translations, sectionData.sectionTitle)}
      mainImage={sectionData.image}
      description=""
      sections={sectionData.subSections.map(section => ({
        ...section,
        title: getTranslation(translations, section.title),
        content: getTranslation(translations, section.content)
      }))}
      backTitle="menstruation"
    />
  );
};

export default SymptomManagementPage; 