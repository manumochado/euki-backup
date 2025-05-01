import React, { useContext } from 'react';
import { View, StyleSheet, Pressable, Image, Platform } from 'react-native';
import { Text } from '@/components/ui/CustomText';
import { LocalizationContext } from '@/components/ui/Translations';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppRootShema } from '@/schemas/appRouterShemas';
import { HeaderWithBookmark } from '@/components/ui/HeaderWithBookmark';
import useLocalStorage from '@/lib/hooks/useLocalStorage';
import { getTranslation } from '@/utils/translations';

const AbortionSectionPage = () => {
  const navigation = useNavigation<NativeStackNavigationProp<AppRootShema>>();
  const { translations } = useContext(LocalizationContext);
  const { dataStorage, getStoredData } = useLocalStorage();

  useFocusEffect(
    React.useCallback(() => {
      getStoredData();
    }, [])
  );

  const handleFindCarePress = () => {
    if (dataStorage) {
      navigation.navigate('providers');
    } else {
      navigation.navigate('welcomeForm');
    }
  };

  const handleInformationPress = () => {
    navigation.navigate('SectionDetail', {
      headerTitle: 'knowledge_base_title',
      backTitle: 'info_section_abortion',
      mainImage: require('@/assets/images/abortion_sec_1.png'),
      description: 'knowledge_base_content',
      items: [
        {
          id: 1,
          title: 'abortion_types',
          isExpandable: false,
          route: 'AbortionTypes' as keyof AppRootShema,
            routeParams: {
              headerTitle: 'abortion_types',
              backTitle: '',
              mainImage: require('@/assets/images/abortion_sec_1.png'),
              description: 'abortion_types_content',
              source: 'Centers for Disease Control',
            }
        }
      ]
    });
  };

  return (
    <View style={styles.container}>
      <HeaderWithBookmark 
        title={getTranslation(translations, 'back_button')}
        onBookmarkPress={() => {}}
      />

      <View style={styles.content}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>{getTranslation(translations, 'info_section_abortion')}</Text>
        </View>

        <Pressable style={styles.card} onPress={handleFindCarePress}>
          <Image 
            source={require('@/assets/images/abortion_sec_0.png')}
            style={styles.cardImage}
          />
          <Text style={styles.cardTitle}>{getTranslation(translations, 'carenav_intro_button')}</Text>
        </Pressable>

        <Pressable style={styles.card} onPress={handleInformationPress}>
          <Image 
            source={require('@/assets/images/abortion_sec_1.png')}
            style={styles.cardImage}
          />
          <Text style={styles.cardTitle}>{getTranslation(translations, 'information')}</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    flex: 1,
    padding: 16,
    paddingTop: Platform.OS === 'ios' ? 20 : 40,
  },
  titleContainer: {
    marginBottom: 24,
    paddingVertical: 0,
    paddingHorizontal: 8,
  },
  title: {
    fontSize: 24,
    fontFamily: 'System',
    color: '#000000',
    lineHeight: 32,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardImage: {
    width: '100%',
    height: 200,
    resizeMode: 'contain',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontFamily: 'System',
    textAlign: 'center',
    color: '#4a3993',
  },
});

export default AbortionSectionPage; 