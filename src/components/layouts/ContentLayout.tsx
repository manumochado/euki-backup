import React from 'react';
import { View, ScrollView, StyleSheet, Image, Pressable, Platform, StatusBar } from 'react-native';
import { Text } from '@/components/ui/CustomText';
import { Icon } from '@/components/icons/Icon';
import { IconPaths } from '@/constants/iconPaths';
import Colors from '@/lib/constants/Colors';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppRootShema } from '@/schemas/appRouterShemas';
import ExpandableItemList from '@/components/ui/ExpandableItemList';
import NavigableItemList from '@/components/ui/NavigableItemList';

const BACKGROUND_COLOR = '#ffffff';

interface ContentLayoutProps {
  headerTitle: string;
  title: string;
  mainImage?: any;
  description?: string;
  type: 'basic' | 'expandable' | 'mixed';
  sections?: Array<{
    id: number;
    title: string;
    content: string;
  }>;
  items?: Array<{
    id: number;
    title: string;
    route: keyof AppRootShema;
    params?: Record<string, any>;
  }>;
  formatContent?: (text: string) => React.ReactNode;
}

const ContentLayout = ({
  headerTitle,
  title,
  mainImage,
  description,
  type,
  sections,
  items,
  formatContent
}: ContentLayoutProps) => {
  const navigation = useNavigation<NativeStackNavigationProp<AppRootShema>>();

  const renderContent = () => {
    switch (type) {
      case 'expandable':
        return sections ? <ExpandableItemList sections={sections} formatContent={formatContent} name={'ContentLayout'} /> : null;
      case 'mixed':
        return items ? <NavigableItemList sections={items} /> : null;
      case 'basic':
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar 
        backgroundColor={BACKGROUND_COLOR}
        barStyle="dark-content"
      />
      <View style={Platform.OS === 'ios' ? styles.headerIos : styles.headerAndroid}>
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
          <Text style={styles.headerTitle}>
            {headerTitle}
          </Text>
        </View>
      </View>

      <ScrollView>
        <View style={styles.content}>
          <Text style={styles.title}>
            {title}
          </Text>

          {mainImage && (
            <Image 
              source={mainImage}
              style={styles.mainImage}
            />
          )}
          
          {description && (
            <View style={styles.description}>
              {formatContent ? formatContent(description) : (
                <Text style={styles.descriptionText}>{description}</Text>
              )}
            </View>
          )}

          {renderContent()}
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
  headerAndroid: {
    paddingTop: 35,
    height: 80,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    backgroundColor: BACKGROUND_COLOR,
    borderBottomWidth: 1.5,
    borderBottomColor: 'rgba(0, 0, 0, 0.15)',
  },
  headerIos: {
    height: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    backgroundColor: BACKGROUND_COLOR,
    borderBottomWidth: 1.5,
    borderBottomColor: 'rgba(0, 0, 0, 0.15)',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  headerTitle: {
    fontSize: 17,
    fontFamily: 'System',
    color: '#000000',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 16
  },
  title: {
    fontSize: 18,
    fontFamily: 'System',
    color: '#000000',
    marginBottom: 16,
  },
  mainImage: {
    width: '100%',
    height: 180,
    resizeMode: 'contain',
    marginVertical: 16,
  },
  description: {
    marginBottom: 24,
    paddingHorizontal: 0
  },
  descriptionText: {
    fontSize: 15,
    color: '#333333',
    lineHeight: 24,
  }
});

export default ContentLayout; 