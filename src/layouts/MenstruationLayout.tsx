import React, { useContext } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Image,
  StatusBar,
  StyleProp,
  TextStyle,
} from 'react-native';
import { Text } from '@/components/ui/CustomText';
import { HeaderWithBookmark } from '@/components/ui/HeaderWithBookmark';
import { LocalizationContext } from '../components/ui/Translations';
import { AppRootShema } from '@/schemas/appRouterShemas';

interface BookmarkParams {
  headerTitle?: string;
  backTitle?: string;
  mainImage?: any;
  source?: string;
  description?: string;
  sections?: Array<{
    id: number;
    title: string;
    content?: any;
  }>;
  [key: string]: any; // Para parámetros adicionales específicos
}

interface BookmarkData {
  title: string;
  description: string;
  route: keyof AppRootShema;
  params: BookmarkParams;
}

interface MenstruationLayoutProps {
  title: string;
  sectionTitle: string;
  mainImage?: any;
  source?: string;
  description?: React.ReactNode;
  children?: React.ReactNode;
  descriptionStyle?: StyleProp<TextStyle>;
  scrollViewRef?: React.RefObject<ScrollView>;
  bookmarkData?: BookmarkData;
  customBookmarkParams?: BookmarkParams;
}

const MenstruationLayout = ({ 
  title,
  sectionTitle,
  mainImage,
  source,
  description,
  children,
  descriptionStyle,
  scrollViewRef,
  bookmarkData,
  customBookmarkParams
}: MenstruationLayoutProps) => {
  const { translations } = useContext(LocalizationContext);
  const currentLanguage = translations.getLanguage();

  const serializeImage = (img: any) => {
    if (!img) return undefined;
    try {
      if (typeof img === 'string') {
        return img;
      }
      return JSON.stringify(img);
    } catch (e) {
      console.error('Error serializando imagen:', e);
      return undefined;
    }
  };

  const deserializeImage = (img: any) => {
    if (!img) return undefined;
    try {
      if (typeof img === 'string') {
        return JSON.parse(img);
      }
      return img;
    } catch (e) {
      console.error('Error deserializando imagen:', e);
      return img;
    }
  };

  const getMainImage = () => {
    if (sectionTitle === 'Conceptos básicos del ciclo menstrual' || sectionTitle === 'Menstrual cycle 101') {
      return currentLanguage === 'es'
        ? require('@/assets/images/mainImage_ES.png')
        : require('@/assets/images/mainImage_EN.png');
    }
    return mainImage;
  };

  // Determinar la ruta y las keys de traducción basadas en el título de la sección
  let defaultRoute: keyof AppRootShema;
  let defaultTitleKey: string;
  let defaultDescriptionKey: string;

  if (sectionTitle === translations.menstrual_cycle_101) {
    defaultRoute = 'MenstrualCycle';
    defaultTitleKey = 'menstrual_cycle_101';
    defaultDescriptionKey = 'menstrual_cycle_101_content';
  } else if (sectionTitle === translations.first_period_to_last_period) {
    defaultRoute = 'MenstruationPeriods';
    defaultTitleKey = 'first_period_to_last_period';
    defaultDescriptionKey = 'first_period_to_last_period_content';
  } else if (sectionTitle === translations.menstrual_products) {
    defaultRoute = 'MenstrualProducts';
    defaultTitleKey = 'menstrual_products';
    defaultDescriptionKey = customBookmarkParams?.descriptionKey || description?.toString() || '';
  } else {
    defaultRoute = customBookmarkParams?.route as keyof AppRootShema || 'MenstrualCycle';
    defaultTitleKey = customBookmarkParams?.translationKey || sectionTitle;
    defaultDescriptionKey = customBookmarkParams?.descriptionKey || description?.toString() || '';
  }

  // Generamos el bookmarkData usando las keys de traducción
  const generatedBookmarkData = {
    title: defaultTitleKey,
    description: defaultDescriptionKey,
    route: defaultRoute,
    params: {
      headerTitle: defaultTitleKey,
      backTitle: customBookmarkParams?.backTitle || 'menstruation',
      mainImage: mainImage || getMainImage(),
      description: defaultDescriptionKey,
      translationKey: defaultTitleKey,
      descriptionKey: defaultDescriptionKey,
      ...customBookmarkParams // Mantenemos otros params personalizados si existen
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar 
        backgroundColor="#ffffff"
        barStyle="dark-content"
      />
      <HeaderWithBookmark
        title={title}
        bookmarkData={generatedBookmarkData}
      />

      <ScrollView 
        ref={scrollViewRef}
        style={styles.scrollContainer}
      >
        <View style={styles.contentContainer}>
          <Text style={styles.sectionTitle}>{sectionTitle}</Text>
          <Image 
            source={deserializeImage(mainImage) || getMainImage()}
            style={styles.mainImage}
          />

          {source && (
            <Text style={styles.source}>
              {currentLanguage === 'en' ? 'Source: ' : 'Fuente: '}{source}
            </Text>
          )}
          
          <Text style={[
            sectionTitle === 'Resources' || sectionTitle === 'Recursos' 
              ? styles.descriptionResourse 
              : styles.description,
            descriptionStyle
          ]}>
            {description}
          </Text>
          {children}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollContainer: {
    flex: 1,
  },
  contentContainer: {
    paddingVertical: 16,
  },
  mainImage: {
    width: '100%',
    height: 200,
    resizeMode: 'contain',
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  descriptionResourse: {
    marginTop: 200,
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'System',
    color: '#000',
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  source: {
    fontFamily: 'SF Pro Text',
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '400',
    color: '#000000',
    textAlign: 'left',
    marginBottom: 24,
    marginLeft: 16,
    marginRight: 16,
    marginTop: 10,
  },
});

export default MenstruationLayout; 