import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import ExpandableItem from './ExpandableItem';

interface ExpandableSection {
  id: number;
  title: string;
  content: string | string[];
}

interface ExpandableItemListProps {
  sections: ExpandableSection[];
  formatContent?: (text: string | string[]) => React.ReactNode;
  onItemLayout?: (event: any) => void;
}

const ExpandableItemList = ({ sections, formatContent, onItemLayout }: ExpandableItemListProps) => {
  const [expandedItemId, setExpandedItemId] = useState<number | null>(null);

  const handleItemPress = (itemId: number) => {
    setExpandedItemId(expandedItemId === itemId ? null : itemId);
  };

  const defaultFormatContent = (text: string | string[]) => {
    if (Array.isArray(text)) {
      return text.join('\n\n');
    }
    return text;
  };

  return (
    <View style={styles.container}>
      {sections.map((section) => (
        <ExpandableItem
          key={section.id}
          title={section.title}
          content={section.content}
          isExpanded={expandedItemId === section.id}
          onPress={() => handleItemPress(section.id)}
          formatContent={formatContent || defaultFormatContent}
          onLayout={expandedItemId === section.id ? onItemLayout : undefined}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: -16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.15)',
    backgroundColor: '#fff',
  }
});

export default ExpandableItemList; 