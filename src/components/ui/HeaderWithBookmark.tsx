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
import { isBookmarkInStorage, toggleBookmarkInStorage } from '@/utils/bookmarksHelpers';

const BACKGROUND_COLOR =  Platform.OS === 'ios' ? '#ffffff' : 'black';
const BOOKMARKS_STORAGE_KEY = 'euki-bookmarks';

interface HeaderWithBookmarkProps {
  title: string;
  bookmarkData?: {
    title: string;
    description: string;
    route: keyof AppRootShema;
    params?: Record<string, any>;
    fromBookmark?: boolean;
  };
  onBookmarkPress?: (isBookmarked: boolean) => void;
  hideBackButton?: boolean;
  showDoneInstead?: boolean;
  onDonePress?: () => void;
  hideBookmarkButton?: boolean;
  centerTitle?: string;
  fromSurvey?: boolean;
}

export const HeaderWithBookmark: React.FC<HeaderWithBookmarkProps> = ({
  title,
  bookmarkData,
  onBookmarkPress,
  hideBackButton = false,
  showDoneInstead = false,
  onDonePress,
  hideBookmarkButton = false,
  centerTitle,
  fromSurvey
}) => {
  const navigation = useNavigation();
  const { translations } = useContext(LocalizationContext);
  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    const checkBookmark = async () => {
      
      if (!bookmarkData?.route) return;
      
      const exists = await isBookmarkInStorage({
        route: bookmarkData.route,
        params: bookmarkData.params,
      });
      setIsBookmarked(exists);
    };
    checkBookmark();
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
      const newIsBookmarked = await toggleBookmarkInStorage(bookmarkData, isBookmarked, true);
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
        barStyle={Platform.OS === 'ios' ? 'dark-content' : 'light-content'}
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
              {fromSurvey ? getTranslation(translations, 'quiz') : title}
            </Text>
          </Pressable>
        </View>
        
        
        <View style={styles.headerCenter}>
          {centerTitle && (
            <Text numberOfLines={1} ellipsizeMode="tail" style={styles.titleTextCentered}>
              {centerTitle}
            </Text>
          )}
        </View>
        
        <View style={styles.headerRight}>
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
                  path={isBookmarked  ? IconPaths.bookmarkFilled : IconPaths.bookmark}
                  size={28}
                  color={isBookmarked  ? '#614FC2' : '#CCCCCC'}
                  fill={isBookmarked  ? '#614FC2' : 'none'}
                  strokeWidth={isBookmarked  ? 0 : 2}
                />
              </Pressable>
            )
          )}
        </View>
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
    paddingTop: 10,
    height: 60,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f1f7f6',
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
  headerCenter: {
    flex: 2,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    zIndex: -1,
  },
  titleTextCentered: {
    fontFamily: 'SF Pro',
    fontWeight: '500',
    lineHeight: 24,
    fontSize: 16,
    color: '#000000'
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'flex-end',
  },
});

