import React, { useContext } from 'react';
import { View, ScrollView, StyleSheet, Image, Platform, StatusBar } from 'react-native';
import { Text } from '@/components/ui/CustomText';
import Colors from '@/lib/constants/Colors';
import { LocalizationContext } from '@/components/ui/Translations';
import { contraceptionData } from '@/data/contraception/contraceptionData';
import { getTranslation } from '@/utils/translations';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppRootShema } from '@/schemas/appRouterShemas';
import NavigableItemList from '@/components/ui/NavigableItemList';
import { HeaderWithBookmark } from '@/components/ui/HeaderWithBookmark';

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
        route: subsection.id === 3 || subsection.id === 4 ? 'ScreenInfo'  : 'SectionDetail' as keyof AppRootShema,
        params: subsection.id === 3 ? {
          headerTitle: 'info_section_pregnancy',
          backTitle: 'back_button',
          mainImage: require('@/assets/images/pregnancyIcon.png'),
          description: 'pregnancy_options_content',
          items: [
            {
              id: 1,
              title: 'pregnancy_parenting',
              isExpandable: false,
              route: 'ScreenInfo',
              routeParams: {
                headerTitle: 'pregnancy_parenting',
                backTitle: 'info_section_pregnancy',
                mainImage: require('@/assets/images/pregnancyIcon.png'),
                description: 'pregnancy_parenting_content',
                links: [
                  {
                    text: 'National Parenting Center',
                    url: 'https://nationalparentingcenter.com/'
                  },
                  {
                    text: 'National Parent Helpline',
                    url: 'http://www.nationalparenthelpline.org/cgi-sys/suspendedpage.cgi'
                  },
                  {
                    text: 'Strong Families Network',
                    url: 'https://forwardtogether.org/programs/strong-families-network/'
                  },
                ]
              }
            },
            {
              id: 2,
              title: 'pregnancy_adoption',
              isExpandable: false,
              route: 'ScreenInfo',
              routeParams: {
                headerTitle: 'pregnancy_adoption',
                backTitle: 'info_section_pregnancy',
                mainImage: require('@/assets/images/pregnancyIcon.png'),
                description: 'pregnancy_adoption_content',
                links: [
                  {
                    text: 'Adoption Connection',
                    url: 'https://adoptionconnection.jfcs.org/'
                  },
                  {
                    text: 'Friends in Adoption',
                    url: 'https://www.friendsinadoption.org/'
                  },
                  {
                    text: 'Pact: An Adoption Alliance',
                    url: 'https://pactadopt.org/'
                  },
                  {
                    text: 'Open Adoption & Family Services',
                    url: 'https://openadopt.org/'
                  },
                  {
                    text: 'Adoptions Together',
                    url: 'https://pathsforfamilies.org/'
                  },
                  {
                    text: 'Choice Network',
                    url: 'https://justchoice.org/'
                  },
                  {
                    text: 'aquí',
                    url: 'https://adoptionconnection.jfcs.org/adoption-stories/'
                  },
                ]
              }
            },
            {
              id: 3,
              title: 'pregnancy_abortion',
              isExpandable: false,
              route: 'ScreenInfo',
              routeParams: {
                headerTitle: 'pregnancy_abortion',
                backTitle: 'info_section_pregnancy',
                mainImage: require('@/assets/images/pregnancyIcon.png'),
                description: 'pregnancy_abortion_content'
              }
            },
            {
              id: 4,
              title: 'pregnancy_im_unsure',
              isExpandable: false,
              route: 'ScreenInfo',
              routeParams: {
                headerTitle: 'pregnancy_im_unsure',
                backTitle: 'info_section_pregnancy',
                mainImage: require('@/assets/images/pregnancyIcon.png'),
                description: 'pregnancy_im_unsure_content',
                links: [
                  {
                    text: 'Pregnancy Options Workbook',
                    url: 'https://www.pregnancyoptions.info/'
                  },
                  {
                    text: 'A Guide to Making the Right Decision for You',
                    url: 'https://5aa1b2xfmfh2e2mk03kk8rsx-wpengine.netdna-ssl.com/wp-content/uploads/pregnancy_guide_english.pdf'
                  },
                ]
              }
            },
            {
              id: 5,
              title: 'pregnancy_more_info',
              isExpandable: false,
              route: 'ScreenInfo',
              routeParams: {
                headerTitle: 'pregnancy_more_info',
                backTitle: 'info_section_pregnancy',
                mainImage: require('@/assets/images/pregnancyIcon.png'),
                description: 'pregnancy_more_info_content',
              }
            }
          ]
        } : subsection.id === 4 ? {
          headerTitle: 'prepare_clinic_visit',
          backTitle: 'prepare_clinic_visit',
          mainImage: require('@/assets/images/contraceptionIcon.png'),
          items: [
            {
              id: 1,
              title: 'prepare_clinic_heading_1',
              route: 'ScreenInfo',
              params: {
                headerTitle: 'prepare_clinic_heading_1',
                backTitle: 'prepare_clinic_visit',
                mainImage: require('@/assets/images/contraceptionIcon.png'),
                items: [
                  {
                    id: 1,
                    title: 'prepare_clinic_heading_1',
                    isExpandable: true,
                    content: 'prepare_clinic_content_1'
                  },
                  {
                    id: 2,
                    title: 'prepare_clinic_heading_2',
                    isExpandable: true,
                    content: 'prepare_clinic_content_2'
                  },
                  {
                    id: 3,
                    title: 'prepare_clinic_heading_3',
                    isExpandable: true,
                    content: 'prepare_clinic_content_3'
                  }
                ]
              }
            }
          ]
        } : {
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
              route: 'ScreenInfo' as keyof AppRootShema,
              routeParams: {
                headerTitle: 'preventing_sti',
                backTitle: 'back_button',
                mainImage: require('@/assets/images/stisIcon.png'),
                description: 'preventing_sti_content',
                source: 'Centers for Disease Control',
              }
            },
            
            {
              id: 3,
              title: 'getting_tested',
              isExpandable: false,
              route: 'ScreenInfo' as keyof AppRootShema,
              routeParams: {
                headerTitle: 'getting_tested',
                backTitle: 'back_button',
                mainImage: require('@/assets/images/stisIcon.png'),
                description: 'getting_tested_content',
                links: [
                  {
                    text: 'el sitio web de CDC',
                    url: 'https://www.cdc.gov/std/healthcomm/fact_sheets.htm'
                  },
                  {
                    text: 'Completa este simple test de Planned Parenthood',
                    url: 'https://tools.plannedparenthood.org/std/intro'
                  },
                  {
                    text: 'the CDC website',
                    url: 'https://www.cdc.gov/std/healthcomm/fact_sheets.htm'
                  },
                  {
                    text: 'Take this simple quiz from Planned Parenthood',
                    url: 'https://www.aafp.org/afp/2004/0201/p1099.html'
                  },
                  
                ]
              }
            },
            {
              id: 4,
              title: 'talking_to_partner',
              isExpandable: false,
              route: 'ScreenInfo' as keyof AppRootShema,
              routeParams: {
                headerTitle: 'talking_to_partner',
                backTitle: 'back_button',
                mainImage: require('@/assets/images/stisIcon.png'),
                description: 'talking_to_partner_content',
                source: 'Get Yourself Tested Campaign'
              }
            },
            {
              id: 5,
              title: 'stis_faqs',
              isExpandable: false,
              route: 'ScreenInfo' as keyof AppRootShema,
              routeParams: {
                headerTitle: 'stis_faqs',
                backTitle: 'back_button',
                mainImage: require('@/assets/images/stisIcon.png'),
                description: 'stis_faqs_content',
                items: [
                  {
                    id: 1,
                    title: 'stis_faq_question_1',
                    content: 'stis_faq_answer_1',
                    isExpandable: true
                  },
                  {
                    id: 2,
                    title: 'stis_faq_question_2',
                    content: 'stis_faq_answer_2',
                    isExpandable: true
                  },
                  {
                    id: 3,
                    title: 'stis_faq_question_3',
                    content: 'stis_faq_answer_3',
                    isExpandable: true
                  },
                  {
                    id: 4,
                    title: 'stis_faq_question_4',
                    content: 'stis_faq_answer_4',
                    isExpandable: true
                  }
                ]
              }
            },
            {
              id: 6,
              title: 'sexuality_resources',
              isExpandable: false,
              route: 'ScreenInfo' as keyof AppRootShema,
              routeParams: {
                headerTitle: 'sexuality_resources',
                backTitle: 'back_button',
                mainImage: require('@/assets/images/stisIcon.png'),
                description: 'resources_content',
                links: [
                  {
                    text: 'Center for Disease Control',
                    url: 'https://www.cdc.gov/std/healthcomm/fact_sheets.htm'
                  },
                  {
                    text: 'Planned Parenthood',
                    url: 'https://www.plannedparenthood.org/learn/stds-hiv-safer-sex'
                  },
                  {
                    text: 'Before Play',
                    url: 'https://vermilion.com/work/'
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
      <HeaderWithBookmark 
        title={getTranslation(translations, 'back_button')}
        bookmarkData={{
          title: data.title,
          description: getTranslation(translations, data.title),
          route: 'ContraceptionSection',
          params: {
            type,
            headerTitle: data.headerTitle,
            mainImage: data.mainImage,
            items: data.items
          }
        }}
      />

      <ScrollView>
        <View style={styles.content}>
          <Text style={styles.title}>
            {getTranslation(translations, data.title)}
          </Text>

          {data.mainImage && (
            <View style={styles.imageContainer}>
              <Image 
                source={data.mainImage}
                style={styles.mainImage}
              />
            </View>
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
  content: {
    padding: 16
  },
  title: {
    fontSize: 18,
    fontFamily: 'System',
    color: '#000000',
    marginBottom: 16,
  },
  imageContainer: {
    alignItems: 'center',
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