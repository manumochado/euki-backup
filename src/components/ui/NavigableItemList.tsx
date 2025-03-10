import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppRootShema } from '@/schemas/appRouterShemas';
import NavigableItem from './NavigableItem';

interface NavigableSection {
  id: number;
  title: string;
  route: keyof AppRootShema;
  params?: any;
}

interface NavigableItemListProps {
  sections: NavigableSection[];
}

const NavigableItemList = ({ sections }: NavigableItemListProps) => {
  const navigation = useNavigation<NativeStackNavigationProp<AppRootShema>>();

  const handleItemPress = (section: NavigableSection) => {
    if (section.route) {
      navigation.navigate(section.route as any, section.params);
    }
  };

  return (
    <View style={styles.container}>
      {sections.map((section) => (
        <NavigableItem
          key={section.id}
          title={section.title}
          onPress={() => handleItemPress(section)}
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

export default NavigableItemList; 