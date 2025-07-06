import React, { FC, useContext } from 'react';
import { View, StyleSheet, ScrollView, Image, Text} from 'react-native';
import { LocalizationContext } from '@/components/ui/Translations';
import { getTranslation } from '@/utils/translations';
import { HeaderWithBookmark } from '@/components/ui/HeaderWithBookmark';
import { Button } from '@/components/ui/Button';
import { useRoute, RouteProp } from '@react-navigation/native';
import { AppRootShema } from '@/schemas/appRouterShemas';
import { getImageRequire } from '@/utils/imageMapper';
import { useNavigation } from '@react-navigation/native';
import HTMLView from 'react-native-htmlview';
import { HtmlRenderBySizeFN } from '@/lib/utils/htmlRenderUtils';

const MedinfoPage: FC = () => {
  const { translations } = useContext(LocalizationContext);
  const route = useRoute<RouteProp<AppRootShema, 'Medinfo'>>();
  const { title, text1, text2, text3, text4, text5, text6, text7, source, image1, image2, image3, image4, image5, image6, buttonText } = route.params;
  const navigation = useNavigation();
  
  // Función para renderizar HTML con enlaces personalizada
  const renderHtmlAsText = (
    node: any,
    index: number,
    siblings: any,
    parent: any,
    defaultRenderer: any,
  ) => {
    if (node.name === 'p') {
      return (
        <Text style={styles.stepText} key={index}>
          {defaultRenderer(node.children, parent)}
        </Text>
      );
    }
    if (node.name === 'b') {
      return (
        <Text style={[styles.stepText, { fontWeight: 'bold' }]} key={index}>
          {defaultRenderer(node.children, parent)}
        </Text>
      );
    }
    if (node.name === 'a') {
      return (
        <Text
          onPress={() => {
            (navigation as any).navigate('WebViewPage', {
              url: node.attribs.href,
            });
          }}
          style={[styles.stepText, styles.linkStyle]}
          key={index}>
          {defaultRenderer(node.children, parent)}
        </Text>
      );
    }
  };

  console.log('🔍 mediInfoPage', image1);
  return (
    <View style={styles.container}>
      <HeaderWithBookmark
        title={getTranslation(translations, 'medication_abortion_101_title')}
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

          <HTMLView
            style={styles.HTMLView}
            renderNode={renderHtmlAsText}
            value={`<p>${getTranslation(translations, text1)}</p>`}
          />

            <View style={styles.imageContainer}>
              <Image
                source={getImageRequire(image1)}
                style={styles.stepImage}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.stepText}>
              {getTranslation(translations, text2)}
            </Text>

            <View style={styles.imageContainer}>
              <Image
                source={getImageRequire(image2)}
                style={styles.stepImage}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.stepText}>
              {getTranslation(translations, text3)}
            </Text>

            <View style={styles.imageContainer}>
              <Image
                source={getImageRequire(image3)}
                style={styles.stepImage}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.stepText}>
              {getTranslation(translations, text4)}
            </Text>

            <View style={styles.imageContainer}>
              <Image
                source={getImageRequire(image4)}
                style={styles.stepImage}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.stepText}>
              {getTranslation(translations, text5)}
            </Text>

            <View style={styles.imageContainer}>
              <Image
                source={getImageRequire(image5)}
                style={styles.stepImage}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.stepText}>
              {getTranslation(translations, text6)}
            </Text>

            <View style={styles.imageContainer}>
              <Image
                source={getImageRequire(image6)}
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
  HTMLView: {
    marginBottom: 16,
  },
  linkStyle: {
    color: '#FF69B4',
    textDecorationLine: 'none',
  },
});

export default MedinfoPage;
