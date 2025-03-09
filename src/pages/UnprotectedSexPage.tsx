import React, { useContext } from 'react';
import { contraceptionData } from '@/data/contraception/contraceptionData';
import ExpandableSectionsLayout from '@/components/layouts/ExpandableSectionsLayout';
import { LocalizationContext } from '@/components/ui/Translations';
import { getTranslation } from '@/utils/translations';
import { useRoute } from '@react-navigation/native';

type RouteParams = {
  sectionId?: number;
  sectionKey?: string;
  backTitle?: string;
};

const ExpandableSectionPage = () => {
  const { translations } = useContext(LocalizationContext);
  const route = useRoute();
  const { sectionId = 2, backTitle = 'contraception' } = route.params as RouteParams;

  // Encuentra la sección en los datos
  const section = contraceptionData.sections.find(s => s.id === sectionId);

  if (!section || !section.details) return null;

  const sectionData = {
    title: getTranslation(translations, section.details.headerTitle || 'contraception'),
    sectionTitle: getTranslation(translations, section.title),
    description: section.details.description 
      ? getTranslation(translations, section.details.description) 
      : '',
    image: section.details.image || require('@/assets/images/contraceptionIcon.png'),
    sections: section.details.products?.map(product => ({
      id: product.id,
      title: getTranslation(translations, product.title),
      content: product.details?.description 
        ? getTranslation(translations, product.details.description) 
        : '',
      subSections: product.details?.subSections?.map(subsection => ({
        ...subsection,
        title: getTranslation(translations, subsection.title),
        content: getTranslation(translations, subsection.content)
      }))
    })) || []
  };

  return (
    <ExpandableSectionsLayout
      title={sectionData.title}
      sectionTitle={sectionData.sectionTitle}
      mainImage={sectionData.image}
      description={sectionData.description || undefined}
      sections={sectionData.sections}
      backTitle={backTitle}
    />
  );
};

export default ExpandableSectionPage; 