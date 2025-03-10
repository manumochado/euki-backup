import React, { useContext } from 'react';
import { View, ScrollView, StyleSheet, Image, Pressable, Platform, StatusBar } from 'react-native';
import { Text } from '@/components/ui/CustomText';
import { Icon } from '@/components/icons/Icon';
import { IconPaths } from '@/constants/iconPaths';
import Colors from '@/lib/constants/Colors';
import { LocalizationContext } from '@/components/ui/Translations';
import { contraceptionData } from '@/data/contraception/contraceptionData';
import { getTranslation } from '@/utils/translations';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppRootShema } from '@/schemas/appRouterShemas';
import NavigableItemList from '@/components/ui/NavigableItemList';

const BACKGROUND_COLOR = '#ffffff';

type Props = NativeStackScreenProps<AppRootShema, 'ContraceptionSection'>;

const ContraceptionSectionPage: React.FC<Props> = ({ route, navigation }) => {
  const { translations } = useContext(LocalizationContext);
  const { type } = route.params;
  
  const getSectionData = () => {
    const section = contraceptionData.sections.find(s => {
      switch(type) {
        case 'compare_methods':
          return s.id === 1;
        case 'methods_info':
          return s.id === 2;
        case 'unprotected_sex':
          return s.id === 3;
        case 'clinic_visit':
          return s.id === 4;
        case 'talk_about_contraception':
          return s.id === 5;
        case 'coercion':
          return s.id === 6;
        case 'no_method_works':
          return s.id === 7;
        default:
          return false;
      }
    });

    if (!section || !section.details) return null;

    return {
      title: section.title,
      headerTitle: section.title,
      mainImage: section.details.image,
      items: section.details.subSections?.map(subsection => ({
        id: subsection.id,
        title: subsection.title,
        route: 'SectionDetail' as keyof AppRootShema,
        params: {
          headerTitle: subsection.details?.headerTitle || subsection.title,
          backTitle: subsection.title,
          mainImage: subsection.details?.image,
          description: subsection.details?.description,
          items: subsection.id === 1 ? [
            {
              id: 1,
              title: 'what_is_it',
              isExpandable: true,
              content: 'learn_ec_content_1'
            },
            {
              id: 2,
              title: 'what_kinds_are_there',
              isExpandable: true,
              content: 'learn_ec_content_2'
            },
            {
              id: 3,
              title: 'when_use_it',
              isExpandable: true,
              content: 'learn_ec_content_3'
            },
            {
              id: 4,
              title: 'how_does_it_work',
              isExpandable: true,
              content: 'learn_ec_content_4'
            },
            {
              id: 5,
              title: 'positive_negative_effect',
              isExpandable: true,
              content: 'learn_ec_content_5'
            },
            {
              id: 6,
              title: 'how_where_get_it',
              isExpandable: true,
              content: 'learn_ec_content_6'
            },
            {
              id: 7,
              title: 'are_they_safe',
              isExpandable: true,
              content: 'learn_ec_content_7'
            },
            {
              id: 8,
              title: 'who_shouldnt_use_it',
              isExpandable: true,
              content: 'learn_ec_content_8'
            }
          ] : subsection.id === 2 ? [
            {
              id: 1,
              title: 'sti_short_info',
              isExpandable: false,
              route: 'STIGrid' as keyof AppRootShema,
              routeParams: undefined
            },
            {
              id: 2,
              title: 'preventing_sti',
              isExpandable: false,
              route: 'SectionDetail' as keyof AppRootShema,
              routeParams: {
                headerTitle: 'preventing_sti',
                backTitle: 'preventing_sti',
                mainImage: require('@/assets/images/stisIcon.png'),
                items: [
                  {
                    id: 1,
                    title: 'preventing_sti',
                    isExpandable: true,
                    content: 'preventing_sti'
                  }
                ]
              }
            },
            {
              id: 3,
              title: 'getting_tested',
              isExpandable: false,
              route: 'SectionDetail' as keyof AppRootShema,
              routeParams: {
                headerTitle: 'getting_tested',
                backTitle: 'getting_tested',
                mainImage: require('@/assets/images/stisIcon.png'),
                items: [
                  {
                    id: 1,
                    title: 'getting_tested',
                    isExpandable: true,
                    content: 'getting_tested'
                  }
                ]
              }
            },
            {
              id: 4,
              title: 'talking_to_partner',
              isExpandable: false,
              route: 'SectionDetail' as keyof AppRootShema,
              routeParams: {
                headerTitle: 'talking_to_partner',
                backTitle: 'talking_to_partner',
                mainImage: require('@/assets/images/stisIcon.png'),
                items: [
                  {
                    id: 1,
                    title: 'talking_to_partner',
                    isExpandable: true,
                    content: 'talking_to_partner'
                  }
                ]
              }
            },
            {
              id: 5,
              title: 'stis_faqs',
              isExpandable: false,
              route: 'SectionDetail' as keyof AppRootShema,
              routeParams: {
                headerTitle: 'stis_faqs',
                backTitle: 'stis_faqs',
                mainImage: require('@/assets/images/stisIcon.png'),
                items: [
                  {
                    id: 1,
                    title: 'stis_faqs',
                    isExpandable: true,
                    content: 'stis_faqs'
                  }
                ]
              }
            },
            {
              id: 6,
              title: 'sexuality_resources',
              isExpandable: false,
              route: 'SectionDetail' as keyof AppRootShema,
              routeParams: {
                headerTitle: 'sexuality_resources',
                backTitle: 'sexuality_resources',
                mainImage: require('@/assets/images/stisIcon.png'),
                items: [
                  {
                    id: 1,
                    title: 'sexuality_resources',
                    isExpandable: true,
                    content: 'sexuality_resources'
                  }
                ]
              }
            }
          ] : (subsection.details?.subSections || []).map(sub => ({
            id: sub.id,
            title: sub.title,
            isExpandable: sub.isExpandable,
            content: sub.content
          }))
        }
      })) || []
    };
  };

  const data = getSectionData();
  
  if (!data) return null;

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
            {getTranslation(translations, data.title)}
          </Text>

          {data.mainImage && (
            <Image 
              source={data.mainImage}
              style={styles.mainImage}
            />
          )}

          <NavigableItemList sections={data.items.map(item => ({
            ...item,
            title: getTranslation(translations, item.title)
          }))} />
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
  }
});

export default ContraceptionSectionPage; 