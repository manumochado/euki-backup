import React, { useEffect, useState, useContext } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Image,
  Pressable,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppRootShema } from '@/schemas/appRouterShemas';
import { Text } from '@/components/ui/CustomText';
import { HeaderWithBookmark } from '@/components/ui/HeaderWithBookmark';
import { LocalizationContext } from '@/components/ui/Translations';
import { getTranslation } from '@/utils/translations';

const BOOKMARKS_STORAGE_KEY = 'euki-bookmarks';

interface BookmarkItem {
  title: string;
  description: string;
  route: keyof AppRootShema;
  params?: Record<string, any>;
  timestamp: number;
}

export const BookmarksPage = () => {
  const navigation = useNavigation<NativeStackNavigationProp<AppRootShema>>();
  const { translations } = useContext(LocalizationContext);
  const [bookmarks, setBookmarks] = useState<Record<string, BookmarkItem>>({});

  useEffect(() => {
    loadBookmarks();
  }, []);

  const loadBookmarks = async () => {
    try {
      const stored = await AsyncStorage.getItem(BOOKMARKS_STORAGE_KEY);
      if (stored) {
        const parsedBookmarks = JSON.parse(stored);
        setBookmarks(parsedBookmarks);
        console.log('📚 Bookmarks cargados:', parsedBookmarks);
      }
    } catch (error) {
      console.error('Error cargando bookmarks:', error);
    }
  };

  const handleBookmarkPress = (bookmark: BookmarkItem) => {
    // Log para debug
    console.log('🔍 Navegando con bookmark:', {
      route: bookmark.route,
      params: bookmark.params,
      originalTitle: bookmark.title,
      originalDescription: bookmark.description
    });
    
    (navigation.navigate as any)(bookmark.route, {
      ...bookmark.params,
      headerTitle: bookmark.params?.headerTitle || bookmark.title,
      backTitle: bookmark.params?.backTitle || 'back_button'
    });
  };

  return (
    <View style={styles.container}>
      <HeaderWithBookmark 
        title={getTranslation(translations, "bookmarks")}
        hideBackButton={false}
        hideBookmarkButton={true}
        bookmarkData={{
            title: '',
            description: '',
            route: 'Bookmarks',
            params: {
                headerTitle: '',
                backTitle: ''
            }
        }}
      />
      
      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          <Image 
            source={require('@/assets/images/bookmarkIcon.png')} 
            style={styles.headerImage}
          />
          
          {Object.entries(bookmarks).length === 0 ? (
            <Text style={styles.emptyText}>
              {/* {getTranslation(translations, 'no_saved_bookmarks')} */}
            </Text>
          ) : (
            Object.entries(bookmarks).map(([key, bookmark]) => (
              <Pressable
                key={key}
                style={styles.bookmarkCard}
                onPress={() => handleBookmarkPress(bookmark)}
              >
                <Text style={styles.bookmarkTitle}>
                  {getTranslation(translations, bookmark.title)}
                </Text>
                <Text style={styles.bookmarkDescription} numberOfLines={3}>
                  {getTranslation(translations, bookmark.description)}
                </Text>
              </Pressable>
            ))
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
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  headerImage: {
    width: '100%',
    height: 200,
    resizeMode: 'contain',
    marginBottom: 24,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#666666',
    marginTop: 24,
  },
  bookmarkCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  bookmarkTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4A3880',
    marginBottom: 8,
  },
  bookmarkDescription: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
  },
}); 