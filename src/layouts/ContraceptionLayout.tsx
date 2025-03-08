import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Image,
  Pressable,
  StatusBar,
  StyleProp,
  TextStyle,
} from 'react-native';
import { Text } from '@/components/ui/CustomText';
import { Icon } from '@/components/icons/Icon';
import { IconPaths } from '@/constants/iconPaths';
import Colors from '@/lib/constants/Colors';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppRootShema } from '@/schemas/appRouterShemas';

interface ContraceptionLayoutProps {
  title: string;
  sectionTitle: string;
  mainImage?: any;
  description?: React.ReactNode;
  subheader?: string;
  children?: React.ReactNode;
  descriptionStyle?: StyleProp<TextStyle>;
  scrollViewRef?: React.RefObject<ScrollView>;
}

const ContraceptionLayout = ({ 
  title,
  sectionTitle,
  mainImage,
  description,
  subheader,
  children,
  descriptionStyle,
  scrollViewRef 
}: ContraceptionLayoutProps) => {
  const navigation = useNavigation<NativeStackNavigationProp<AppRootShema>>();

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
          {mainImage && (
            <Image 
              source={mainImage}
              style={styles.mainImage}
            />
          )}
          {description && (
            <Text style={[styles.description, descriptionStyle]}>
              {description}
            </Text>
          )}
          {subheader && (
            <Text style={styles.subheader}>
              {subheader}
            </Text>
          )}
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
  subheader: {
    fontSize: 15,
    fontFamily: 'System',
    lineHeight: 20,
    color: '#333',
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

export default ContraceptionLayout; 