import React, { useContext } from 'react';
import { View, StyleSheet } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { LocalizationContext } from '@/components/ui/Translations';
import { getTranslation } from '@/utils/translations';
import ContentLayout from '@/components/layouts/ContentLayout';
import { AppRootShema } from '@/schemas/appRouterShemas';
import { Text } from '@/components/ui/CustomText';
import { ContraceptionKeys } from '@/data/contraception/contraceptionData';

interface SectionItem {
  id: number;
  title: ContraceptionKeys;
  isExpandable: boolean;
  content?: ContraceptionKeys;
  route?: keyof AppRootShema;
  routeParams?: {
    headerTitle: ContraceptionKeys;
    backTitle: ContraceptionKeys;
    mainImage: any;
    items: SectionItem[];
  };
}

interface SectionData {
  headerTitle: ContraceptionKeys;
  backTitle: ContraceptionKeys;
  mainImage: any;
  items: SectionItem[];
}

const SectionDetailPage = () => {
  const { translations } = useContext(LocalizationContext);
  const route = useRoute();
  const data = route.params as SectionData;

  const formatTextWithBullets = (text: string) => {
    if (!text) return null;
    
    return text.split('\n').map((line, index) => {
      if (line.trim().startsWith('-')) {
        return (
          <View key={index} style={styles.bulletItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>{line.trim().substring(1).trim()}</Text>
          </View>
        );
      }
      return (
        <Text key={index} style={styles.paragraphText}>
          {line}
        </Text>
      );
    });
  };

  const sections = data.items
    .filter(item => item.isExpandable)
    .map(item => ({
      id: item.id,
      title: getTranslation(translations, item.title),
      content: item.content ? getTranslation(translations, item.content) : ''
    }));

  const navigableItems = data.items
    .filter(item => !item.isExpandable)
    .map(item => ({
      id: item.id,
      title: getTranslation(translations, item.title),
      route: item.route || 'SectionDetail',
      params: item.routeParams ? {
        headerTitle: item.routeParams.headerTitle,
        backTitle: item.routeParams.backTitle,
        mainImage: item.routeParams.mainImage,
        items: item.routeParams.items
      } : undefined
    }));

  return (
    <ContentLayout
      headerTitle={getTranslation(translations, data.headerTitle)}
      title={getTranslation(translations, data.backTitle)}
      mainImage={data.mainImage}
      type={navigableItems.length > 0 ? 'mixed' : 'expandable'}
      sections={sections}
      items={navigableItems}
      formatContent={formatTextWithBullets}
    />
  );
};

const styles = StyleSheet.create({
  bulletItem: {
    flexDirection: 'row',
    paddingLeft: 8,
    marginBottom: 8,
    alignItems: 'flex-start',
  },
  bullet: {
    fontSize: 32,
    color: '#333333',
    marginRight: 8,
    lineHeight: 24,
    marginTop: 5,
  },
  bulletText: {
    flex: 1,
    fontSize: 15,
    color: '#333333',
    lineHeight: 24,
  },
  paragraphText: {
    fontSize: 15,
    color: '#333333',
    lineHeight: 24,
    marginBottom: 12,
  }
});

export default SectionDetailPage; 