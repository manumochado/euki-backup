import React, { useContext } from 'react';
import { LocalizationContext } from '@/components/ui/Translations';
import { menstruationData } from '@/data/menstruation/menstruationData';
import ExpandableSectionsLayout from '@/components/layouts/ExpandableSectionsLayout';
import ResourcesLayout from '@/components/layouts/ResourcesLayout';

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

const MenstruationSectionPage = ({ type }: Props) => {
  const { translations } = useContext(LocalizationContext);
  const currentLanguage = translations.getLanguage();
  
  // Definir el título de menstruación según el idioma
  const menstruationTitle = currentLanguage === 'es' ? 'Menstruación' : 'Menstruation';
  
  const getSectionData = () => {
    switch(type) {
      case 'menstrual_cycle':
        const cycleData = menstruationData.sections[0].details!;
        return {
          title: translations.menstruation_period,
          sectionTitle: translations[menstruationData.sections[0].title],
          mainImage: cycleData.image,
          description: translations[cycleData.description],
          sections: cycleData.subSections
        };
      case 'menarquia':
        const menarquiaData = menstruationData.sections[1].details?.subSections[0].details?.subSections || [];
        return {
          title: translations.menarche,
          sectionTitle: translations.menarche,
          mainImage: require('@/assets/images/menarquia.png'),
          description: translations.menarche_content,
          sections: menarquiaData
        };
      case 'menopausia':
        const menopausiaData = menstruationData.sections[1].details?.subSections[1].details?.subSections || [];
        return {
          title: translations.menopause,
          sectionTitle: translations.menopause,
          mainImage: require('@/assets/images/menopausia.png'),
          description: translations.menopause_content,
          sections: menopausiaData
        };
      case 'symptom_management':
        const symptomData = menstruationData.sections[4].details!;
        return {
          title: translations.menstruation,
          sectionTitle: translations[menstruationData.sections[4].title],
          mainImage: symptomData.image,
          description: translations.symptom_management_content,
          sections: symptomData.subSections
        };
      case 'menstruation_related_disorders':
        const disordersData = menstruationData.sections[5].details!;
        return {
          title: translations.menstruation,
          sectionTitle: translations[menstruationData.sections[5].title],
          mainImage: disordersData.image,
          description: translations.menstruation_related_disorders_content,
          sections: disordersData.subSections
        };
      case 'menstruation_faqs':
        const faqsData = menstruationData.sections[6].details!;
        return {
          title: translations.menstruation,
          sectionTitle: translations[menstruationData.sections[6].title],
          mainImage: faqsData.image,
          description: '',
          sections: faqsData.subSections
        };
      case 'resources':
        const resourcesData = menstruationData.sections[7].details!;
        return (
          <ResourcesLayout
            title={translations.menstruation}
            sectionTitle={translations[menstruationData.sections[7].title]}
            mainImage={resourcesData.image}
            description={translations.menstruation_resources_content}
            sections={resourcesData.resources.map(resource => ({
              id: resource.id,
              title: translations[resource.title],
              links: resource.links
            }))}
          />
        );
    }
  };

  if (type === 'resources') {
    const resourcesData = menstruationData.sections[7].details!;
    return (
      <ResourcesLayout
        title={translations.menstruation}
        sectionTitle={translations[menstruationData.sections[7].title]}
        mainImage={resourcesData.image}
        description={translations.menstruation_resources_content}
        sections={resourcesData.resources.map(resource => ({
          id: resource.id,
          title: translations[resource.title],
          links: resource.links
        }))}
      />
    );
  }

  const data = getSectionData();

  return (
    <ExpandableSectionsLayout
      {...data}
      sections={data.sections.map(section => ({
        id: section.id,
        title: translations[section.title],
        content: translations[section.content],
        image: section.image && {
          source: section.image.source,
          caption: translations[section.image.caption]
        }
      }))}
    />
  );
};

export default MenstruationSectionPage; 