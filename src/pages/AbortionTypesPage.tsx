import React, { useContext } from 'react';
import { View, Text, StyleSheet, Image, Pressable, ScrollView } from 'react-native';
import { getTranslation } from '@/utils/translations';
import { LocalizationContext } from '@/components/ui/Translations';
import { HeaderWithBookmark } from '@/components/ui/HeaderWithBookmark';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppRootShema } from '@/schemas/appRouterShemas';

const AbortionTypesPage = () => {
  const { translations } = useContext(LocalizationContext);
  const navigation = useNavigation<NativeStackNavigationProp<AppRootShema>>();
  const route = useRoute();
  const routeParams = route.params as { backTitle?: string };

  console.log(routeParams);

  return (
    <View style={styles.container}>
      <HeaderWithBookmark
        title={getTranslation(translations, routeParams?.backTitle ? routeParams?.backTitle : 'nav_info')}
        bookmarkData={{
          title: 'abortion_types',
          description: 'abortion_types_content',
          route: 'AbortionTypes',
          params: {
            headerTitle: 'abortion_types',
            backTitle: 'nav_info',
            mainImage: '@/assets/images/abortion_sec_1.png',
            description: 'abortion_types_content'
          }
        }}
      />
      <ScrollView
        contentContainerStyle={styles.scrollContentContainer}
        showsVerticalScrollIndicator={false}
        bounces={true}
        alwaysBounceVertical={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.scrollContent}>
          <Text style={styles.title}>{getTranslation(translations, 'abortion_types')}</Text>
          <Image
            source={require('@/assets/images/abortion_sec_1.png')}
            style={styles.mainImage}
          />
          
          <Text style={styles.description}>{getTranslation(translations, 'abortion_types_content')}</Text>
          <View style={styles.cardsContainer}>
            <Pressable style={styles.card} onPress={() => {
              navigation.push('ScreenInfo', {
                headerTitle: 'medication_abortion_101_title',
                backTitle: 'abortion_types',
                mainImage: '@/assets/images/medication_abortion.png',
                description: 'medication_abortion_101_content',
                cards: true,
                items: [
                  {
                    id: 1,
                    title: 'what_pills_look_like',
                    isExpandable: true,
                    content: 'what_pills_look_like_content'
                  },
                  {
                    id: 2,
                    title: 'what_will_be_like',
                    isExpandable: true,
                    content: 'what_to_expect_content'
                  },
                  {
                    id: 3,
                    title: 'when_seek_medical_help',
                    isExpandable: true,
                    content: 'when_seek_care_content'
                  }
                ],
                links: [
                  {
                    text: 'Drugs.com',
                    url: 'https://www.drugs.com/'
                  },
                  {
                    text: 'Women Help Women',
                    url: 'https://abortionpillinfo.org/'
                  },
                  {
                    text: 'Women on Waves',
                    url: 'https://www.womenonwaves.org/'
                  },
                  {
                    text: 'Miscarriage and Abortion hotline',
                    url: 'https://www.naf.org/'
                  },
                  {
                    text: 'Repro Legal Hotline',
                    url: 'https://www.naf.org/'
                  }
                ]
              });
            }}>
              <Image
                source={require('@/assets/images/medication_abortion.png')}
                style={styles.cardImage}
              />
              <Text style={styles.cardTitle}>{getTranslation(translations, 'medication_abortion_101_title')}</Text>
            </Pressable>
            <Pressable style={styles.card} onPress={() => {
              navigation.push('ScreenInfo', {
                headerTitle: 'suction_abortion_title',
                backTitle: 'abortion_types',
                mainImage: '@/assets/images/procedural_abortion.png',
                description: 'suction_abortion_content',
                source: 'NATIONAL ABORTION FEDERATION',
                cardsTwo: true,
                items: [
                  {
                    id: 1,
                    title: 'what_will_be_like',
                    isExpandable: true,
                    content: 'procedural_abortion_what will it be like_new combined'
                  },
                  {
                    id: 2,
                    title: 'suction_abortion_subheading_3',
                    isExpandable: true,
                    content: 'suction_abortion_content_3'
                  }
                ],
                links: [
                  {
                    text: 'There are many reasons people seek abortions',
                    url: 'https://laterabortion.org/sites/default/files/lai_procedure_revised.pdf'
                  },
                  {
                    text: 'muchas razones por las que algunas personas solicitan servicios de aborto',
                    url: 'https://laterabortion.org/sites/default/files/lai_procedure_revised.pdf'
                  },
                  {
                    text: 'Abortions after 12 weeks',
                    url: 'https://laterabortion.org/sites/default/files/lai_procedure_revised.pdf'
                  },
                  {
                    text: 'Los abortos después de la semana 12',
                    url: 'https://laterabortion.org/sites/default/files/lai_procedure_revised.pdf'
                  },
                  {
                    text: 'National Abortion Federation',
                    url: 'https://prochoice.org/patients/find-a-provider/'
                  },
                  {
                    text: 'Federación Nacional del Aborto',
                    url: 'https://prochoice.org/patients/find-a-provider/'
                  },
                  {
                    text: 'fondos para abortos',
                    url: 'https://abortionfunds.org/'
                  },
                  {
                    text: 'abortion funds',
                    url: 'https://abortionfunds.org/'
                  },
                  {
                    text: 'Later Abortion Initiative.',
                    url: 'https://abortionfunds.org/'
                  }
                ]
              });
            }}>
              <Image
                source={require('@/assets/images/procedural_abortion.png')}
                style={styles.cardImage}
              />
              <Text style={styles.cardTitle}>{getTranslation(translations, 'suction_abortion_title')}</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f5f6',
  },
  scrollContent: {
    alignItems: 'center',
    padding: 16,
  },
  scrollContentContainer: {
    paddingBottom: 120,
  },
  mainImage: {
    width: 320,
    height: 320,
    resizeMode: 'contain',
  },
  title: {
    fontFamily: 'SFProText-Regular',
    lineHeight: 30,
    fontSize: 20,
    fontWeight: '500',
    color: '#000',
    alignSelf: 'flex-start',
    marginTop: 8,
    marginBottom: 12,
  },
  description: {
    fontFamily: 'SFProText-Regular',
    fontWeight: '400',
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0,
    color: '#000000',
  },
  cardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 24,
    gap: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    height: 200,
  },
  cardImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    marginBottom: 8,
    alignSelf: 'center',
  },
  cardTitle: {
    fontSize: 14,
    marginTop: 12,
    color: '#4a3993',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default AbortionTypesPage;