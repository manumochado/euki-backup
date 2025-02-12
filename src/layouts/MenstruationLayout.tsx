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

interface MenstruationLayoutProps {
  title: string;
  mainImage: any;
  description: string;
  children: React.ReactNode;
}

const MenstruationLayout = ({ 
  title,
  mainImage,
  description,
  children 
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

      <ScrollView style={styles.scrollContainer}>
        <View style={styles.contentContainer}>
          <Image 
            source={mainImage}
            style={styles.mainImage}
          />
          <Text style={styles.description}>{description}</Text>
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
  },
  backButton: {
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 16,
    fontFamily: 'System',
    color: '#4A3880',
  },
  bookmarkContainer: {
    padding: 4,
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
});

export default MenstruationLayout; 