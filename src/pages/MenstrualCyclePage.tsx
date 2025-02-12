import React, { useContext } from 'react';
import { View } from 'react-native';
import { LocalizationContext } from '@/components/ui/Translations';
import MenstruationLayout from '@/layouts/MenstruationLayout';
import ExpandableSection from '@/components/ui/ExpandableSection';
import { menstruationData } from '@/data/menstruation/menstruationData';

const MenstrualCyclePage = () => {
  const { translations } = useContext(LocalizationContext);
  const cycleData = menstruationData.sections[0].details!;

  return (
    <MenstruationLayout
      title={translations[menstruationData.sections[0].title]}
      mainImage={cycleData.image}
      description={translations[cycleData.description]}
    >
      <View>
        {cycleData.subSections.map((section) => (
          <ExpandableSection
            key={section.id}
            title={translations[section.title]}
            content={translations[section.content]}
            image={section.image && {
              source: section.image.source,
              caption: translations[section.image.caption]
            }}
          />
        ))}
      </View>
    </MenstruationLayout>
  );
};

export default MenstrualCyclePage; 