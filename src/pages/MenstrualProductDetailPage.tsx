import React, { useContext } from 'react';
import { useRoute } from '@react-navigation/native';
import { menstruationData } from '@/data/menstruation/menstruationData';
import ExpandableSectionsLayout from '@/components/layouts/ExpandableSectionsLayout';
import { LocalizationContext } from '@/components/ui/Translations';
import { getTranslation } from '@/utils/translations';
import { AppRootShema } from '@/schemas/appRouterShemas';

const MenstrualProductDetailPage = () => {
  const route = useRoute();
  const routeParams = route.params as any;
  const { productId, fromSurvey, fromSearch } = route.params as { productId: number, fromSurvey: boolean, fromSearch?: boolean };
  const { translations } = useContext(LocalizationContext);
  
  const sectionData = menstruationData.sections[3].details;
  const product = sectionData?.products?.find(p => p.id === productId);

  if (!product || !product.details || !sectionData || !sectionData.title) return null;

  const bookmarkData = {
    title: product.title,
    description: product.details.description,
    route: 'MenstrualProductDetail' as keyof AppRootShema,
    params: {
      productId
    },
    fromBookmark: routeParams?.fromBookmark,
    expandedItemId: routeParams?.expandedItemId 
  };

  return (
    <ExpandableSectionsLayout
      title={getTranslation(translations, sectionData.title)}
      sectionTitle={getTranslation(translations, product.title)}
      mainImage={product.image}
      description=""
      source=""
      sections={product.details.subSections.map(section => ({
        ...section,
        title: getTranslation(translations, section.title),
        content: getTranslation(translations, section.content),
        titleKey: section.title,
        contentKey: section.content
      }))}
      bookmarkData={bookmarkData}
      fromSurvey={fromSurvey}
      fromSearch={fromSearch}
    />
  );
};

export default MenstrualProductDetailPage; 