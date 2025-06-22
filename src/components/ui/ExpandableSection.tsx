import React, { useState, useContext, useEffect } from 'react';
import { View, StyleSheet, Pressable, Image, ScrollView, Dimensions } from 'react-native';
import { Text } from '@/components/ui/CustomText';
import { Icon } from '@/components/icons/Icon';
import { IconPaths } from '@/constants/iconPaths';
import { LocalizationContext } from '@/components/ui/Translations';
import { getTranslation } from '@/utils/translations';
import BulletText from './BulletText';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppRootShema } from '@/schemas/appRouterShemas';

const { width: screenWidth } = Dimensions.get('window');
const HORIZONTAL_PADDING = 16;
const IMAGE_HEIGHT = 550;

interface ExpandableSectionProps {
  title: string;
  content: string;
  image?: {
    source: any;
    caption: string;
  };
  id: string;
  bookmarkData?: {
    title: string;
    description: string;
    route: keyof AppRootShema;
    params?: Record<string, any>;
    expandedItemId?: string;
  };
  isExpanded: boolean;
  onExpand: (id: string) => void;
  titleKey?: string;
  contentKey?: string;
  expandedItemId?: string;
  withoutChanges?: boolean;
}

const ExpandableSection = ({ 
  title, 
  content, 
  image, 
  bookmarkData,
  isExpanded,
  id,
  onExpand,
  titleKey,
  contentKey,
  withoutChanges
}: ExpandableSectionProps) => {
  const { translations } = useContext(LocalizationContext);
  const currentLanguage = translations.getLanguage();
  const [currentPage, setCurrentPage] = useState(0);
  const BOOKMARKS_STORAGE_KEY = 'euki-bookmarks';
  const [isBookmarked, setIsBookmarked] = useState(false);

  const items = contentKey ? getTranslation(translations, contentKey).split('\n') : content.split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .map(line => line.replace(/^[-•]\s*/, ''));

  const carouselData = [
    {
      image: currentLanguage === 'es' ? 
        require('@/assets/images/reproductive_organs_ES.png') :
        require('@/assets/images/reproductive_organs_EN.png'),
      caption: translations.whole_body_look
    },
    {
      image: currentLanguage === 'es' ? 
        require('@/assets/images/reproductive_organs2_ES.png') :
        require('@/assets/images/reproductive_organs2_EN.png'),
      caption: translations.closer_body_look
    },
    {
      image: currentLanguage === 'es' ? 
        require('@/assets/images/reproductive_organs3_ES.png') :
        require('@/assets/images/reproductive_organs3_EN.png'),
      caption: translations.outside_body_look
    }
  ];

  

  useEffect(() => {
    const loadBookmarkState = async () => {
      if (!bookmarkData?.route) return;
      
      try {
        const bookmarks = await AsyncStorage.getItem(BOOKMARKS_STORAGE_KEY);
        if (bookmarks) {
          const bookmarksObj = JSON.parse(bookmarks);
          const key = `${String(bookmarkData.route)}-${JSON.stringify(bookmarkData.params || {})}-${id}`;
          setIsBookmarked(!!bookmarksObj[key]);
        }
      } catch (error) {
        console.error('Error loading bookmark state:', error);
      }
    };
    loadBookmarkState();
  }, [bookmarkData]);

  const handleBookmarkToggle = async () => {
    if (!bookmarkData) {
      console.error('❌ No se puede guardar bookmark sin datos', {
        title,
        bookmarkData
      });
      return;
    }

    try {
      const currentBookmarks = await AsyncStorage.getItem(BOOKMARKS_STORAGE_KEY);
      const bookmarksObj = currentBookmarks ? JSON.parse(currentBookmarks) : {};
      
      const newIsBookmarked = !isBookmarked;
      const key = `${String(bookmarkData.route)}-${JSON.stringify(bookmarkData.params || {})}-${id}`;
      
      if (newIsBookmarked) {
        // Log detallado de los datos originales antes de guardar
        console.log('🔍 Datos originales del bookmark:', {
          key,
          bookmarkData: {
            title: titleKey,
            description: contentKey,
            route: bookmarkData.route,
            params: bookmarkData.params
          }
        });
        
        // Guardamos las keys sin traducir
        bookmarksObj[key] = {
          title: titleKey,
          description: contentKey,
          route: bookmarkData.route,
          params: bookmarkData.params,
          expandedItemId: id?.toString(),
          timestamp: Date.now()
        };

        console.log('📚 Bookmark guardado:', {
          key,
          data: bookmarksObj[key]
        });
      } else {
        delete bookmarksObj[key];
        console.log('🗑️ Bookmark eliminado:', {
          key
        });
      }
      
      await AsyncStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarksObj));
      setIsBookmarked(newIsBookmarked);
      
     
    } catch (error) {
      console.error('❌ Error al manejar bookmark:', error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.separator} />
      <Pressable 
        style={styles.header} 
        onPress={() => onExpand(id)}
      >
        <Text style={styles.title}>{ titleKey ? getTranslation(translations, titleKey) : title}</Text>
        {isExpanded ? (
          <Pressable style={styles.bookmarkButton} hitSlop={8} onPress={handleBookmarkToggle}>
            <Icon 
                path={isBookmarked ? IconPaths.bookmarkFilled : IconPaths.bookmark}
                size={20}
                color={isBookmarked ? '#614FC2' : '#CCCCCC'}
                fill={isBookmarked ? '#614FC2' : 'none'}
                strokeWidth={isBookmarked ? 0 : 2}
              />
          </Pressable>
        ) : (
          <Icon path={IconPaths.down} size={20} color="#4A3880" />
        )}
      </Pressable>
      {(isExpanded) && (
        <View style={styles.expandedContent}>
          <BulletText 
            items={items} 
            showBullets={title === getTranslation(translations, "positive_negative_effect")}
          />
          {image && (
            <View style={styles.carouselWrapper}>
              <ScrollView 
                horizontal 
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                style={styles.carousel}
                scrollEventThrottle={16}
                snapToInterval={screenWidth}
                decelerationRate="fast"
                snapToAlignment="center"
                bounces={false}
              >
                {carouselData.map((item, index) => (
                  <View key={index} style={styles.slideContainer}>
                    <View style={styles.card}>
                      <View style={styles.imageWrapper}>
                        <Image 
                          source={item.image}
                          style={styles.image}
                          resizeMode="cover"
                        />
                      </View>
                      <View style={styles.captionContainer}>
                        <Text style={styles.caption}>{item.caption}</Text>
                      </View>
                    </View>
                  </View>
                ))}
              </ScrollView>
              <View style={styles.paginationDots}>
                {carouselData.map((_, index) => (
                  <View
                    key={index}
                    style={[
                      currentPage === index ? styles.activeDot : styles.dot,
                      { backgroundColor: currentPage === index ? '#4A3880' : '#D9D9D9' }
                    ]}
                  />
                ))}
              </View>
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderBottomWidth: 0.4,
    borderBottomColor: '#000000',
  },
  separator: {
    height: 0.4,
    backgroundColor: '#000000',
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingVertical: 20,
    width: '100%',
  },
  title: {
    fontSize: 16,
    fontFamily: 'SF Pro',
    fontWeight: '500',
    lineHeight: 24,
    color: '#45359D',
    flex: 1,
    marginRight: 16,
  },
  expandedContent: {
    paddingVertical: 16,
  },
  carouselWrapper: {
    width: '100%',
    alignItems: 'center',
    marginTop: 16,
  },
  carousel: {
    width: screenWidth,
  },
  slideContainer: {
    width: screenWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: screenWidth - 8,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  imageWrapper: {
    width: '100%',
    height: IMAGE_HEIGHT,
    backgroundColor: '#1F1F1F',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  captionContainer: {
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderBottomWidth: 1.5,
    borderColor: 'rgba(0, 0, 0, 0.1)',
  },
  caption: {
    fontSize: 14,
    color: '#000000',
    padding: 16,
    paddingTop: 12,
    paddingBottom: 20,
    lineHeight: 20,
    textAlign: 'left',
  },
  paginationDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 8,
  },
  dot: {
    width: 20,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 4,
  },
  activeDot: {
    width: 20,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 4,
  },
  bookmarkButton: {
    padding: 4,
  },
});

export default ExpandableSection; 