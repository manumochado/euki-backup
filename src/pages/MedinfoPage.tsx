import React, { FC, useContext } from 'react';
import { View, StyleSheet, ScrollView, Image, Text} from 'react-native';
import { LocalizationContext } from '@/components/ui/Translations';
import { getTranslation } from '@/utils/translations';
import { HeaderWithBookmark } from '@/components/ui/HeaderWithBookmark';
import { Button } from '@/components/ui/Button';
import { useRoute, RouteProp } from '@react-navigation/native';
import { AppRootShema } from '@/schemas/appRouterShemas';

const MedinfoPage: FC = () => {
  const { translations } = useContext(LocalizationContext);
  const route = useRoute<RouteProp<AppRootShema, 'Medinfo'>>();
  const { title, text1, text2, text3, text4, text5, text6, text7, source, image1, image2, image3, image4, image5, image6, buttonText } = route.params;

  // Función para guardar el bookmark (puedes adaptarla a tu sistema de bookmarks)
  const handleBookmark = () => {
    // Aquí deberías llamar a tu función global o contexto para guardar el bookmark
    // Por ejemplo: saveBookmark(bookmarkData);
    // Este es solo un ejemplo de estructura:
    const bookmarkData = {
      title, // key
      description: text1, // key
      route: 'Medinfo',
      params: {
        title,
        text1,
        text2,
        text3,
        text4,
        text5,
        text6,
        text7,
        source,
        image1,
        image2,
        image3,
        image4,
        image5,
        image6,
        buttonText
      }
    };
    // Aquí deberías guardar el bookmarkData
    // saveBookmark(bookmarkData);
    console.log('Bookmark guardado:', bookmarkData);
  };

  return (
    <View style={styles.container}>
      <HeaderWithBookmark
        title={getTranslation(translations, 'medication_abortion_101_title')}
        onBookmarkPress={handleBookmark}
        bookmarkData={{
          title,
          description: text1,
          route: 'Medinfo',
          params: {
            title,
            text1,
            text2,
            text3,
            text4,
            text5,
            text6,
            text7,
            source,
            image1,
            image2,
            image3,
            image4,
            image5,
            image6,
            buttonText
          }
        }}
      />
      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          
          <Text style={styles.title}>
            {getTranslation(translations, title)}
          </Text>

          <Text style={styles.description}>
            {getTranslation(translations, text1)}
          </Text>

            <View style={styles.imageContainer}>
              <Image
                source={image1}
                style={styles.stepImage}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.stepText}>
              {getTranslation(translations, text2)}
            </Text>

            <View style={styles.imageContainer}>
              <Image
                source={image2}
                style={styles.stepImage}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.stepText}>
              {getTranslation(translations, text3)}
            </Text>

            <View style={styles.imageContainer}>
              <Image
                source={image3}
                style={styles.stepImage}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.stepText}>
              {getTranslation(translations, text4)}
            </Text>

            <View style={styles.imageContainer}>
              <Image
                source={image4}
                style={styles.stepImage}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.stepText}>
              {getTranslation(translations, text5)}
            </Text>

            <View style={styles.imageContainer}>
              <Image
                source={image5}
                style={styles.stepImage}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.stepText}>
              {getTranslation(translations, text6)}
            </Text>

            <View style={styles.imageContainer}>
              <Image
                source={image6}
                style={styles.stepImage}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.stepText}>
              {getTranslation(translations, text7)}
            </Text>
          
          <Text style={styles.source}>{source}</Text>

          {/* <Button
            style={styles.button}
            onPress={() => {}}
          >
            <Text style={styles.buttonText}>{buttonText}</Text>
          </Button> */}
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
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingTop: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 12,
  },
  description: {
    fontFamily: 'SF Pro Text',
    fontWeight: '400',
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0,
    color: '#000000',
  },
  imageContainer: {
    alignItems: 'center',
  },
  stepImage: {
    width: 200,
    height: 200,
  },
  stepText: {
    fontFamily: 'SF Pro Text',
    fontWeight: '400',
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0,
    color: '#000000',
  },
  source: {
    fontSize: 14,
    color: '#666666',
    marginTop: 35,
    marginBottom: 45,
  },
  button: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginBottom: 32,
  },
  buttonText: {
    color: '#4A3993',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default MedinfoPage;
