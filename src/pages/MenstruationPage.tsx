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
import { menstruationData } from '@/data/menstruation/menstruationData';
import { LocalizationContext } from '@/components/ui/Translations';
import { getTranslation } from '@/utils/translations';

const BACKGROUND_COLOR = '#ffffff';

const MenstruationPage: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<AppRootShema>>();
  const { translations } = useContext(LocalizationContext);

  const handleSectionPress = (sectionId: number) => {
    switch (sectionId) {
      case 1:
        navigation.navigate('MenstrualCycle');
        break;
      case 2:
        navigation.navigate('MenstruationPeriods');
        break;
      case 3:
        navigation.navigate('ComingSoon');
        break;
      case 4:
        navigation.navigate('MenstrualProducts');
        break;
      case 5:
        navigation.navigate('SymptomManagement');
        break;
      case 6:
        navigation.navigate('MenstruationRelatedDisorders');
        break;
      case 7:
        navigation.navigate('MenstruationFAQs');
        break;
      case 8:
        navigation.navigate('Resources');
        break;
      default:
        navigation.navigate('ComingSoon');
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
            {getTranslation(translations, menstruationData.headerTitle)}
          </Text>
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
          <Text style={styles.title}>
            {getTranslation(translations, menstruationData.title)}
          </Text>
          
          <Image 
            source={menstruationData.introduction.image} 
            style={styles.headerImage}
          />
          
          <Text style={styles.introText}>
            {getTranslation(translations, menstruationData.introduction.text)}
          </Text>
          <Text style={styles.subheader}>
            {getTranslation(translations, menstruationData.subheader)}
          </Text>

          <View style={styles.sectionsContainer}>
            {menstruationData.sections.map((section) => (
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
  bookmarkContainer: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContainer: {
    flex: 1,
    backgroundColor: BACKGROUND_COLOR,
  },
  contentContainer: {
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontFamily: 'System',
    color: '#000',
    marginBottom: 16,
  },
  headerImage: {
    width: '100%',
    height: 180,
    resizeMode: 'contain',
    marginTop: 25,
    marginBottom: 16,
  },
  introText: {
    fontSize: 15,
    fontFamily: 'System',
    lineHeight: 20,
    color: '#333',
    marginBottom: 16,
  },
  subheader: {
    fontSize: 15,
    fontFamily: 'System',
    lineHeight: 20,
    color: '#333',
    marginBottom: 24,
  },
  sectionsContainer: {
    backgroundColor: 'white',
    borderRadius: 8,
    overflow: 'hidden',
    marginHorizontal: -16,
    borderTopWidth: 1.5,
    borderTopColor: 'rgba(0, 0, 0, 0.15)',
  },
  sectionButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1.5,
    borderBottomColor: 'rgba(0, 0, 0, 0.15)',
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'System',
    color: '#4A3880',
    flex: 1,
    letterSpacing: -0.3,
  },
});

export default MenstruationPage; 