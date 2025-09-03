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
import { HeaderWithBookmark } from '@/components/ui/HeaderWithBookmark';
import { getImageRequire } from '@/utils/imageMapper';
import { HtmlRender } from '@/components/ui/HtmlReader';
import { get } from 'react-native/Libraries/TurboModule/TurboModuleRegistry';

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
    bookmarkData?: {
      title: string;
      description: string;
      route: keyof AppRootShema;
      params?: Record<string, any>;
      fromBookmark?: boolean;
      expandedItemId?: string;
    };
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
  const routeParams = route.params as any;
  const data = route.params as SectionData;

  const formatTextWithBullets = (text: string | string[]): React.ReactNode => {
    if (Array.isArray(text)) {
      return text.map((item, idx) => formatTextWithBullets(item));
    }
    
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
      title: item.title,
      content: item.content ? item.content : ''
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

  const getImagePath = (image: any): string => {
    if (typeof image === 'number') {
      // Mapeo inverso de números a rutas
      const numberToPath: Record<number, string> = {
        18: '@/assets/images/abortion_sec_1.png',
        20: '@/assets/images/medication_abortion.png',
        21: '@/assets/images/medication_abortion.png',
        27: '@/assets/images/contraceptionIcon.png',
        // Agregar más mapeos según sea necesario
      };
      return numberToPath[image] || `Número desconocido: ${image}`;
    }
    if (typeof image === 'string') {
      return image;
    }
    return `Tipo desconocido: ${typeof image}`;
  };

  console.log('routeParams---->', routeParams);

  return (
    <View style={styles.container}>
      <StatusBar 
        backgroundColor={Platform.OS === 'android' ? 'black' : 'white'}
        barStyle={Platform.OS === 'android' ? 'light-content' : 'dark-content'}
      />
      <HeaderWithBookmark 
          title={
            routeParams?.backTitle  == 'back_button'  || routeParams?.backTitle == 'symptom_management'
              ? getTranslation(translations, 'back_button')
              : routeParams?.headerTitle == getTranslation(translations, 'info_section_stis') 
                ? getTranslation(translations, 'i_had_unprotected_sex') 
                : routeParams?.headerTitle == 'stis' 
                  ? getTranslation(translations, 'nav_info')
                  : getTranslation(translations, routeParams?.headerTitle)
          }
        bookmarkData={{
          title: routeParams?.backTitle && (routeParams?.backTitle != 'i_had_unprotected_sex' &&  routeParams?.headerTitle != 'learn_ec' && routeParams?.headerTitle != 'stis') 
            ? routeParams?.backTitle
               
            : routeParams?.headerTitle == 'stis'
              ? routeParams?.headerTitle
              : routeParams?.headerTitle == 'learn_ec'
                ? routeParams?.headerTitle
                : 'nav_info',
          description: data.description || '',
          route: 'SectionDetail',
          params: {
            headerTitle: routeParams?.headerTitle
              ? routeParams?.backTitle == 'symptom_management' 
                 ? 'symptom_management'
                 : routeParams?.backTitle == 'menstruation_related_disorders'
                   ? 'menstruation_related_disorders'
                   : routeParams?.backTitle == 'menstruation_faqs'
                      ? 'menstruation_faqs'
                      : routeParams?.headerTitle == 'info_section_stis' 
                         ? 'i_had_unprotected_sex' 
                         : routeParams?.backTitle == 'learn_ec'
                           ? data.backTitle
                           : routeParams?.headerTitle
              : data.backTitle,
            backTitle: 'back_button',
            mainImage: getImagePath(data.mainImage),
            description: data.description,
            items: data.items,
          },
        }}
      />

      <ScrollView 
        contentContainerStyle={styles.scrollContentContainer}
        showsVerticalScrollIndicator={false}
        bounces={true}
        alwaysBounceVertical={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.content}>
          <Text style={styles.title}>
            {getTranslation(translations, (
              routeParams?.headerTitle
                ? routeParams?.backTitle == 'symptom_management' 
                  ? 'symptom_management'
                  : routeParams?.backTitle == 'menstruation_related_disorders'
                     ? 'menstruation_related_disorders'
                     : routeParams?.backTitle == 'menstruation_faqs'
                       ? 'menstruation_faqs'
                       : routeParams?.headerTitle == 'info_section_stis' 
                         ? 'i_had_unprotected_sex' 
                         : routeParams?.backTitle == 'stis'
                           ? 'stis'
                           : routeParams?.backTitle == 'learn_ec'
                            ? data.backTitle
                           : routeParams?.headerTitle
                : data.backTitle
            ))
            }
          </Text>

          {data.mainImage && (
            <View style={styles.imageContainer}>
              <Image 
                source={getImageRequire(getImagePath(data.mainImage))}
                style={getImagePath(data.mainImage)?.includes('abortion_sec_1') 
                  ? styles.mainImageTwo 
                  : styles.mainImage
                } 
              />
            </View>
          )}
          
          {data.description && (
            <View style={styles.description}>
              <HtmlRender
                htmlText={getTranslation(translations, data.description)}
              />
            </View>
          )}

          {navigableItems.length > 0 ? (
            <NavigableItemList sections={navigableItems} />
          ) : (
            sections.length > 0 && (
              <ExpandableItemList 
                sections={sections} 
                formatContent={formatTextWithBullets}
                bookmarkData={{
                  title: data.backTitle,
                  description: data.description || '',
                  route: 'SectionDetail',
                  params: {
                    headerTitle: data.headerTitle,
                    backTitle: data.backTitle,
                    mainImage: getImagePath(data.mainImage),
                    description: data.description,
                    items: data.items
                  },
                  fromBookmark: routeParams?.fromBookmark,
                  expandedItemId: routeParams?.expandedItemId,
                }}
              />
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
    backgroundColor: '#F3F6F6',
  },
  scrollContentContainer: {
    paddingBottom: 120,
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
    color: '#000',
    flex: 1,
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
    fontSize: 20,
    fontFamily: 'SFProText-Regular',
    fontWeight: '400',
    lineHeight: 30,
    color: '#000',
  },
  mainImage: {
    width: 166,
    height: 200,
    resizeMode: 'contain',
  },
  mainImageTwo: {
    width: 240,
    height: 200,
    resizeMode: 'contain',
  },
  description: {
    marginBottom: 24,
  },
  descriptionText: {
    fontFamily: 'SFProText-Regular',
    fontWeight: '400',
    fontSize: 16,
    lineHeight: 24,
    color: '#333333',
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
    fontFamily: 'SFProText-Regular',
    fontWeight: '400',
    fontSize: 16,
    lineHeight: 24,
    color: '#000000',
  },
  bookmarkButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
});

export default SectionDetailPage; 