import React, { useContext } from 'react';
import { View, ScrollView, StyleSheet, Image, Pressable, Platform, StatusBar, Dimensions } from 'react-native';
import { Text } from '@/components/ui/CustomText';
import { Icon } from '@/components/icons/Icon';
import { IconPaths } from '@/constants/iconPaths';
import Colors from '@/lib/constants/Colors';
import { LocalizationContext } from '@/components/ui/Translations';
import { getTranslation } from '@/utils/translations';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppRootShema } from '@/schemas/appRouterShemas';

const BACKGROUND_COLOR = '#ffffff';
const windowWidth = Dimensions.get('window').width;
const cardWidth = (windowWidth - 48) / 2;

type Props = NativeStackScreenProps<AppRootShema, 'STIGrid'>;

const stiList = [
  {
    id: 1,
    title: 'bacterial_vaginosis',
    image: require('@/assets/images/icon_bacterial_infection.png'),
    route: 'SectionDetail',
    routeParams: {
      headerTitle: 'bacterial_vaginosis',
      backTitle: 'sti_short_info',
      mainImage: require('@/assets/images/icon_bacterial_infection.png'),
      items: [
        {
          id: 1,
          title: 'what_is_it',
          isExpandable: true,
          content: 'bacterial_vaginosis_content_1'
        },
        {
          id: 2,
          title: 'how_do_you_get_it',
          isExpandable: true,
          content: 'bacterial_vaginosis_content_2'
        },
        {
          id: 3,
          title: 'what_are_the_symptoms',
          isExpandable: true,
          content: 'bacterial_vaginosis_content_3'
        },
        {
          id: 4,
          title: 'how_can_you_prevent_it',
          isExpandable: true,
          content: 'bacterial_vaginosis_content_4'
        },
        {
          id: 5,
          title: 'how_do_you_treat_it',
          isExpandable: true,
          content: 'bacterial_vaginosis_content_5'
        }
      ]
    }
  },
  {
    id: 2,
    title: 'chlamydia',
    image: require('@/assets/images/icon_chlamydia.png'),
    route: 'SectionDetail',
    routeParams: {
      headerTitle: 'chlamydia',
      backTitle: 'sti_short_info',
      mainImage: require('@/assets/images/icon_chlamydia.png'),
      items: [
        {
          id: 1,
          title: 'what_is_it',
          isExpandable: true,
          content: 'chlamydia_content_1'
        },
        {
          id: 2,
          title: 'how_do_you_get_it',
          isExpandable: true,
          content: 'chlamydia_content_2'
        },
        {
          id: 3,
          title: 'what_are_the_symptoms',
          isExpandable: true,
          content: 'chlamydia_content_3'
        },
        {
          id: 4,
          title: 'how_can_you_prevent_it',
          isExpandable: true,
          content: 'chlamydia_content_4'
        },
        {
          id: 5,
          title: 'how_do_you_treat_it',
          isExpandable: true,
          content: 'chlamydia_content_5'
        }
      ]
    }
  },
  {
    id: 3,
    title: 'herpes',
    image: require('@/assets/images/icon_herpes.png'),
    route: 'SectionDetail',
    routeParams: {
      headerTitle: 'herpes',
      backTitle: 'sti_short_info',
      mainImage: require('@/assets/images/icon_herpes.png'),
      items: [
        {
          id: 1,
          title: 'what_is_it',
          isExpandable: true,
          content: 'herpes_content_1'
        },
        {
          id: 2,
          title: 'how_do_you_get_it',
          isExpandable: true,
          content: 'herpes_content_2'
        },
        {
          id: 3,
          title: 'what_are_the_symptoms',
          isExpandable: true,
          content: 'herpes_content_3'
        },
        {
          id: 4,
          title: 'how_can_you_prevent_it',
          isExpandable: true,
          content: 'herpes_content_4'
        },
        {
          id: 5,
          title: 'how_do_you_treat_it',
          isExpandable: true,
          content: 'herpes_content_5'
        }
      ]
    }
  },
  {
    id: 4,
    title: 'gonorrhea',
    image: require('@/assets/images/icon_gonorrhea.png'),
    route: 'SectionDetail',
    routeParams: {
      headerTitle: 'gonorrhea',
      backTitle: 'sti_short_info',
      mainImage: require('@/assets/images/icon_gonorrhea.png'),
      items: [
        {
          id: 1,
          title: 'what_is_it',
          isExpandable: true,
          content: 'gonorrhea_content_1'
        },
        {
          id: 2,
          title: 'how_do_you_get_it',
          isExpandable: true,
          content: 'gonorrhea_content_2'
        },
        {
          id: 3,
          title: 'what_are_the_symptoms',
          isExpandable: true,
          content: 'gonorrhea_content_3'
        },
        {
          id: 4,
          title: 'how_can_you_prevent_it',
          isExpandable: true,
          content: 'gonorrhea_content_4'
        },
        {
          id: 5,
          title: 'how_do_you_treat_it',
          isExpandable: true,
          content: 'gonorrhea_content_5'
        }
      ]
    }
  },
  {
    id: 5,
    title: 'hiv_aids',
    image: require('@/assets/images/icon_hiv_aids.png'),
    route: 'SectionDetail',
    routeParams: {
      headerTitle: 'hiv_aids',
      backTitle: 'sti_short_info',
      mainImage: require('@/assets/images/icon_hiv_aids.png'),
      items: [
        {
          id: 1,
          title: 'what_is_it',
          isExpandable: true,
          content: 'hiv_aids_content_1'
        },
        {
          id: 2,
          title: 'how_do_you_get_it',
          isExpandable: true,
          content: 'hiv_aids_content_2'
        },
        {
          id: 3,
          title: 'what_are_the_symptoms',
          isExpandable: true,
          content: 'hiv_aids_content_3'
        },
        {
          id: 4,
          title: 'how_can_you_prevent_it',
          isExpandable: true,
          content: 'hiv_aids_content_4'
        },
        {
          id: 5,
          title: 'how_do_you_treat_it',
          isExpandable: true,
          content: 'hiv_aids_content_5'
        }
      ]
    }
  },
  {
    id: 6,
    title: 'hpv',
    image: require('@/assets/images/icon_hpv.png'),
    route: 'SectionDetail',
    routeParams: {
      headerTitle: 'hpv',
      backTitle: 'sti_short_info',
      mainImage: require('@/assets/images/icon_hpv.png'),
      items: [
        {
          id: 1,
          title: 'what_is_it',
          isExpandable: true,
          content: 'hpv_content_1'
        },
        {
          id: 2,
          title: 'how_do_you_get_it',
          isExpandable: true,
          content: 'hpv_content_2'
        },
        {
          id: 3,
          title: 'what_are_the_symptoms',
          isExpandable: true,
          content: 'hpv_content_3'
        },
        {
          id: 4,
          title: 'how_can_you_prevent_it',
          isExpandable: true,
          content: 'hpv_content_4'
        },
        {
          id: 5,
          title: 'how_do_you_treat_it',
          isExpandable: true,
          content: 'hpv_content_5'
        }
      ]
    }
  },
  {
    id: 7,
    title: 'syphilis',
    image: require('@/assets/images/icon_syphilis.png'),
    route: 'SectionDetail',
    routeParams: {
      headerTitle: 'syphilis',
      backTitle: 'sti_short_info',
      mainImage: require('@/assets/images/icon_syphilis.png'),
      items: [
        {
          id: 1,
          title: 'what_is_it',
          isExpandable: true,
          content: 'syphilis_content_1'
        },
        {
          id: 2,
          title: 'how_do_you_get_it',
          isExpandable: true,
          content: 'syphilis_content_2'
        },
        {
          id: 3,
          title: 'what_are_the_symptoms',
          isExpandable: true,
          content: 'syphilis_content_3'
        },
        {
          id: 4,
          title: 'how_can_you_prevent_it',
          isExpandable: true,
          content: 'syphilis_content_4'
        },
        {
          id: 5,
          title: 'how_do_you_treat_it',
          isExpandable: true,
          content: 'syphilis_content_5'
        }
      ]
    }
  },
  {
    id: 8,
    title: 'trichomoniasis',
    image: require('@/assets/images/icon_trichomoniasis.png'),
    route: 'SectionDetail',
    routeParams: {
      headerTitle: 'trichomoniasis',
      backTitle: 'sti_short_info',
      mainImage: require('@/assets/images/icon_trichomoniasis.png'),
      items: [
        {
          id: 1,
          title: 'what_is_it',
          isExpandable: true,
          content: 'trichomoniasis_content_1'
        },
        {
          id: 2,
          title: 'how_do_you_get_it',
          isExpandable: true,
          content: 'trichomoniasis_content_2'
        },
        {
          id: 3,
          title: 'what_are_the_symptoms',
          isExpandable: true,
          content: 'trichomoniasis_content_3'
        },
        {
          id: 4,
          title: 'how_can_you_prevent_it',
          isExpandable: true,
          content: 'trichomoniasis_content_4'
        },
        {
          id: 5,
          title: 'how_do_you_treat_it',
          isExpandable: true,
          content: 'trichomoniasis_content_5'
        }
      ]
    }
  }
];

const STIGridPage: React.FC<Props> = ({ navigation }) => {
  const { translations } = useContext(LocalizationContext);

  const handleCardPress = (sti: typeof stiList[0]) => {
    navigation.navigate('STIDetail', {
      title: sti.title,
      content: sti.routeParams.items[0].content,
      mainImage: sti.routeParams.mainImage,
      items: sti.routeParams.items.map((item: any) => ({
        id: item.id,
        title: item.title,
        content: item.content
      }))
    });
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
          <Text style={styles.headerTitle} numberOfLines={1} ellipsizeMode="tail">
            {getTranslation(translations, 'back_button')}
          </Text>
        </View>
        <Pressable 
          style={styles.bookmarkButton}
          hitSlop={8}
        >
          <Icon 
            path={IconPaths.bookmark}
            size={28}
            color={Colors.light.primary}
          />
        </Pressable>
      </View>

      <ScrollView>
        <View style={styles.content}>
          <Text style={styles.title}>
            {getTranslation(translations, 'sti_information')}
          </Text>
          <Image 
            source={require('@/assets/images/stisIcon.png')}
            style={styles.mainImage}
          />
          <View style={styles.grid}>
            {stiList.map((sti) => (
              <Pressable
                key={sti.id}
                style={styles.card}
                onPress={() => handleCardPress(sti)}
              >
                <View style={styles.cardImageContainer}>
                  <Image 
                    source={sti.image}
                    style={styles.cardImage}
                  />
                </View>
                <Text 
                  style={styles.cardTitle}
                  numberOfLines={2}
                  ellipsizeMode="tail"
                >
                  {getTranslation(translations, sti.title)}
                </Text>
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
    flex: 1,
    gap: 2,
  },
  headerTitle: {
    fontSize: 17,
    fontFamily: 'System',
    color: '#000000',
    flex: 1,
    marginRight: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookmarkButton: {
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
    marginBottom: 24,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
  },
  card: {
    width: cardWidth,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    height: 160,
    justifyContent: 'flex-start',
  },
  cardImageContainer: {
    width: '100%',
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  cardImage: {
    width: (cardWidth - 32) * 0.5,
    height: (cardWidth - 32) * 0.5,
    resizeMode: 'contain',
  },
  cardTitle: {
    fontSize: 16,
    color: Colors.light.primary,
    textAlign: 'center',
    fontFamily: 'System',
    width: '100%',
  }
});

export default STIGridPage; 