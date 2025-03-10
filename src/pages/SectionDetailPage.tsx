import React, { useContext } from 'react';
import { View, StyleSheet, Pressable, ScrollView, Image, StatusBar, Platform } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { LocalizationContext } from '@/components/ui/Translations';
import { getTranslation } from '@/utils/translations';
import { Text } from '@/components/ui/CustomText';
import { ContraceptionKeys } from '@/data/contraception/contraceptionData';
import { Icon } from '@/components/icons/Icon';
import { IconPaths } from '@/constants/iconPaths';
import Colors from '@/lib/constants/Colors';
import NavigableItemList from '@/components/ui/NavigableItemList';
import ExpandableItemList from '@/components/ui/ExpandableItemList';
import { AppRootShema } from '@/schemas/appRouterShemas';

const BACKGROUND_COLOR = '#ffffff';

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
  description?: string;
  items: SectionItem[];
}

const SectionDetailPage = () => {

  
  const { translations } = useContext(LocalizationContext);
  const navigation = useNavigation();
  const route = useRoute();
  const data = route.params as SectionData;

  console.log('SectionDetailPage');
  console.log(route.params);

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
      route: (item.route || 'SectionDetail') as keyof AppRootShema,
      params: item.routeParams
    }));

  const handleBackPress = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <StatusBar 
        backgroundColor={BACKGROUND_COLOR}
        barStyle="dark-content"
      />
      <View style={Platform.OS === 'ios' ? styles.headerIos : styles.headerAndroid}>
        <View style={styles.headerLeft}>
          <Pressable 
            onPress={handleBackPress}
            style={styles.backButton}
            hitSlop={8}
          >
            <Icon 
              path={IconPaths.back}
              size={28}
              color={Colors.light.primary}
            />
          </Pressable>
          <Text style={styles.headerTitle} numberOfLines={1} ellipsizeMode="tail">
            {getTranslation(translations, data.headerTitle)}
          </Text>
        </View>
        <Pressable 
          style={styles.bookmarkButton}
          hitSlop={8}
        >
          <Icon 
            path={IconPaths.bookmark}
            size={28}
            color={Colors.light.primary}
          />
        </Pressable>
      </View>

      <ScrollView>
        <View style={styles.content}>
          <Text style={styles.title}>
            {getTranslation(translations, data.backTitle)}
          </Text>

          {data.mainImage && (
            <Image 
              source={data.mainImage}
              style={styles.mainImage}
            />
          )}
          
          {data.description && (
            <View style={styles.description}>
              <Text style={styles.descriptionText}>{getTranslation(translations, data.description)}</Text>
            </View>
          )}

          {navigableItems.length > 0 ? (
            <NavigableItemList sections={navigableItems} />
          ) : (
            sections.length > 0 && (
              <ExpandableItemList sections={sections} formatContent={formatTextWithBullets} />
            )
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BACKGROUND_COLOR,
  },
  headerIos: {
    height: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: BACKGROUND_COLOR,
    borderBottomWidth: 1.5,
    borderBottomColor: 'rgba(0, 0, 0, 0.15)',
  },
  headerAndroid: {
    paddingTop: 35,
    height: 80,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: BACKGROUND_COLOR,
    borderBottomWidth: 1.5,
    borderBottomColor: 'rgba(0, 0, 0, 0.15)',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 8,
  },
  headerTitle: {
    fontSize: 17,
    fontFamily: 'System',
    color: '#000000',
    flex: 1,
    marginRight: 16,
    marginLeft: -10,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 16
  },
  title: {
    fontSize: 18,
    fontFamily: 'System',
    color: '#000000',
    marginBottom: 16,
  },
  mainImage: {
    width: '100%',
    height: 180,
    resizeMode: 'contain',
    marginBottom: 24,
  },
  description: {
    marginBottom: 24,
  },
  descriptionText: {
    fontSize: 15,
    color: '#333333',
    lineHeight: 24,
  },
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
  },
  bookmarkButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SectionDetailPage; 