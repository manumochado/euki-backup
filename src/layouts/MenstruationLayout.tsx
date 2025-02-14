import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Image,
  Pressable,
  StatusBar,
} from 'react-native';
import { Text } from '@/components/ui/CustomText';
import { Icon } from '@/components/icons/Icon';
import { IconPaths } from '@/constants/iconPaths';
import Colors from '@/lib/constants/Colors';
import { useNavigation } from '@react-navigation/native';
import HTMLView from 'react-native-htmlview';

interface MenstruationLayoutProps {
  title: string;
  sectionTitle: string;
  mainImage: any;
  description: string;
  children: React.ReactNode;
  scrollViewRef?: React.RefObject<ScrollView>;
}

const MenstruationLayout = ({ 
  title,
  sectionTitle,
  mainImage,
  description,
  children,
  scrollViewRef 
}: MenstruationLayoutProps) => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <StatusBar 
        backgroundColor="#ffffff"
        barStyle="dark-content"
      />
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Pressable 
            onPress={() => navigation.goBack()} 
            style={styles.backButton}
            hitSlop={8}
          >
            <Icon 
              path={IconPaths.back}
              size={28}
              color={Colors.light.primary}
            />
          </Pressable>
          <Text style={styles.headerTitle}>{title}</Text>
        </View>
        <Pressable 
          style={styles.bookmarkContainer}
          hitSlop={8}
        >
          <Icon 
            path={IconPaths.bookmark}
            size={28}
            color={Colors.light.primary}
          />
        </Pressable>
      </View>

      <ScrollView 
        ref={scrollViewRef}
        style={styles.scrollContainer}
      >
        <View style={styles.contentContainer}>
          <Text style={styles.sectionTitle}>{sectionTitle}</Text>
          <Image 
            source={mainImage}
            style={styles.mainImage}
          />
          <HTMLView
            value={`<div>${description}</div>`}
            stylesheet={{
              div: {
                fontSize: 16,
                lineHeight: 24,
                color: '#333333',
                paddingHorizontal: 16,
                marginBottom: 24,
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
          {children}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1.5,
    borderBottomColor: 'rgba(0, 0, 0, 0.15)',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  
  headerTitle: {
    fontSize: 16,
    fontFamily: 'System',
    color: '#4A3880',
  },
  bookmarkContainer: {
    padding: 0,
  },
  scrollContainer: {
    flex: 1,
  },
  contentContainer: {
    paddingVertical: 16,
  },
  mainImage: {
    width: '100%',
    height: 200,
    resizeMode: 'contain',
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'System',
    color: '#000',
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  backButton: {
    padding: 4,
  },
});

export default MenstruationLayout; 