import React, { useContext } from 'react';
import { useRoute } from '@react-navigation/native';
import { menstruationData } from '@/data/menstruation/menstruationData';
import ExpandableSectionsLayout from '@/components/layouts/ExpandableSectionsLayout';
import { LocalizationContext } from '@/components/ui/Translations';
import { getTranslation } from '@/utils/translations';

const MenstrualProductDetailPage = () => {
  const route = useRoute();
  const { productId } = route.params as { productId: number };
  const { translations } = useContext(LocalizationContext);
  
  const sectionData = menstruationData.sections[3].details;
  const product = sectionData?.products?.find(p => p.id === productId);

  if (!product || !product.details || !sectionData || !sectionData.title) return null;

  return (
    <ExpandableSectionsLayout
      title={getTranslation(translations, sectionData.title)}
      sectionTitle={getTranslation(translations, product.title)}
      mainImage={product.image}
      description=""
      sections={product.details.subSections.map(section => ({
        ...section,
        title: getTranslation(translations, section.title),
        content: getTranslation(translations, section.content)
      }))}
    />
  );
};

export default MenstrualProductDetailPage; 