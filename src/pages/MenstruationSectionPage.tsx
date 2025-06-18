import React, { useContext } from 'react';
import { LocalizationContext } from '@/components/ui/Translations';
import { menstruationData } from '@/data/menstruation/menstruationData';
import ExpandableSectionsLayout from '@/components/layouts/ExpandableSectionsLayout';
import ResourcesLayout from '@/components/layouts/ResourcesLayout';
import MenstruationLayout from '@/layouts/MenstruationLayout';
import { getTranslation } from '@/utils/translations';
import { View, Text, Image, StyleSheet } from 'react-native';
import ExpandableSection from '@/components/ui/ExpandableSection';

type SectionType = 
  | 'menstrual_cycle'
  | 'menarquia'
  | 'menopausia'
  | 'symptom_management'
  | 'menstruation_related_disorders'
  | 'menstruation_faqs'
  | 'resources';

interface Props {
  type: SectionType;
}

interface Section {
  id: number;
  title: string;
  content: string;
  image?: {
    source: any;
    caption: string;
  };
}

interface ResourceSection {
  id: number;
  title: string;
  links: Array<{
    text: string;
    url: string;
  }>;
}

const MenstruationSectionPage = ({ type }: Props) => {
  const { translations } = useContext(LocalizationContext);
  
  const getSectionData = (sectionType: SectionType) => {
    switch(sectionType) {
      case 'menarquia': {
        const details = menstruationData.sections[1].details;
        if (!details || !details.subSections) return null;
        
        const subSection = details.subSections[0];
        if (!subSection || !subSection.details || !subSection.details.subSections) return null;
        
        return {
          title: getTranslation(translations, 'menstruation'),
          sectionTitle: getTranslation(translations, 'menarche'),
          mainImage: require('@/assets/images/menarquia.png'),
          description: getTranslation(translations, 'menarche_content'),
          sections: subSection.details.subSections,
          customBookmarkParams: {
            route: 'Menarquia',
            backTitle: 'first_period_to_last_period',
            headerTitle: 'menarche',
            description: 'menarche_content',
            title: 'menarche',
            mainImage: require('@/assets/images/menarquia.png'),
            translationKey: 'menarche',
            descriptionKey: 'menarche_content'
          }
        };
      }
      case 'menopausia': {
        const details = menstruationData.sections[1].details;
        if (!details || !details.subSections) return null;
        
        const subSection = details.subSections[1];
        if (!subSection || !subSection.details || !subSection.details.subSections) return null;
        
        return {
          title: getTranslation(translations, 'menstruation'),
          sectionTitle: getTranslation(translations, 'menopause'),
          mainImage: require('@/assets/images/menopausia.png'),
          description: getTranslation(translations, 'menopause_content'),
          sections: subSection.details.subSections,
          customBookmarkParams: {
            route: 'Menopausia',
            backTitle: 'first_period_to_last_period',
            headerTitle: 'menopause',
            description: 'menopause_content',
            title: 'menopause',
            mainImage: require('@/assets/images/menopausia.png'),
            translationKey: 'menopause',
            descriptionKey: 'menopause_content'
          }
        };
      }
      case 'symptom_management':
        const symptomData = menstruationData.sections[4].details!;
        return {
          title: getTranslation(translations, 'menstruation'),
          sectionTitle: getTranslation(translations, menstruationData.sections[4].title),
          mainImage: symptomData.image,
          description: getTranslation(translations, 'symptom_management_content'),
          sections: symptomData.subSections || []
        };
      case 'menstruation_related_disorders':
        const disordersData = menstruationData.sections[5].details!;
        return {
          title: getTranslation(translations, 'menstruation'),
          sectionTitle: getTranslation(translations, menstruationData.sections[5].title),
          mainImage: disordersData.image,
          description: getTranslation(translations, 'menstruation_related_disorders_content'),
          sections: disordersData.subSections || []
        };
      case 'menstruation_faqs':
        const faqsData = menstruationData.sections[6].details!;
        return {
          title: getTranslation(translations, 'menstruation'),
          sectionTitle: getTranslation(translations, menstruationData.sections[6].title),
          mainImage: faqsData.image,
          description: '',
          sections: faqsData.subSections || []
        };
      default:
        return null;
    }
  };
  
  if (type === 'menstrual_cycle') {
    const cycleData = menstruationData.sections[0].details!;
    const sections = cycleData.subSections?.map(section => ({
      id: section.id,
      title: getTranslation(translations, section.title),
      content: getTranslation(translations, section.content),
      image: section.image ? {
        source: section.image.source,
        caption: getTranslation(translations, section.image.caption)
      } : undefined,
      isExpandable: true
    })) || [];

    return (
      <ExpandableSectionsLayout
        title={getTranslation(translations, 'menstruation_period')}
        sectionTitle={getTranslation(translations, menstruationData.sections[0].title)}
        mainImage={cycleData.image}
        description={getTranslation(translations, cycleData.description || '')}
        sections={sections}
        backTitle="menstruation"
        source=""
        bookmarkData={{
          title: menstruationData.sections[0].title,
          description: cycleData.description || '',
          route: 'MenstrualCycle',
          params: {
            headerTitle: menstruationData.sections[0].title,
            backTitle: 'menstruation',
            mainImage: cycleData.image,
            description: cycleData.description || ''
          }
        }}
      />
    );
  }

  if (type === 'resources') {
    const resourcesData = menstruationData.sections[7].details!;
    const sections = (resourcesData.resources || []).map(resource => ({
      id: resource.id,
      title: getTranslation(translations, resource.title),
      links: resource.links
    }));

    return (
      <ResourcesLayout
        title={getTranslation(translations, 'menstruation')}
        sectionTitle={getTranslation(translations, menstruationData.sections[7].title)}
        mainImage={resourcesData.image}
        description={getTranslation(translations, 'menstruation_resources_content')}
      />
    );
  }

  const data = getSectionData(type);
  if (!data) return null;

  const sections = data.sections.map(section => ({
    id: section.id,
    title: getTranslation(translations, section.title),
    content: getTranslation(translations, section.content),
    image: section.image && {
      source: section.image.source,
      caption: getTranslation(translations, section.image.caption)
    }
  }));

  // Generar bookmarkData si existe customBookmarkParams
  let bookmarkData = undefined;
  if (data.customBookmarkParams) {
    bookmarkData = {
      title: data.customBookmarkParams.title || data.sectionTitle,
      description: data.customBookmarkParams.description || data.description || '',
      route: data.customBookmarkParams.route as keyof import('@/schemas/appRouterShemas').AppRootShema,
      params: { ...data.customBookmarkParams }
    };
  }

  return (
    <MenstruationLayout
      title={data.title}
      sectionTitle={data.sectionTitle}
      mainImage={data.mainImage}
      description={data.description}
      bookmarkData={bookmarkData}
    >
      {sections.map(section => (
        <View key={section.id}>
          <ExpandableSection
            title={section.title}
            content={section.content}
            image={section.image}
            isExpanded={false}
            onExpand={() => {}}
          />
        </View>
      ))}
    </MenstruationLayout>
  );
};

const styles = StyleSheet.create({
  section: {
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    color: '#000',
  },
  sectionContent: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
    marginBottom: 16,
  },
  sectionImage: {
    width: '100%',
    height: 200,
    resizeMode: 'contain',
    marginBottom: 8,
  },
  imageCaption: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default MenstruationSectionPage; 