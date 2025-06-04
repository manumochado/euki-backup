import React, { useContext, useEffect, useState } from 'react';
import { View, StyleSheet, Pressable, Platform, StatusBar } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Text } from './CustomText';
import { Icon } from '../icons/Icon';
import { IconPaths } from '@/constants/iconPaths';
import Colors from '@/lib/constants/Colors';
import { useNavigation } from '@react-navigation/native';
import { getTranslation } from '@/utils/translations';
import { LocalizationContext } from './Translations';
import { AppRootShema } from '@/schemas/appRouterShemas';

const BACKGROUND_COLOR = '#ffffff';
const BOOKMARKS_STORAGE_KEY = 'euki-bookmarks';

interface HeaderWithBookmarkProps {
  title: string;
  bookmarkData?: {
    title: string;
    description: string;
    route: keyof AppRootShema;
    params?: Record<string, any>;
  };
  onBookmarkPress?: (isBookmarked: boolean) => void;
  hideBackButton?: boolean;
  showDoneInstead?: boolean;
  onDonePress?: () => void;
  hideBookmarkButton?: boolean;
}

export const HeaderWithBookmark: React.FC<HeaderWithBookmarkProps> = ({
  title,
  bookmarkData,
  onBookmarkPress,
  hideBackButton = false,
  showDoneInstead = false,
  onDonePress,
  hideBookmarkButton = false,
}) => {
  const navigation = useNavigation();
  const { translations } = useContext(LocalizationContext);
  const [isBookmarked, setIsBookmarked] = useState(false);

  // Log para detectar si falta bookmarkData cuando se intenta usar el bookmark
  useEffect(() => {
    if (!showDoneInstead && !bookmarkData) {
      console.warn('⚠️ HeaderWithBookmark: bookmarkData no proporcionado', {
        title,
        stack: new Error().stack
      });
    }
  }, [bookmarkData, title, showDoneInstead]);

  // Cargar estado del bookmark al montar
  useEffect(() => {
    const loadBookmarkState = async () => {
      if (!bookmarkData?.route) return;
      
      try {
        const bookmarks = await AsyncStorage.getItem(BOOKMARKS_STORAGE_KEY);
        if (bookmarks) {
          const bookmarksObj = JSON.parse(bookmarks);
          const key = `${String(bookmarkData.route)}-${JSON.stringify(bookmarkData.params || {})}`;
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
      const key = `${String(bookmarkData.route)}-${JSON.stringify(bookmarkData.params || {})}`;
      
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
          title: bookmarkData.title,
          description: bookmarkData.description,
          route: bookmarkData.route,
          params: bookmarkData.params,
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
      
      if (onBookmarkPress) {
        onBookmarkPress(newIsBookmarked);
      }
    } catch (error) {
      console.error('❌ Error al manejar bookmark:', error);
    }
  };

  const handleDonePress = () => {
    if (onDonePress) {
      onDonePress();
    } else {
      navigation.goBack();
    }
  };

  return (
    <>
      <StatusBar 
        backgroundColor={BACKGROUND_COLOR}
        barStyle="dark-content"
      />
      <View style={Platform.OS === 'ios' ? styles.headerIos : styles.headerAndroid}>
        <View style={styles.headerLeft}>
          {!hideBackButton && (
            <Pressable 
              onPress={() => navigation.goBack()}
              style={styles.backButton}
              hitSlop={8}
            >
              <Icon 
                path={IconPaths.back}
                size={28}
                color={Colors.light.primary}
              />
            </Pressable>
          )}
          <Pressable 
            onPress={hideBackButton ? undefined : () => navigation.goBack()} 
            style={[styles.headerTitle, hideBackButton && styles.headerTitleWithoutBack]}
          >
            <Text numberOfLines={1} ellipsizeMode="tail" style={styles.titleText}>
              {title}
            </Text>
          </Pressable>
        </View>
        {!hideBookmarkButton && (
          showDoneInstead ? (
            <Pressable 
              style={styles.doneButton}
              hitSlop={8}
              onPress={handleDonePress}
            >
              <Text style={styles.doneText}>{getTranslation(translations, 'done').toUpperCase()}</Text>
            </Pressable>
          ) : (
            <Pressable 
              style={styles.bookmarkButton}
              hitSlop={8}
              onPress={handleBookmarkToggle}
            >
              <Icon 
                path={isBookmarked ? IconPaths.bookmarkFilled : IconPaths.bookmark}
                size={28}
                color={isBookmarked ? '#614FC2' : '#CCCCCC'}
                fill={isBookmarked ? '#614FC2' : 'none'}
                strokeWidth={isBookmarked ? 0 : 2}
              />
            </Pressable>
          )
        )}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  headerIos: {
    height: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: BACKGROUND_COLOR,
    borderBottomWidth: 0.2,
    borderBottomColor: '#000000',
  },
  headerAndroid: {
    paddingTop: 35,
    height: 90,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: BACKGROUND_COLOR,
    borderBottomWidth: 0.2,
    borderBottomColor: '#000000',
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
  headerTitleWithoutBack: {
    marginLeft: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookmarkButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  doneButton: {
    paddingHorizontal: 16,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  doneText: {
    color: Colors.light.primary,
    fontSize: 14,
    fontWeight: '500',
  },
  titleText: {
    fontFamily: 'SF Pro',
    fontWeight: '500',
    lineHeight: 24,
    fontSize: 16,
    color: '#000000'
  },
}); 