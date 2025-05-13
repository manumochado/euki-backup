import React, { useContext } from 'react';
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
import HTMLView from 'react-native-htmlview';
import { HeaderWithBookmark } from '@/components/ui/HeaderWithBookmark';
import { LocalizationContext } from '../components/ui/Translations';

interface MenstruationLayoutProps {
  title: string;
  sectionTitle: string;
  mainImage?: any;
  source?: string;
  description?: React.ReactNode;
  children?: React.ReactNode;
  descriptionStyle?: StyleProp<TextStyle>;
  scrollViewRef?: React.RefObject<ScrollView>;
}

const MenstruationLayout = ({ 
  title,
  sectionTitle,
  mainImage,
  source,
  description,
  children,
  descriptionStyle,
  scrollViewRef 
}: MenstruationLayoutProps) => {
  const navigation = useNavigation();
  const { translations } = useContext(LocalizationContext);
  const currentLanguage = translations.getLanguage();

  return (
    <View style={styles.container}>
      <StatusBar 
        backgroundColor="#ffffff"
        barStyle="dark-content"
      />
      <HeaderWithBookmark
        title={title}
      />

      <ScrollView 
        ref={scrollViewRef}
        style={styles.scrollContainer}
      >
        <View style={styles.contentContainer}>
          <Text style={styles.sectionTitle}>{sectionTitle}</Text>
          <Image 
            source={sectionTitle === 'Conceptos básicos del ciclo menstrual' || sectionTitle === 'Menstrual cycle 101'
              ? currentLanguage === 'es'
                ? require('@/assets/images/mainImage_ES.png')
                : require('@/assets/images/mainImage_EN.png')
              : mainImage
            }
            style={styles.mainImage}
          />

          {source && (
            <Text style={styles.source}>{source}</Text>
          )}
          
          <Text style={[sectionTitle === 'Resources' || sectionTitle === 'Recursos' ? styles.descriptionResourse : styles.description, {
            listStyleType: 'disc',
            listStyleSize: '1.2em'
          }]}>
            {description}
          </Text>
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
  descriptionResourse: {
    marginTop: 200,
    fontSize: 16,
    lineHeight: 24,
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
  source: {
    fontFamily: 'SF Pro Text',
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '400',
    color: '#000000',
    textAlign: 'left',
    marginBottom: 24,
    marginLeft: 16,
    marginRight: 16,
    marginTop: 10,
  },
});

export default MenstruationLayout; 