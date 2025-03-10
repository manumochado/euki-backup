import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Text } from './CustomText';
import { Icon } from '../icons/Icon';
import { IconPaths } from '@/constants/iconPaths';

interface ExpandableItemProps {
  title: string;
  content: string;
  isExpanded: boolean;
  onPress: () => void;
  formatContent: (text: string) => React.ReactNode;
}

const ExpandableItem = ({ 
  title, 
  content, 
  isExpanded, 
  onPress,
  formatContent 
}: ExpandableItemProps) => {
  return (
    <View>
      <Pressable
        style={styles.item}
        onPress={onPress}
      >
        <View style={styles.itemContent}>
          <Text style={styles.itemTitle} numberOfLines={2}>
            {title}
          </Text>
        </View>
        <Icon 
          path={IconPaths.down}
          size={20} 
          color="#4A3880"
          style={[
            styles.icon,
            isExpanded && styles.iconExpanded
          ]}
        />
      </Pressable>
      {isExpanded && content && (
        <View style={styles.expandedContent}>
          {formatContent(content)}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    minHeight: 72,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.15)',
    backgroundColor: '#fff',
  },
  itemContent: {
    flex: 1,
    justifyContent: 'center',
  },
  itemTitle: {
    fontSize: 16,
    color: '#4A3880',
    marginRight: 16,
    lineHeight: 20,
  },
  icon: {
    transform: [{ rotate: '0deg' }],
  },
  iconExpanded: {
    transform: [{ rotate: '180deg' }],
  },
  expandedContent: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.15)',
  },
});

export default ExpandableItem; 