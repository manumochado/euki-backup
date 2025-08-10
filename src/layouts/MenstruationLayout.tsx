import React, { useContext } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Image,
  StatusBar,
  StyleProp,
  TextStyle,
  Platform,
} from 'react-native';
import { Text } from '@/components/ui/CustomText';
import { HeaderWithBookmark } from '@/components/ui/HeaderWithBookmark';
import { LocalizationContext } from '../components/ui/Translations';
import { AppRootShema } from '@/schemas/appRouterShemas';
import { getImageRequire } from '@/utils/imageMapper';
import { useRoute } from '@react-navigation/native';
import { getTranslation } from '@/utils/translations';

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
  [key: string]: any;
  expandedItemId?: string;
}

interface BookmarkData {
  title: string;
  description: string;
  route: keyof AppRootShema;
  params: BookmarkParams;
  fromBookmark?: boolean;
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
  fromSurvey?: boolean;
  fromSearch?: boolean;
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
  fromSurvey,
  fromSearch
}: MenstruationLayoutProps) => {
  const { translations } = useContext(LocalizationContext);
  const currentLanguage = translations.getLanguage();
  const route = useRoute();
  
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

  const escapeSymbols = (text: string) => {
    return text.replace('%@', '');
  }
  
  console.log('params', route.params)

  return (
    <View style={styles.container}>
      <StatusBar 
        backgroundColor={Platform.OS === 'android' ? 'black' : 'white'}
        barStyle={Platform.OS === 'android' ? 'light-content' : 'dark-content'}
      />
      <HeaderWithBookmark
        title={getTranslation(translations, (route.params as any)?.backTitle) || title}
        bookmarkData={bookmarkData}
        fromSurvey={fromSurvey}
        fromSearch={fromSearch}
      />

      <ScrollView 
        ref={scrollViewRef}
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollContentContainer}
        showsVerticalScrollIndicator={false}
        bounces={true}
        alwaysBounceVertical={false}
      >
        <View >
          <Text style={styles.sectionTitle}>{sectionTitle}</Text>
          <Image 
            source={sectionTitle === 'Conceptos básicos del ciclo menstrual' || sectionTitle === 'Menstrual cycle 101'?
             getMainImage() : getImageRequire(mainImage) || deserializeImage(mainImage)}
            style={styles.mainImage}
          />

          {source && (
            <Text style={styles.source}>
              {escapeSymbols(source)}
            </Text>
          )}
          
          <Text style={[
            sectionTitle === 'Resources' || sectionTitle === 'Recursos' 
              ? styles.descriptionResourse 
              : [styles.description, description!.toString().length > 0 ? styles.ifDescription : {}],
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
    backgroundColor: '#F3F6F6',
  },
  scrollContentContainer: {
    paddingBottom: 150,
  },
  
  sectionTitle: {
    paddingTop: 16,
    paddingHorizontal: 16,
    fontSize: 20,
    fontFamily: 'SFProText-Regular',
    fontWeight: '400',
    lineHeight: 30,
    color: '#000',
    marginBottom: 16,
  },
  mainImage: {
    width: 166,
    height: 200,
    resizeMode: 'contain',
    marginBottom: 16,
    alignSelf: 'center',
  },
  source: {
    fontFamily: 'SFProText-Regular',
    fontWeight: '400',
    lineHeight: 24,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#000',
    marginBottom: 16,
  },
  description: {
    fontFamily: 'SFProText-Regular',
    fontWeight: '400',
    paddingHorizontal: 16,
    fontSize: 16,
    lineHeight: 24,
    color: '#000',
  },
  descriptionResourse: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
    fontStyle: 'italic',
  },

  ifDescription: {
    marginBottom: 16,
  }
});

export default MenstruationLayout; 