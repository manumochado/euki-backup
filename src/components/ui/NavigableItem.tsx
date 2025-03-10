import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Text } from './CustomText';
import { Icon } from '../icons/Icon';
import { IconPaths } from '@/constants/iconPaths';

interface NavigableItemProps {
  title: string;
  onPress: () => void;
}

const NavigableItem = ({ title, onPress }: NavigableItemProps) => {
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
          path={IconPaths.next}
          size={20} 
          color="#4A3880"
        />
      </Pressable>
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
});

export default NavigableItem; 