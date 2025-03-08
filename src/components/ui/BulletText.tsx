import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '@/components/ui/CustomText';

interface BulletTextProps {
  items: string[];
  showBullets?: boolean;
}

const BulletText: React.FC<BulletTextProps> = ({ items, showBullets = false }) => {
  return (
    <View style={styles.container}>
      {items.map((item, index) => (
        <View key={index} style={styles.bulletItem}>
          {showBullets ? (
            <>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.text}>{item.trim()}</Text>
            </>
          ) : (
            <Text style={[styles.text, styles.textNoBullet]}>{item.trim()}</Text>
          )}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
  },
  bulletItem: {
    flexDirection: 'row',
    paddingVertical: 6,
    alignItems: 'flex-start',
  },
  bullet: {
    width: 24,
    fontSize: 32,
    color: '#333333',
    textAlign: 'center',
    lineHeight: 30,
  },
  text: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
    color: '#333333',
  },
  textNoBullet: {
    paddingHorizontal: 0,
  },
});

export default BulletText; 