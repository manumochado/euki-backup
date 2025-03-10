import React, { useContext, useRef } from 'react';
import { View, ScrollView, Image, StyleSheet, Linking } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppRootShema } from '../schemas/appRouterShemas';
import { Text } from '../components/ui/CustomText';
import { LocalizationContext } from '../components/ui/Translations';
import { getTranslation } from '../utils/translations';
import { HeaderWithBookmark } from '../components/ui/HeaderWithBookmark';
import ExpandableItemList from '../components/ui/ExpandableItemList';

const BACKGROUND_COLOR = '#ffffff';

type Props = NativeStackScreenProps<AppRootShema, 'ScreenInfo'>;

export const ScreenInfoPage = ({ route, navigation }: Props) => {
  const { translations } = useContext(LocalizationContext);
  const { headerTitle, backTitle, mainImage, description, items, source, links } = route.params;
  const currentLanguage = translations.getLanguage();
  const scrollViewRef = useRef<ScrollView>(null);
  
  const handleLinkPress = (url: string) => {
    navigation.navigate('WebViewPage', { url });
  };

  const handleItemLayout = (event: any) => {
    const { pageY } = event.nativeEvent.layout;
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({
        y: pageY - 100,
        animated: true
      });
    }
  };

  const formatTextWithLinks = (text: string) => {
    if (!links) return <Text style={styles.paragraphText}>{text}</Text>;

    let formattedText = text;
    for (const link of links) {
      if (text.includes(link.text)) {
        return (
          <Text style={styles.paragraphText}>
            {text.split(link.text).map((part, index, array) => (
              <React.Fragment key={index}>
                {part}
                {index < array.length - 1 && (
                  <Text
                    style={styles.link}
                    onPress={() => handleLinkPress(link.url)}
                  >
                    {link.text}
                  </Text>
                )}
              </React.Fragment>
            ))}
          </Text>
        );
      }
    }
    return <Text style={styles.paragraphText}>{formattedText}</Text>;
  };

  const formatTextWithBullets = (text: string) => {
    if (!text) return null;
    
    return text.split('\n').map((line, index) => {
      if (line.trim().startsWith('-')) {
        return (
          <View key={index} style={styles.bulletItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>
              {formatTextWithLinks(line.trim().substring(1).trim())}
            </Text>
          </View>
        );
      }
      return formatTextWithLinks(line);
    });
  };

  const handleBookmarkPress = () => {
    // Implementar lógica de bookmark aquí
  };

  return (
    <View style={styles.container}>
      <HeaderWithBookmark 
        title={getTranslation(translations, backTitle)}
        onBookmarkPress={handleBookmarkPress}
      />

      <ScrollView ref={scrollViewRef}>
        <View style={styles.content}>
          <Text style={styles.title}>
            {getTranslation(translations, headerTitle)}
          </Text>

          {mainImage && (
            <View>
              <Image source={mainImage} style={styles.mainImage} />
            </View>
          )}

          {description && (
            <View style={styles.description}>
              {formatTextWithBullets(getTranslation(translations, description))}
            </View>
          )}

          {source && (
            <Text style={styles.sourceText}>
              {currentLanguage === 'en' ? 'Source' : 'Fuente'}: {source}
            </Text>
          )}

          {items && (
            <ExpandableItemList 
              sections={items.map(item => ({
                id: item.id,
                title: item.title,
                content: item.content
              }))}
              formatContent={formatTextWithBullets}
              onItemLayout={handleItemLayout}
            />
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BACKGROUND_COLOR,
  },
  content: {
    paddingVertical: 16,
    paddingHorizontal: 16
  },
  title: {
    fontSize: 18,
    fontFamily: 'System',
    color: '#000000',
    marginBottom: 16,
    marginLeft: 0,
  },
  mainImage: {
    width: '100%',
    height: 180,
    resizeMode: 'contain',
    marginBottom: 8,
  },
  sourceText: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'left',
    fontStyle: 'italic',
    marginBottom: 24,
    marginLeft: 0,
    marginTop: 10,
  },
  description: {
    marginBottom: 24,
    marginHorizontal: 0,
  },
  bulletItem: {
    flexDirection: 'row',
    paddingLeft: 8,
    marginBottom: 8,
    alignItems: 'flex-start',
  },
  bullet: {
    fontSize: 32,
    color: '#333333',
    marginRight: 8,
    lineHeight: 24,
    marginTop: 5,
  },
  bulletText: {
    flex: 1,
    fontSize: 16,
    color: '#333333',
    lineHeight: 24,
  },
  paragraphText: {
    fontSize: 16,
    color: '#333333',
    lineHeight: 24,
  },
  link: {
    color: '#f18285',
    fontSize: 16,
    lineHeight: 24,
  },
}); 