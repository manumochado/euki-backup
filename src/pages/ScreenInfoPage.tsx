import React, { useContext, useRef } from 'react';
import { View, ScrollView, Image, StyleSheet, Linking } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppRootShema } from '../schemas/appRouterShemas';
import { Text } from '../components/ui/CustomText';
import { LocalizationContext } from '../components/ui/Translations';
import { getTranslation } from '../utils/translations';
import { HeaderWithBookmark } from '../components/ui/HeaderWithBookmark';
import ExpandableItemList from '../components/ui/ExpandableItemList';
import NavigableItemList from '../components/ui/NavigableItemList';

const BACKGROUND_COLOR = '#ffffff';

interface ItemType {
  id: number;
  title: string;
  content?: string;
  isExpandable: boolean;
  route?: keyof AppRootShema;
  routeParams?: Record<string, any>;
}

interface ScreenInfoParams {
  headerTitle: string;
  backTitle: string;
  mainImage: any;
  description?: string;
  source?: string;
  links?: Array<{ text: string; url: string }>;
  boldTexts?: Array<string>;
  items?: Array<ItemType>;
}

type Props = NativeStackScreenProps<AppRootShema, 'ScreenInfo'>;

export const ScreenInfoPage = ({ route, navigation }: Props) => {
  const { translations } = useContext(LocalizationContext);
  const { 
    headerTitle, 
    backTitle, 
    mainImage, 
    description, 
    source, 
    links, 
    boldTexts = [], 
    items 
  }: ScreenInfoParams = route.params;
  const currentLanguage = translations.getLanguage();
  const scrollViewRef = useRef<ScrollView>(null);
  
  const handleLinkPress = (url: string) => {
    navigation.navigate('WebViewPage', { url });
  };

  const handlePhonePress = (phoneNumber: string) => {
    const cleanNumber = phoneNumber.replace(/[-\s]/g, '');
    Linking.openURL(`tel:${cleanNumber}`);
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
    let parts = [text];

    // Procesar enlaces si existen
    if (links) {
      for (const link of links) {
        parts = parts.flatMap(part => {
          if (typeof part === 'string' && part.includes(link.text)) {
            return part.split(link.text).map((subPart, index, array) => {
              if (index === array.length - 1) return subPart;
              return [
                subPart,
                <Text
                  key={`link-${index}`}
                  style={styles.link}
                  onPress={() => handleLinkPress(link.url)}
                >
                  {link.text}
                </Text>
              ];
            }).flat();
          }
          return part;
        });
      }
    }

    // Procesar números de teléfono
    const phoneRegex = /(\d{1}[-\s])?(\d{3}[-\s]\d{3}[-\s](?:\d{4}|[A-Za-z]{4})|\d{3}[-\s](?:\d{4}|[A-Za-z]{4}))/g;
    parts = parts.flatMap(part => {
      if (typeof part === 'string') {
        const segments = [];
        let lastIndex = 0;
        let match;

        while ((match = phoneRegex.exec(part)) !== null) {
          if (match.index > lastIndex) {
            segments.push(part.substring(lastIndex, match.index));
          }
          const phoneNumber = match[0];
          segments.push(
            <Text
              key={`phone-${match.index}`}
              style={styles.link}
              onPress={() => handlePhonePress(phoneNumber)}
            >
              {phoneNumber}
            </Text>
          );
          lastIndex = match.index + phoneNumber.length;
        }

        if (lastIndex < part.length) {
          segments.push(part.substring(lastIndex));
        }

        return segments;
      }
      return part;
    });

    return <Text style={styles.paragraphText}>{parts}</Text>;
  };

  const formatTextWithBullets = (text: string) => {
    if (!text) return null;
    
    const formatTextWithBold = (text: string) => {
      let parts = [text];
      
      // Procesar texto en negrita con etiquetas <b>
      const boldRegex = /<b>(.*?)<\/b>/g;
      parts = parts.flatMap(part => {
        if (typeof part === 'string') {
          const segments = [];
          let lastIndex = 0;
          let match;

          while ((match = boldRegex.exec(part)) !== null) {
            if (match.index > lastIndex) {
              segments.push(part.substring(lastIndex, match.index));
            }
            segments.push(
              <Text key={`bold-tag-${match.index}`} style={styles.boldText}>
                {match[1]}
              </Text>
            );
            lastIndex = match.index + match[0].length;
          }

          if (lastIndex < part.length) {
            segments.push(part.substring(lastIndex));
          }

          return segments;
        }
        return part;
      });

      // Procesar texto en negrita del array boldTexts
      for (const boldText of boldTexts) {
        parts = parts.flatMap(part => {
          if (typeof part === 'string' && part.includes(boldText)) {
            return part.split(boldText).map((subPart, index, array) => {
              if (index === array.length - 1) return subPart;
              return [
                subPart,
                <Text key={`bold-${index}`} style={styles.boldText}>
                  {boldText}
                </Text>
              ];
            }).flat();
          }
          return part;
        });
      }

      // Eliminar caracteres < y > restantes
      parts = parts.map(part => {
        if (typeof part === 'string') {
          return part.replace(/[<>]/g, '');
        }
        return part;
      });

      // Procesar enlaces si existen
      if (links) {
        for (const link of links) {
          parts = parts.flatMap(part => {
            if (typeof part === 'string' && part.includes(link.text)) {
              return part.split(link.text).map((subPart, index, array) => {
                if (index === array.length - 1) return subPart;
                return [
                  subPart,
                  <Text
                    key={`link-${index}`}
                    style={styles.link}
                    onPress={() => handleLinkPress(link.url)}
                  >
                    {link.text}
                  </Text>
                ];
              }).flat();
            }
            return part;
          });
        }
      }

      return <Text style={styles.paragraphText}>{parts}</Text>;
    };

    return text.split('\n').map((line, index) => {
      if (line.trim().startsWith('-')) {
        return (
          <View key={index} style={styles.bulletItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>
              {formatTextWithBold(line.trim().substring(1).trim())}
            </Text>
          </View>
        );
      }
      return formatTextWithBold(line);
    });
  };

  const handleBookmarkPress = () => {
    // Implementar lógica de bookmark aquí
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  const renderItems = () => {
    if (!items) return null;

    const expandableItems = items.filter(item => item.isExpandable);
    const navigableItems = items.filter(item => !item.isExpandable);

    return (
      <>
        {expandableItems.length > 0 && (
          <ExpandableItemList 
            sections={expandableItems.map(item => ({
              id: item.id,
              title: item.title,
              content: item.content || ''
            }))}
            formatContent={formatTextWithBullets}
            onItemLayout={handleItemLayout}
          />
        )}
        {navigableItems.length > 0 && (
          <NavigableItemList 
            sections={navigableItems.map(item => ({
              id: item.id,
              title: getTranslation(translations, item.title),
              route: item.route || 'ScreenInfo',
              params: {
                ...item.routeParams,
              }
            }))}
          />
        )}
      </>
    );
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

          {renderItems()}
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
  boldText: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#333333',
    lineHeight: 24,
  },
}); 