import React, { useContext } from 'react';
import { useRoute } from '@react-navigation/native';
import { contraceptionData } from '@/data/contraception/contraceptionData';
import ExpandableSectionsLayout from '@/components/layouts/ExpandableSectionsLayout';
import ContraceptionLayout from '@/layouts/ContraceptionLayout';
import { LocalizationContext } from '@/components/ui/Translations';
import { getTranslation } from '@/utils/translations';

const ContraceptionMethodDetailPage = () => {
  const route = useRoute();
  const routeParams = route.params as { methodId: number; fromBookmark?: boolean; expandedItemId?: string; fromQuiz?: boolean; backTitle?: string };
  const methodId = routeParams.methodId;
  const { translations } = useContext(LocalizationContext);
  
  let method;
  for (const section of contraceptionData.sections) {
    if (section.details?.products) {
      method = section.details.products.find(p => p.id === methodId);
      if (method) break;
    }
  }

  if (!method) return null;


  if (method.details?.subSections) {

    return (
      <ExpandableSectionsLayout
        title={routeParams.fromQuiz ? getTranslation(translations, 'quiz') : routeParams.backTitle ? getTranslation(translations, routeParams.backTitle) : getTranslation(translations, 'information')}
        sectionTitle={getTranslation(translations, method.title)}
        mainImage={method.image}
        source={getTranslation(translations, 'source_format') + getTranslation(translations, method.details?.source || '')}
        description=""
        sections={method.details.subSections.map(section => ({
          ...section,
          title: getTranslation(translations, section.title),
          content: getTranslation(translations, section.content),
          titleKey: section.title,
          contentKey: section.content
        }))}
        backTitle="contraception"
        bookmarkData={{
          title: method.title,
          description: method.details?.description || '',
          route: 'ContraceptionMethodDetail',
          params: {
            methodId,
            backTitle: 'contraception',
            mainImage: method.image
          },
          fromBookmark: routeParams.fromBookmark || false,
          expandedItemId: routeParams.expandedItemId
        }}
      />
    );
  }

  return (
    <ContraceptionLayout
      title={routeParams.backTitle ? getTranslation(translations, routeParams.backTitle) : getTranslation(translations, 'information')}
      sectionTitle={getTranslation(translations, method.title)}
      mainImage={method.image}
      description={method.details?.description ? getTranslation(translations, method.details.description) : ''}
      bookmarkData={{
        title: method.title,
        description: method.details?.description || '',
        route: 'ContraceptionMethodDetail',
        params: {
          methodId,
          backTitle: 'contraception',
          mainImage: method.image
        }
      }}
    />
  );
};

export default ContraceptionMethodDetailPage; 