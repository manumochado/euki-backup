import React, { useRef, useState, useEffect } from 'react';
import { ScrollView, View, StyleSheet, Dimensions } from 'react-native';
import ExpandableItem from './ExpandableItem';
import { AppRootShema } from '@/schemas/appRouterShemas';

interface ExpandableSection {
  id: number;
  title: string;
  content: string | string[];
}

interface ExpandableItemListProps {
  sections: ExpandableSection[];
  formatContent?: (text: string | string[]) => React.ReactNode;
  onItemLayout?: (event: any) => void;
  bookmarkData?: {
    title: string;
    description: string;
    route: keyof AppRootShema;
    params?: Record<string, any>;
    expandedItemId?: string;
  };
  name?: string;
}

const ExpandableItemList = ({ sections, formatContent, onItemLayout, bookmarkData, name }: ExpandableItemListProps) => {
  const [withoutChanges, setWithoutChanges] = useState(false);
  const [expandedItemId, setExpandedItemId] = useState<number | null>(null);
  const scrollRef = useRef<ScrollView>(null);
  const expandedRef = useRef<number | null>(null);

  const handleItemPress = (itemId: number) => {
    if (expandedItemId === itemId) {
      setExpandedItemId(null);
    } else {
      setExpandedItemId(itemId);
      expandedRef.current = itemId;
    }
    setWithoutChanges(true);
  };

  const handleItemLayout = (event: any) => {
    if (onItemLayout) {
      onItemLayout(event);
    } else {
      const { pageY } = event.nativeEvent.layout;
      const offsetY = Math.max(0, pageY - 120);
      
      requestAnimationFrame(() => {
        if (scrollRef.current) {
          scrollRef.current.scrollTo({
            y: offsetY,
            animated: true
          });
        }
      });
    }
  };

  const defaultFormatContent = (text: string | string[]) => {
    if (Array.isArray(text)) {
      return text.join('\n\n');
    }
    return text;
  };

  const screenWidth = Dimensions.get('window').width;

  return (
    <View style={[styles.outerContainer, { width: screenWidth }]}>
      <ScrollView 
        ref={scrollRef} 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          {sections.map((section, index) => (
            <ExpandableItem
              key={section.id}
              title={section.title}
              content={section.content}
              isExpanded={expandedItemId === section.id || (bookmarkData?.params?.expandedItemId === index.toString() && !withoutChanges)}
              onPress={() => handleItemPress(section.id)}
              formatContent={formatContent || defaultFormatContent}
              onLayout={(event: any) => {
                if (expandedItemId === section.id) {
                  handleItemLayout(event);
                }
              }}
              bookmarkData={bookmarkData}
              id={`${name}-${section.id}-${index}`}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    marginHorizontal: -16,
    alignSelf: 'center',
  },
  scrollContainer: {
    paddingBottom: 32,
  },
  container: {
    borderTopWidth: 0.4,
    borderTopColor: '#000000',
    backgroundColor: '#fff',
  },
});

export default ExpandableItemList;