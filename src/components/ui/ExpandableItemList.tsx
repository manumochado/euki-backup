import React, { useRef, useState } from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import ExpandableItem from './ExpandableItem';

interface ExpandableSection {
  id: number;
  title: string;
  content: string | string[];
}

interface ExpandableItemListProps {
  sections: ExpandableSection[];
  formatContent?: (text: string | string[]) => React.ReactNode;
}

const ExpandableItemList = ({ sections, formatContent }: ExpandableItemListProps) => {
  const [expandedItemId, setExpandedItemId] = useState<number | null>(null);
  const scrollRef = useRef<ScrollView>(null);

  const handleItemPress = (itemId: number) => {
    setExpandedItemId(expandedItemId === itemId ? null : itemId);
  };

  const handleItemLayout = (y: number) => {
    scrollRef.current?.scrollTo({ y, animated: true });
  };

  const defaultFormatContent = (text: string | string[]) => {
    if (Array.isArray(text)) {
      return text.join('\n\n');
    }
    return text;
  };

  return (
    <ScrollView ref={scrollRef} contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        {sections.map((section) => (
          <ExpandableItem
            key={section.id}
            title={section.title}
            content={section.content}
            isExpanded={expandedItemId === section.id}
            onPress={() => handleItemPress(section.id)}
            formatContent={formatContent || defaultFormatContent}
            onLayout={(event: any) => {
              const { y } = event.nativeEvent.layout;
              if (expandedItemId === section.id) {
                handleItemLayout(y);
              }
            }}
          />
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    paddingBottom: 32,
  },
  container: {
    marginHorizontal: -16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.15)',
    backgroundColor: '#fff',
  },
});

export default ExpandableItemList;