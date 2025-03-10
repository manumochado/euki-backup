import React, { useState, useContext } from 'react';
import { View, ScrollView, Image, StyleSheet, Platform, Pressable, Linking } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppRootShema } from '../schemas/appRouterShemas';
import ExpandableItem from '../components/ui/ExpandableItem';
import { Text } from '../components/ui/CustomText';
import { LocalizationContext } from '../components/ui/Translations';
import { getTranslation } from '../utils/translations';
import { HeaderWithBookmark } from '../components/ui/HeaderWithBookmark';

const BACKGROUND_COLOR = '#ffffff';

const LINKS_MAP = {
  'the CDC website': 'https://www.cdc.gov/sti/index.html',
  'el sitio web de CDC': 'https://www.cdc.gov/sti/index.html',
  'Take this simple quiz from Planned Parenthood': 'https://tools.plannedparenthood.org/std/intro',
  'Completa este simple test de Planned Parenthood': 'https://tools.plannedparenthood.org/std/intro'
};

type Props = NativeStackScreenProps<AppRootShema, 'ScreenInfo'>;

export const ScreenInfoPage = ({ route, navigation }: Props) => {
  const { translations } = useContext(LocalizationContext);
  const { headerTitle, backTitle, mainImage, description, items, source } = route.params;
  const [expandedItems, setExpandedItems] = useState<{[key: number]: boolean}>({});
  const currentLanguage = translations.getLanguage();

  const handleLinkPress = (url: string) => {
    navigation.navigate('WebViewPage', { url });
  };

  const formatTextWithLinks = (text: string) => {
    for (const [linkText, url] of Object.entries(LINKS_MAP)) {
      if (text.includes(linkText)) {
        return (
          <Text>
            {text.split(linkText).map((part, index, array) => (
              <React.Fragment key={index}>
                {part}
                {index < array.length - 1 && (
                  <Text
                    style={styles.link}
                    onPress={() => handleLinkPress(url)}
                  >
                    {linkText}
                  </Text>
                )}
              </React.Fragment>
            ))}
          </Text>
        );
      }
    }
    return <Text style={styles.paragraphText}>{text}</Text>;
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

  const handleItemPress = (itemId: number) => {
    setExpandedItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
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

      <ScrollView>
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

          {items?.map((item) => (
            <ExpandableItem
              key={item.id}
              title={getTranslation(translations, item.title)}
              content={getTranslation(translations, item.content)}
              isExpanded={!!expandedItems[item.id]}
              onPress={() => handleItemPress(item.id)}
              formatContent={formatTextWithBullets}
            />
          ))}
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
    paddingVertical: 16
  },
  title: {
    fontSize: 18,
    fontFamily: 'System',
    color: '#000000',
    marginBottom: 16,
    marginLeft: 14,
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
    marginLeft: 16,
    marginTop: 10,
  },
  description: {
    marginHorizontal: 16,
    marginBottom: 24,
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