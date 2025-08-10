import React, { FC, useContext } from 'react';
import { View, StyleSheet, ScrollView, Image, Text} from 'react-native';
import { LocalizationContext } from '@/components/ui/Translations';
import { getTranslation } from '@/utils/translations';
import { HeaderWithBookmark } from '@/components/ui/HeaderWithBookmark';
import { Button } from '@/components/ui/Button';
import { useRoute, RouteProp } from '@react-navigation/native';
import { AppRootShema } from '@/schemas/appRouterShemas';
import { getImageRequire } from '@/utils/imageMapper';
import { HtmlRender } from '@/components/ui/HtmlReader';

const MedinfoDetail: FC = () => {
  const { translations } = useContext(LocalizationContext);
  const route = useRoute<RouteProp<AppRootShema, 'MedinfoDetail'>>();
  const { title, text1, text2, text3, text4, text5, text6, source, image1, image2, image3, image4, image5, buttonText } = route.params;

  // Función para guardar el bookmark (puedes adaptarla a tu sistema de bookmarks)
  const handleBookmark = () => {
    const bookmarkData = {
      title, // key
      description: text1, // key
      route: 'MedinfoDetail',
      params: {
        title,
        text1,
        text2,
        text3,
        text4,
        text5,
        text6,
        source,
        image1,
        image2,
        image3,
        image4,
        image5,
        buttonText,
        backTitle: 'back_button'
      }
    };
    // Aquí deberías guardar el bookmarkData
    // saveBookmark(bookmarkData);
    console.log('Bookmark guardado:', bookmarkData);
  };

  return (
    <View style={styles.container}>
      <HeaderWithBookmark
        title={route.params.backTitle ? getTranslation(translations,route.params.backTitle) : getTranslation(translations, 'medication_abortion_101_title')}
        onBookmarkPress={handleBookmark}
        bookmarkData={{
          title,
          description: text1,
          route: 'MedinfoDetail',
          params: {
            title,
            text1,
            text2,
            text3,
            text4,
            text5,
            text6,
            source,
            image1,
            image2,
            image3,
            image4,
            image5,
            buttonText
          }
        }}
      />
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContentContainer}
        showsVerticalScrollIndicator={false}
        bounces={true}
        alwaysBounceVertical={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.content}>
          
          <Text style={styles.title}>
            {getTranslation(translations, title)}
          </Text>

          <HtmlRender
            htmlText={getTranslation(translations, text1)}
          />

            <View style={styles.imageContainer}>
              <Image
                source={getImageRequire(image1)}
                style={styles.stepImage}
                resizeMode="contain"
              />
            </View>
            <HtmlRender
              htmlText={getTranslation(translations, text2)}
            />

            <View style={styles.imageContainer}>
              <Image
                source={getImageRequire(image2)}
                style={styles.stepImage}
                resizeMode="contain"
              />
            </View>
            <HtmlRender
              htmlText={getTranslation(translations, text3)}
            />

            <View style={styles.imageContainer}>
              <Image
                source={getImageRequire(image3)}
                style={styles.stepImage}
                resizeMode="contain"
              />
            </View>
            <HtmlRender
              htmlText={getTranslation(translations, text4)}
            />

            <View style={styles.imageContainer}>
              <Image
                source={getImageRequire(image4)}
                style={styles.stepImage}
                resizeMode="contain"
              />
            </View>
            <HtmlRender
              htmlText={getTranslation(translations, text5)}
            />

            <View style={styles.imageContainer}>
              <Image
                source={getImageRequire(image5)}
                style={styles.stepImage}
                resizeMode="contain"
              />
            </View>
            <HtmlRender
              htmlText={getTranslation(translations, text6)}
            />

          
          {/* <Text style={styles.source}>{source}</Text> */}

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
    backgroundColor: '#f3f6f6',
  },
  scrollView: {
    flex: 1,
  },
  scrollContentContainer: {
    paddingBottom: 120,
  },
  content: {
    padding: 16,
    paddingTop: 16,
  },
  title: {
    fontFamily: 'SFProText-Medium',
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 12,
  },
  description: {
    fontFamily: 'SFProText-Regular',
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
    fontFamily: 'SFProText-Regular',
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

export default MedinfoDetail;
