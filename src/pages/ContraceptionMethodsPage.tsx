import React, { useContext } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { LocalizationContext } from '@/components/ui/Translations';
import ContraceptionLayout from '@/layouts/ContraceptionLayout';
import { contraceptionData } from '@/data/contraception/contraceptionData';
import { Text } from '@/components/ui/CustomText';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppRootShema } from '@/schemas/appRouterShemas';
import { Icon } from '@/components/icons/Icon';
import { IconPaths } from '@/constants/iconPaths';
import { getTranslation } from '@/utils/translations';

const ContraceptionMethodsPage = () => {
  const { translations } = useContext(LocalizationContext);
  const navigation = useNavigation<NativeStackNavigationProp<AppRootShema>>();
  const methodsData = contraceptionData.sections[0]; // Sección de comparación de métodos

  const handleMethodPress = (methodId: number) => {
    navigation.navigate('ContraceptionComingSoon');
  };

  return (
    <ContraceptionLayout
      title={getTranslation(translations, contraceptionData.headerTitle)}
      sectionTitle={getTranslation(translations, methodsData.title)}
      mainImage={require('@/assets/images/contraceptionIcon.png')}
      description="Próximamente..."
    >
      <View style={styles.methodsContainer}>
        {methodsData.details?.products?.map((method) => (
          <Pressable 
            key={method.id}
            style={styles.methodCard}
            onPress={() => handleMethodPress(method.id)}
          >
            <View style={styles.methodContent}>
              <Text style={styles.methodTitle}>
                {getTranslation(translations, method.title)}
              </Text>
              <Icon 
                path={IconPaths.next}
                size={20}
                color="#4A3880"
              />
            </View>
          </Pressable>
        ))}
      </View>
    </ContraceptionLayout>
  );
};

const styles = StyleSheet.create({
  methodsContainer: {
    paddingHorizontal: 16,
  },
  methodCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  methodContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  methodTitle: {
    fontSize: 16,
    color: '#4A3880',
    flex: 1,
  },
});

export default ContraceptionMethodsPage; 