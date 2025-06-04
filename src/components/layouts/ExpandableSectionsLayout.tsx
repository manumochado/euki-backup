import React, { useContext, useRef, useState } from 'react';
import { View, ScrollView } from 'react-native';
import { LocalizationContext } from '@/components/ui/Translations';
import MenstruationLayout from '@/layouts/MenstruationLayout';
import ExpandableSection from '@/components/ui/ExpandableSection';
import { AppRootShema } from '@/schemas/appRouterShemas';

interface BookmarkData {
  title: string;
  description: string;
  route: keyof AppRootShema;
  params: {
    headerTitle?: string;
    backTitle?: string;
    mainImage?: any;
    [key: string]: any;
  };
}

interface ExpandableSectionsLayoutProps {
  title: string;
  sectionTitle: string;
  mainImage: any;
  source: string;
  description: string;
  sections: Array<{
    id: number;
    title: string;
    content: string;
    image?: {
      source: any;
      caption: string;
    };
  }>;
  backTitle?: string;
  bookmarkData?: BookmarkData;
}

const ExpandableSectionsLayout = ({
  title,
  sectionTitle,
  mainImage,
  source,
  description,
  sections,
  backTitle,
  bookmarkData,
}: ExpandableSectionsLayoutProps) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const scrollViewRef = useRef<ScrollView>(null);
  const sectionRefs = useRef<View[]>([]);

  const handleExpand = (index: number) => {
    if (expandedIndex === index) {
      setExpandedIndex(null);
      return;
    }

    setExpandedIndex(index);
    
    setTimeout(() => {
      sectionRefs.current[index]?.measureLayout(
        scrollViewRef.current as any,
        (x, y) => {
          scrollViewRef.current?.scrollTo({
            y: y,
            animated: true
          });
        },
        () => console.log('measurement failed')
      );
    }, 50);
  };

  return (
    <MenstruationLayout
      title={title}
      sectionTitle={sectionTitle}
      mainImage={mainImage}
      description={description}
      scrollViewRef={scrollViewRef}
      source={source}
      bookmarkData={bookmarkData}
    >
      <View>
        {sections.map((section, index) => (
          <View
            key={section.id}
            ref={ref => (sectionRefs.current[index] = ref as View)}
          >
            <ExpandableSection
              title={section.title}
              content={section.content}
              image={section.image}
              isExpanded={expandedIndex === index}
              onExpand={() => handleExpand(index)}
            />
          </View>
        ))}
      </View>
    </MenstruationLayout>
  );
};

export default ExpandableSectionsLayout; 