import React, { useState, useContext } from 'react';
import { View, StyleSheet, Pressable, Image, ScrollView, Dimensions } from 'react-native';
import { Text } from '@/components/ui/CustomText';
import { Icon } from '@/components/icons/Icon';
import { IconPaths } from '@/constants/iconPaths';
import { LocalizationContext } from '@/components/ui/Translations';
import HTMLView from 'react-native-htmlview';

const { width } = Dimensions.get('window');

interface ExpandableSectionProps {
  title: string;
  content: string;
  image?: {
    source: any;
    caption: string;
  };
  isExpanded: boolean;
  onExpand: () => void;
}

const ExpandableSection = ({ 
  title, 
  content, 
  image, 
  isExpanded,
  onExpand 
}: ExpandableSectionProps) => {
  const { translations } = useContext(LocalizationContext);
  const currentLanguage = translations.getLanguage();
  const [currentPage, setCurrentPage] = useState(0);

  const carouselData = [
    {
      image: currentLanguage === 'es' ? 
        require('@/assets/images/reproductive_organs_ES.png') :
        require('@/assets/images/reproductive_organs_EN.png'),
      caption: translations.whole_body_look
    },
    {
      image: currentLanguage === 'es' ? 
        require('@/assets/images/reproductive_organs2_ES.png') :
        require('@/assets/images/reproductive_organs2_EN.png'),
      caption: translations.closer_body_look
    },
    {
      image: currentLanguage === 'es' ? 
        require('@/assets/images/reproductive_organs3_ES.png') :
        require('@/assets/images/reproductive_organs3_EN.png'),
      caption: translations.outside_body_look
    }
  ];

  const onScroll = (event: any) => {
    const contentOffset = event.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(contentOffset / width);
    setCurrentPage(currentIndex);
  };

  const formatContent = (text: string) => {
    const formattedText = text.replace(/\n/g, ' ');
    if (formattedText.includes('<') && formattedText.includes('>')) {
      return formattedText;
    }
    return `<div>${formattedText}</div>`;
  };

  const renderNode = (node: any, index: number, siblings: any, parent: any, defaultRenderer: any) => {
    if (node.name === 'u') {
      return (
        <Text 
          key={index} 
          style={{
            fontSize: 16,
            lineHeight: 24,
            color: '#FF8140',
            fontFamily: 'System',
            fontWeight: '400',
            textDecorationLine: 'none',
          }}
        >
          {defaultRenderer(node.children, parent)}
        </Text>
      );
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.separator} />
      <Pressable 
        style={styles.header} 
        onPress={onExpand}
      >
        <Text style={styles.title}>{title}</Text>
        {!isExpanded ? (
          <Icon 
            path={IconPaths.down}
            size={28}
            color="#4A3880"
          />
        ) : (
          <Icon 
            path={IconPaths.bookmark}
            size={28}
            color="#4A3880"
          />
        )}
      </Pressable>
      {isExpanded && (
        <View style={styles.expandedContent}>
          <HTMLView
            value={`<div>${content}</div>`}
            stylesheet={{
              div: {
                fontSize: 16,
                lineHeight: 24,
                color: '#333333',
              },
              a: {
                color: '#FF8140',
                textDecorationLine: 'none',
              },
              u: {
                color: '#FF8140',
                textDecorationLine: 'none',
                fontSize: 16,
                lineHeight: 24,
                fontFamily: 'System',
                fontWeight: '400',
              },
              b: {
                fontWeight: 'bold',
              }
            }}
          />
          {image && (
            <View>
              <ScrollView 
                horizontal 
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                style={styles.carousel}
                onScroll={onScroll}
                scrollEventThrottle={16}
              >
                {carouselData.map((item, index) => (
                  <View key={index} style={styles.imageContainer}>
                    <View style={styles.card}>
                      <View style={styles.imageWrapper}>
                        <Image 
                          source={item.image}
                          style={styles.image}
                        />
                      </View>
                      <View style={styles.captionContainer}>
                        <Text style={styles.caption}>{item.caption}</Text>
                      </View>
                    </View>
                  </View>
                ))}
              </ScrollView>
              <View style={styles.paginationDots}>
                {carouselData.map((_, index) => (
                  <View
                    key={index}
                    style={[
                      currentPage === index ? styles.activeDot : styles.dot,
                      { backgroundColor: currentPage === index ? '#4A3880' : '#D9D9D9' }
                    ]}
                  />
                ))}
              </View>
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.15)',
  },
  separator: {
    height: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingVertical: 20,
    width: '100%',
  },
  title: {
    fontSize: 16,
    color: '#4A3880',
    flex: 1,
    marginRight: 16,
  },
  expandedContent: {
    padding: 16,
    paddingTop: 0,
  },
  content: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
    color: '#333333',
  },
  carousel: {
    marginHorizontal: -16,
  },
  imageContainer: {
    width: width,
    paddingHorizontal: 40,
  },
  card: {
    width: '100%',
    borderRadius: 2,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    overflow: 'hidden',
  },
  imageWrapper: {
    width: '100%',
    height: 350,
    backgroundColor: '#E6E0FF',
    justifyContent: 'center',
    alignItems: 'stretch',
  },
  image: {
    flex: 1,
    width: '100%',
  },
  captionContainer: {
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderBottomWidth: 1.5,
    borderColor: 'rgba(0, 0, 0, 0.1)',
  },
  caption: {
    fontSize: 14,
    color: '#000000',
    padding: 16,
    paddingTop: 12,
    paddingBottom: 20,
    lineHeight: 20,
    textAlign: 'left',
  },
  paginationDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 8,
  },
  dot: {
    width: 20,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 4,
  },
  activeDot: {
    width: 20,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 4,
  },
});

export default ExpandableSection; 