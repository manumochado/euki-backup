import React, { useContext } from 'react';
import { View, StyleSheet, Pressable, Image, Dimensions } from 'react-native';
import { LocalizationContext } from '@/components/ui/Translations';
import ContraceptionLayout from '@/layouts/ContraceptionLayout';
import { contraceptionData } from '@/data/contraception/contraceptionData';
import { Text } from '@/components/ui/CustomText';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppRootShema } from '@/schemas/appRouterShemas';
import { getTranslation } from '@/utils/translations';
import { getImageRequire } from '@/utils/imageMapper';

const MARGIN = 12;
const CARDS_PER_ROW = 2;
const screenWidth = Dimensions.get('window').width;
const cardWidth = (screenWidth - MARGIN * (CARDS_PER_ROW + 1)) / CARDS_PER_ROW;

const ContraceptionInfoPage = () => {
  const { translations } = useContext(LocalizationContext);
  const navigation = useNavigation<NativeStackNavigationProp<AppRootShema>>();
  const methodsData = contraceptionData.sections[1]; 
  const route = useRoute();
  const params = route.params || {};
  const backTitle = (params as {backTitle?: string}).backTitle;

  const handleMethodPress = (methodId: number) => {
    const method = methodsData.details?.products?.find(p => p.id === methodId);
    if (!method) return;
    
    navigation.navigate('ContraceptionMethodDetail', { 
      methodId,
      fromQuiz: false,
      bookmarkData: {
        title: method.title,
        description: method.details?.description || '',
        route: 'ContraceptionMethodDetail',
        params: {
          methodId,
          backTitle: 'contraception',
          mainImage: method.image
        }
      }
    });
  };

  return (
    <ContraceptionLayout
      title={backTitle !== undefined ? getTranslation(translations, backTitle) : getTranslation(translations, contraceptionData.headerTitle)}
      sectionTitle={getTranslation(translations, 'method_information')}
      bookmarkData={{
        title: 'method_information',
        description: methodsData.details?.description || '',
        route: 'ContraceptionInfo',
        params: {
          backTitle: 'contraception',
          mainImage: require('@/assets/images/contraceptionIcon.png')
        }
      }}
    >
      <View style={[styles.gridContainer, { padding: MARGIN }]}>
        {methodsData.details?.products?.map((method) => (
          <Pressable
            key={method.id}
            style={[
              styles.gridItem,
              {
                width: '48%',
              },
            ]}
            onPress={() => handleMethodPress(method.id)}
          >
            <Image source={getImageRequire(method.image)} style={styles.methodImage} />
            <Text style={styles.methodTitle}>
              {getTranslation(translations, method.title)}
            </Text>
          </Pressable>
        ))}
      </View>
    </ContraceptionLayout>
  );
};

const styles = StyleSheet.create({
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    height: 194,
    marginBottom: 12,
    borderRadius: 4,
    padding: 16,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  methodImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    marginBottom: 12,
  },
  methodTitle: {
    fontFamily: 'SFProText-Medium',
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 20,
    textAlign: 'center',
    color: '#45359D',
  },
});

export default ContraceptionInfoPage; 