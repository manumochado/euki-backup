import React, { useContext } from 'react';
import { LocalizationContext } from '@/components/ui/Translations';
import { menstruationData } from '@/data/menstruation/menstruationData';
import ExpandableSectionsLayout from '@/components/layouts/ExpandableSectionsLayout';

type SectionType = 'menstrual_cycle' | 'menarquia' | 'menopausia';

const MenstruationSectionPage = ({ type }: { type: SectionType }) => {
  const { translations } = useContext(LocalizationContext);
  
  const getSectionData = () => {
    switch(type) {
      case 'menstrual_cycle':
        const cycleData = menstruationData.sections[0].details!;
        return {
          title: translations.menstruation,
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
    }
  };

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