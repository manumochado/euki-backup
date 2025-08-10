import React, { useContext } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Image,
  Pressable,
  Platform,
  StatusBar,
} from 'react-native';
import { Text } from '@/components/ui/CustomText';
import Colors from '@/lib/constants/Colors';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppRootShema } from '@/schemas/appRouterShemas';
import { Icon } from '@/components/icons/Icon';
import { IconPaths } from '@/constants/iconPaths';
import { contraceptionData, ContraceptionKeys } from '@/data/contraception/contraceptionData';
import { LocalizationContext } from '@/components/ui/Translations';
import { getTranslation } from '@/utils/translations';
import { HeaderWithBookmark } from '@/components/ui/HeaderWithBookmark';
import { useRoute } from '@react-navigation/native';
import { getImageRequire } from '@/utils/imageMapper';
import { HtmlRender } from '@/components/ui/HtmlReader';

interface SubSection {
  id: number;
  title: ContraceptionKeys;
  content: ContraceptionKeys | ContraceptionKeys[];
  isExpandable: boolean;
  image?: {
    source: any;
    caption: ContraceptionKeys;
  };
  details?: {
    headerTitle?: ContraceptionKeys;
    sectionTitle?: ContraceptionKeys;
    image?: any;
    description?: ContraceptionKeys;
    subSections?: SubSection[];
    items?: Array<{
      id: number;
      title: ContraceptionKeys;
      image: any;
    }>;
  };
}

interface Section {
  id: number;
  title: ContraceptionKeys;
  content: Array<Record<string, never>>;
  route?: keyof AppRootShema;
  details?: {
    title?: ContraceptionKeys;
    sectionTitle?: ContraceptionKeys;
    headerTitle?: ContraceptionKeys;
    image?: any;
    description?: ContraceptionKeys;
    showDescription?: boolean;
    source?: ContraceptionKeys;
    route?: keyof AppRootShema;
    subSections?: SubSection[];
    links?: Array<{
      id: number;
      title: ContraceptionKeys;
      route: string;
    }>;
    resources?: Array<{
      id: number;
      title: ContraceptionKeys;
      links: Array<{
        text: string;
        url: string;
      }>;
    }>;
    products?: Array<{
      id: number;
      title: ContraceptionKeys;
      image: any;
      details?: {
        subSections?: SubSection[];
        description?: ContraceptionKeys;
        source?: ContraceptionKeys;
        route?: string;
      };
    }>;
  };
}

const BACKGROUND_COLOR = 'black';

const ContraceptionPage: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<AppRootShema>>();
  const { translations } = useContext(LocalizationContext);
  const route = useRoute();
  const routeParams = route.params as any;
  const fromBookmark = routeParams?.fromBookmark;

  const handleSectionPress = (sectionId: number) => {
    const section = contraceptionData.sections.find(s => s.id === sectionId);
    if (!section || !section.route) return;

    if (sectionId === 4) { 
      navigation.navigate('ScreenInfo', {
        headerTitle: 'preparing_for_clinic',
        backTitle: 'contraception',
        mainImage: '@/assets/images/contraceptionIcon.png',
        items: [
          {
            id: 1,
            title: 'prepare_clinic_heading_1',
            content: 'prepare_clinic_content_1',
            isExpandable: true
          },
          {
            id: 2,
            title: 'prepare_clinic_heading_2',
            content: 'prepare_clinic_content_2',
            isExpandable: true
          },
          {
            id: 3,
            title: 'prepare_clinic_heading_3',
            content: 'prepare_clinic_content_3',
            isExpandable: true
          }
        ]
      });
      return;
    }

    if (sectionId === 5) { 
      navigation.navigate('ScreenInfo', {
        headerTitle: 'talking_contraception_title',
        backTitle: 'contraception',
        mainImage: '@/assets/images/contraceptionIcon.png',
        description: 'talking_contraception_content',
        links: [
          {
            text: 'Bedsider',
            url: 'https://www.bedsider.org/features/311-not-awkward-5-tips-for-talking-to-anyone-about-sex-and-birth-control?show_locale_unavailable=true'
          },
          {
            text: 'Your Life',
            url: 'https://www.your-life.com/en/your-questions/lets-talk-about-it'
          },
          {
            text: 'Planned Parenthood',
            url: 'https://www.plannedparenthood.org/learn/teens/stds-birth-control-pregnancy/how-do-i-talk-my-parents-about-birth-control-and-stds'
          }
        ]
      });
      return;
    }

    if (sectionId === 6) { // Coerción
      navigation.navigate('ScreenInfo', {
        headerTitle: 'coercion_title',
        backTitle: 'contraception',
        mainImage: '@/assets/images/contraceptionIcon.png',
        description: 'coercion_content',

      });
      return;
    }

    if (sectionId === 7) { 
      navigation.navigate('ScreenInfo', {
        headerTitle: 'what_if_no_method_works',
        backTitle: 'contraception',
        mainImage: '@/assets/images/contraceptionIcon.png',
        description: 'what_if_no_method_works_content',
      });
      return;
    }

    if (sectionId === 8) { 
      navigation.navigate('ScreenInfo', {
        headerTitle: 'resources',
        backTitle: 'contraception',
        mainImage: '@/assets/images/contraceptionIcon.png',
        description: 'contraception_resources_content',
        links: [
          {
            text: 'Bedsider',
            url: 'https://www.bedsider.org/es'
          },
          {
            text: 'Planned Parenthood',
            url: 'https://www.plannedparenthood.org/'
          },
          {
            text: 'Scarleteen',
            url: 'https://www.scarleteen.com/article/sexual_health/birth_control_bingo'
          },
          {
            text: 'Free the Pill',
            url: 'https://freethepill.org/resources/where-can-i-get-birth-control-pills-online'
          }
        ]
      });
      return;
    }

    if (sectionId === 3) {
      navigation.navigate('ContraceptionSection', {
        type: 'unprotected_sex'
      });
      return;
    }

    if (section.details?.subSections) {
      navigation.navigate('SectionDetail', {
        headerTitle: section.details.headerTitle || section.title,
        backTitle: section.title,
        mainImage: section.details.image,
        items: section.details.subSections.map(subsection => ({
          id: subsection.id,
          title: subsection.title,
          isExpandable: subsection.isExpandable,
          content: subsection.content,
          ...(subsection.details && {
            route: 'SectionDetail',
            routeParams: {
              headerTitle: subsection.details.headerTitle || subsection.title,
              backTitle: subsection.title,
              mainImage: subsection.details.image,
              items: subsection.details.subSections?.map(sub => ({
                id: sub.id,
                title: sub.title,
                isExpandable: sub.isExpandable,
                content: sub.content
              })) || []
            }
          })
        }))
      });
    } else {
      const route = section.route as keyof typeof navigation.navigate;
      navigation.navigate(route);
    }
  };

  const isValidRoute = (route: keyof AppRootShema): route is keyof AppRootShema => {
    return Object.keys(navigation.getState().routeNames).includes(route);
  };


  return (
    
    <View style={styles.container}>
      <StatusBar
        backgroundColor={Platform.OS === 'android' ? BACKGROUND_COLOR : 'white'}
        barStyle={Platform.OS === 'android' ? 'light-content' : 'dark-content'}
      />
      <HeaderWithBookmark
        title={getTranslation(translations, routeParams?.backTitle ? 'back_button' : 'nav_info')}
        bookmarkData={{
          title: contraceptionData.headerTitle,
          description: contraceptionData.introduction.text,
          route: 'Contraception',
          params: {
            headerTitle: contraceptionData.headerTitle,
            title: contraceptionData.title,
            introduction: contraceptionData.introduction,
            sections: contraceptionData.sections
          }
        }}
      />
      

      <ScrollView 
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollContentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.contentContainer}>
          <Text style={styles.title}>
            {getTranslation(translations, contraceptionData.title)}
          </Text>

          <View style={styles.imageContainer}>
            <Image
              source={getImageRequire(contraceptionData.introduction.image)}
              style={styles.headerImage}
            />
          </View>

          <HtmlRender
            style={styles.introText}
            htmlText={getTranslation(translations, contraceptionData.introduction.text)}
          />
          {contraceptionData.subheader && (
            <HtmlRender
              style={styles.subheader}
              htmlText={getTranslation(translations, contraceptionData.subheader)}
            />
          )}

          <View style={styles.sectionsContainer}>
            {contraceptionData.sections.map((section) => (
              <Pressable
                key={section.id}
                style={styles.sectionButton}
                onPress={() => handleSectionPress(section.id)}
              >
                <Text style={styles.sectionTitle}>
                  {getTranslation(translations, section.title)}
                </Text>
                <Icon
                  path={IconPaths.next}
                  size={20}
                  color="#4A3880"
                />
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f6f6',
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
  bookmarkContainer: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContainer: {
    flex: 1,
    backgroundColor: '#F3F6F6',
  },
  scrollContentContainer: {
    flexGrow: 1,
    paddingBottom: 80,
  },
  contentContainer: {
    backgroundColor: '#f3f6f6',
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontFamily: 'SFProText-Regular',
    fontWeight: '400',
    lineHeight: 30,
    color: '#000000',
  },
  headerImage: {
    width: 166,
    height: 200,
    resizeMode: 'contain',
    marginTop: 25,
    marginBottom: 16,
  },
  introText: {
    fontSize: 16,
    fontFamily: 'SFProText-Regular',
    lineHeight: 24,
    color: '#333',
    marginBottom: 16,
  },
  subheader: {
    fontSize: 15,
    fontFamily: 'SFProText-Regular',
    lineHeight: 20,
    color: '#333',
    marginBottom: 24,
  },
  sectionsContainer: {
    backgroundColor: 'white',
    borderRadius: 8,
    overflow: 'hidden',
    marginHorizontal: -25,
    borderTopWidth: 0.5,
    borderTopColor: '#000000',
  },
  sectionButton: {
    height: 80,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 24,
    backgroundColor: 'white',
    borderBottomWidth: 0.5,
    borderBottomColor: '#000000',
  },
  sectionTitle: {
    fontFamily: 'SFProText-Regular',
    fontWeight: '500',
    fontSize: 16,
    lineHeight: 24,
    color: '#45369d',
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 12,
  },
});

export default ContraceptionPage; 