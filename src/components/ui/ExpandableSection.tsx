import React, { useState } from 'react';
import { View, StyleSheet, Pressable, Image, ScrollView, Dimensions } from 'react-native';
import { Text } from '@/components/ui/CustomText';
import { Icon } from '@/components/icons/Icon';
import { IconPaths } from '@/constants/iconPaths';

const { width } = Dimensions.get('window');

interface ExpandableSectionProps {
  title: string;
  content: string;
  image?: {
    source: any;
    caption: string;
  };
}

const images = [
  require('@/assets/images/reproductive_organs.png'),
  require('@/assets/images/reproductive_organs2.png'),
  require('@/assets/images/reproductive_organs3.png'),
];

const ExpandableSection = ({ title, content, image }: ExpandableSectionProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);

  const onScroll = (event: any) => {
    const contentOffset = event.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(contentOffset / width);
    setCurrentPage(currentIndex);
  };

  return (
    <View style={styles.container}>
      <View style={styles.separator} />
      <Pressable 
        style={styles.header} 
        onPress={() => setIsExpanded(!isExpanded)}
      >
        <Text style={styles.title}>{title}</Text>
        <Icon 
          path={isExpanded ? IconPaths.up : IconPaths.down}
          size={28}
          color="#4A3880"
        />
      </Pressable>
      {isExpanded && (
        <View style={styles.expandedContent}>
          <Text style={styles.content}>{content}</Text>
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
                {images.map((img, index) => (
                  <View key={index} style={styles.imageContainer}>
                    <View style={styles.card}>
                      <Image 
                        source={img}
                        style={styles.image}
                        resizeMode="contain"
                      />
                      <Text style={styles.caption}>{image.caption}</Text>
                    </View>
                  </View>
                ))}
              </ScrollView>
              <View style={styles.paginationDots}>
                {images.map((_, index) => (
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
  },
  carousel: {
    marginHorizontal: -16,
  },
  imageContainer: {
    width: width,
    paddingHorizontal: 40,
    backgroundColor: 'transparent',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    margin: 8,
    overflow: 'hidden',
    width: '100%',
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
  },
  image: {
    width: '100%',
    height: 400,
    borderRadius: 0,
    backgroundColor: 'transparent',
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