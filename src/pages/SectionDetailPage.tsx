import React, { useContext, useState } from 'react';
import { View, ScrollView, StyleSheet, Image, Pressable, Platform, StatusBar } from 'react-native';
import { LocalizationContext } from '@/components/ui/Translations';
import { getTranslation } from '@/utils/translations';
import { useRoute, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppRootShema } from '@/schemas/appRouterShemas';
import { Text } from '@/components/ui/CustomText';
import { Icon } from '@/components/icons/Icon';
import { IconPaths } from '@/constants/iconPaths';
import Colors from '@/lib/constants/Colors';
import ExpandableItem from '@/components/ui/ExpandableItem';
import NavigableItem from '@/components/ui/NavigableItem';

const BACKGROUND_COLOR = '#ffffff';

interface SectionItem {
  id: number;
  title: string;
  isExpandable: boolean;
  content?: string;
  route?: keyof AppRootShema;
  routeParams?: {
    headerTitle: string;
    backTitle: string;
    mainImage: any;
    description?: string;
    items: SectionItem[];
  };
}

interface SectionData {
  headerTitle: string;
  backTitle: string;
  mainImage: any;
  description?: string;
  items: SectionItem[];
}

const SectionDetailPage = () => {
  const { translations } = useContext(LocalizationContext);
  const route = useRoute();
  const navigation = useNavigation<NativeStackNavigationProp<AppRootShema>>();
  const [expandedItemId, setExpandedItemId] = useState<number | null>(null);

  const data = route.params as SectionData;

  const formatTextWithBullets = (text: string) => {
    return text.split('\n').map((line, index) => {
      if (line.trim().startsWith('-')) {
        return (
          <View key={index} style={styles.bulletItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>{line.trim().substring(1).trim()}</Text>
          </View>
        );
      }
      return (
        <Text key={index} style={styles.paragraphText}>
          {line}
        </Text>
      );
    });
  };

  const handleItemPress = (item: SectionItem) => {
    if (data.headerTitle === 'concerned_sti_hiv') {
      navigation.push('SectionDetail', {
        headerTitle: data.headerTitle,
        backTitle: item.title,
        mainImage: data.mainImage,
        description: item.content || '',
        items: []
      });
    } else if (item.routeParams) {
      navigation.push('SectionDetail', {
        headerTitle: item.routeParams.headerTitle,
        backTitle: item.routeParams.backTitle,
        mainImage: item.routeParams.mainImage,
        description: item.routeParams.description,
        items: item.routeParams.items.map(subItem => ({
          ...subItem,
          isExpandable: true
        }))
      });
    } else if (item.isExpandable) {
      setExpandedItemId(expandedItemId === item.id ? null : item.id);
    }
  };

  const renderItem = (item: SectionItem) => {
    const isSTISection = data.headerTitle === 'concerned_sti_hiv';
    const shouldBeNavigable = isSTISection || item.routeParams;

    if (shouldBeNavigable) {
      return (
        <NavigableItem
          key={item.id}
          title={getTranslation(translations, item.title)}
          onPress={() => handleItemPress(item)}
        />
      );
    }

    return (
      <ExpandableItem
        key={item.id}
        title={getTranslation(translations, item.title)}
        content={item.content || ''}
        isExpanded={expandedItemId === item.id}
        onPress={() => handleItemPress(item)}
        formatContent={formatTextWithBullets}
      />
    );
  };

  console.log(data.headerTitle);
  console.log(data.backTitle);
  console.log(data.mainImage);
  console.log(data.description);
  console.log(data.items);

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
            {getTranslation(translations, data.headerTitle)}
          </Text>
        </View>
      </View>

      <ScrollView>
        <View style={styles.content}>
          <Text style={styles.title}>
            {getTranslation(translations, data.backTitle)}
          </Text>

          <Image 
            source={data.mainImage}
            style={styles.mainImage}
          />
          
          {data.description && (
            <View style={styles.description}>
              {formatTextWithBullets(getTranslation(translations, data.description))}
            </View>
          )}

          <View style={styles.list}>
            {data.items.map(renderItem)}
          </View>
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
  list: {
    marginHorizontal: -16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.15)',
    backgroundColor: '#fff',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    minHeight: 72,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.15)',
    backgroundColor: '#fff',
  },
  itemContent: {
    flex: 1,
    justifyContent: 'center',
  },
  itemTitle: {
    fontSize: 16,
    color: '#4A3880',
    marginRight: 16,
    lineHeight: 20,
  },
  description: {
    marginBottom: 24,
    paddingHorizontal: 0
  },
  paragraphText: {
    fontSize: 15,
    color: '#333333',
    lineHeight: 24,
    marginBottom: 12,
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
    fontSize: 15,
    color: '#333333',
    lineHeight: 24,
  },
  icon: {
    transform: [{ rotate: '0deg' }],
  },
  iconExpanded: {
    transform: [{ rotate: '180deg' }],
  },
  expandedContent: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.15)',
  },
});

export default SectionDetailPage; 