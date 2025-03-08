import React, { useContext } from 'react';
import { useRoute } from '@react-navigation/native';
import { contraceptionData } from '@/data/contraception/contraceptionData';
import ExpandableSectionsLayout from '@/components/layouts/ExpandableSectionsLayout';
import { LocalizationContext } from '@/components/ui/Translations';
import { getTranslation } from '@/utils/translations';

const ContraceptionMethodDetailPage = () => {
  const route = useRoute();
  const methodId = (route.params as { methodId: number }).methodId;
  const { translations } = useContext(LocalizationContext);
  
  const methodsData = contraceptionData.sections[1];
  const method = methodsData.details?.products?.find(p => p.id === methodId);

  if (!method || !method.details || !method.details.subSections) return null;

  return (
    <ExpandableSectionsLayout
      title="Información"
      sectionTitle={getTranslation(translations, method.title)}
      mainImage={method.image}
      description=""
      sections={method.details.subSections.map(section => ({
        ...section,
        title: getTranslation(translations, section.title),
        content: getTranslation(translations, section.content)
      }))}
      backTitle="contraception"
    />
  );
};

export default ContraceptionMethodDetailPage; 