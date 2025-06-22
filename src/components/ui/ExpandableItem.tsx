import React, { useContext, useRef, useEffect, useState } from 'react';
import { View, Pressable, StyleSheet, Animated, Dimensions, findNodeHandle } from 'react-native';
import { Text } from './CustomText';
import { Icon } from '../icons/Icon';
import { IconPaths } from '@/constants/iconPaths';
import { LocalizationContext } from '@/components/ui/Translations';
import { getTranslation } from '@/utils/translations';
import Colors from '@/lib/constants/Colors';
import { AppRootShema } from '@/schemas/appRouterShemas';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface ExpandableItemProps {
  title: string;
  content: string | string[];
  isExpanded: boolean;
  onPress: () => void;
  formatContent: (text: string | string[]) => React.ReactNode;
  onLayout?: (event: any) => void;
  id?: string;
  bookmarkData?: {
    title: string;
    description: string;
    route: keyof AppRootShema;
    params?: Record<string, any>;
    expandedItemId?: string;
  };
}


const ExpandableItem = ({ 
  title, 
  content, 
  isExpanded, 
  onPress,
  formatContent,
  onLayout,
  id,
  bookmarkData,
}: ExpandableItemProps) => {
  const { translations } = useContext(LocalizationContext);
  const animatedHeight = useRef(new Animated.Value(0)).current;
  const viewRef = useRef<View>(null);
  const contentViewRef = useRef<View>(null);
  const BOOKMARKS_STORAGE_KEY = 'euki-bookmarks';
  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    Animated.timing(animatedHeight, {
      toValue: isExpanded ? 1 : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();

    if (isExpanded && viewRef.current) {
      setTimeout(() => {
        if (viewRef.current) {
          viewRef.current.measure((x, y, width, height, pageX, pageY) => {
            if (onLayout) {
              onLayout({ 
                nativeEvent: { 
                  layout: { pageY }
                } 
              });
            }
          });
        }
      }, 100);
    } 
  }, [isExpanded]);

  const getTranslatedContent = () => {
    if (Array.isArray(content)) {
      return content.map(key => getTranslation(translations, key)).join('\n\n');
    }
    return getTranslation(translations, content);
  };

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
            title: bookmarkData.title,
            description: bookmarkData.description,
            route: bookmarkData.route,
            params: bookmarkData.params
          }
        });
        
        // Guardamos las keys sin traducir
        bookmarksObj[key] = {
          title: title,
          description: content,
          route: bookmarkData.route,
          params: bookmarkData.params,
          expandedItemId: id?.toString().split('-')[2],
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
    <View ref={viewRef} style={styles.fullWidth}>
      <Pressable
        style={[styles.item, isExpanded && styles.itemExpanded]}
        onPress={onPress}
      >
        <View style={styles.itemContent}>
          <Text style={styles.itemTitle} numberOfLines={3}>
            {getTranslation(translations, title)}
          </Text>
        </View>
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
      {isExpanded && content && (
        <Animated.View 
          ref={contentViewRef}
          style={[
            styles.expandedContent,
            {
              opacity: animatedHeight,
              transform: [{
                translateY: animatedHeight.interpolate({
                  inputRange: [0, 1],
                  outputRange: [50, 0]
                })
              }]
            }
          ]}
        >
          {formatContent(getTranslatedContent())}
        </Animated.View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  fullWidth: {
    width: '100%',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    minHeight: 72,
    borderBottomWidth: 0.4,
    borderBottomColor: '#000000',
    backgroundColor: '#fff',
    width: '100%',
  },
  itemExpanded: {
    borderBottomWidth: 0,
  },
  itemContent: {
    flex: 1,
    justifyContent: 'center',
  },
  itemTitle: {
    fontFamily: 'SF Pro',
    fontWeight: '500',
    fontSize: 16,
    lineHeight: 24,
    color: '#45359D',
    marginRight: 16,
  },
  bookmarkButton: {
    padding: 4,
  },
  expandedContent: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 0.4,
    borderBottomColor: '#000000',
    width: '100%',
  },
});

export default ExpandableItem;
