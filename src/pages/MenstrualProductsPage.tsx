import React, { useContext } from 'react';
import { View, StyleSheet, Image, StatusBar, Pressable, ScrollView } from 'react-native';
import { Text } from '@/components/ui/CustomText';
import { Icon } from '@/components/icons/Icon';
import { IconPaths } from '@/constants/iconPaths';
import Colors from '@/lib/constants/Colors';
import { useNavigation } from '@react-navigation/native';
import { menstruationData } from '@/data/menstruation/menstruationData';
import { LocalizationContext } from '@/components/ui/Translations';
import { getTranslation } from '@/utils/translations';

const MenstrualProductsPage = () => {
  const navigation = useNavigation();
  const { translations } = useContext(LocalizationContext);
  const sectionData = menstruationData.sections[3].details;
  
  if (!sectionData || !sectionData.headerTitle || !sectionData.sectionTitle || !sectionData.products) return null;
  
  const products = sectionData.products;

  const handleProductPress = (productId: number) => {
    navigation.navigate('MenstrualProductDetail', { productId });
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#ffffff" barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={8}>
            <Icon path={IconPaths.back} size={28} color={Colors.light.primary} />
          </Pressable>
          <Text style={styles.headerTitle}>{getTranslation(translations, sectionData.headerTitle)}</Text>
        </View>
        <Pressable style={styles.bookmarkContainer} hitSlop={8}>
          <Icon path={IconPaths.bookmark} size={28} color={Colors.light.primary} />
        </Pressable>
      </View>

      {/* Content */}
      <ScrollView style={styles.content}>
        <Text style={styles.sectionTitle}>{getTranslation(translations, sectionData.sectionTitle)}</Text>
        <View style={styles.grid}>
          {products.map((product) => (
            <Pressable 
              key={product.id} 
              style={styles.productCard}
              onPress={() => handleProductPress(product.id)}
            >
              <View style={styles.imageContainer}>
                <Image source={product.image} style={styles.productImage} />
              </View>
              <Text style={styles.productTitle}>
                {getTranslation(translations, product.title)}
              </Text>
            </Pressable>
          ))}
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
    borderBottomWidth: 1.5,
    borderBottomColor: 'rgba(0, 0, 0, 0.15)',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 16,
    color: '#4A3880',
    marginLeft: 16,
  },
  bookmarkContainer: {
    padding: 4,
  },
  content: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 20,
    color: '#000',
    marginVertical: 16,
    paddingHorizontal: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
  },
  productCard: {
    width: '45%',
    marginHorizontal: 8,
    marginBottom: 16,
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 4,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  imageContainer: {
    width: 120,
    height: 120,
    backgroundColor: '#E8E8E8',
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  productImage: {
    width: 70,
    height: 70,
    resizeMode: 'contain',
  },
  productTitle: {
    fontSize: 16,
    color: '#4A3880',
    textAlign: 'center',
    fontWeight: '500'
  },
});

export default MenstrualProductsPage; 