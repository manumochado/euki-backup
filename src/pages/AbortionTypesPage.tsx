import React, { useContext } from 'react';
import { View, Text, StyleSheet, Image, Pressable, ScrollView } from 'react-native';
import { getTranslation } from '@/utils/translations';
import { LocalizationContext } from '@/components/ui/Translations';
import { HeaderWithBookmark } from '@/components/ui/HeaderWithBookmark';

const AbortionTypesPage = () => {
  const { translations } = useContext(LocalizationContext);

  return (
    <View style={styles.container}>
      <HeaderWithBookmark
        title={getTranslation(translations, 'abortion_types')}
        onBookmarkPress={() => {}}
      />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Image
          source={require('@/assets/images/abortion_sec_1.png')}
          style={styles.mainImage}
        />
        <Text style={styles.title}>{getTranslation(translations, 'abortion_types')}</Text>
        <Text style={styles.description}>{getTranslation(translations, 'abortion_types_intro')}</Text>
        <Text style={styles.description}>{getTranslation(translations, 'abortion_types_options')}</Text>
        <View style={styles.cardsContainer}>
          <Pressable style={styles.card}>
            <Image
              source={require('@/assets/images/medication_abortion.png')}
              style={styles.cardImage}
            />
            <Text style={styles.cardTitle}>{getTranslation(translations, 'medication_abortion')}</Text>
          </Pressable>
          <Pressable style={styles.card}>
            <Image
              source={require('@/assets/images/procedural_abortion.png')}
              style={styles.cardImage}
            />
            <Text style={styles.cardTitle}>{getTranslation(translations, 'procedural_abortion')}</Text>
          </Pressable>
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
  mainImage: {
    width: 180,
    height: 120,
    resizeMode: 'contain',
    marginVertical: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    color: '#222',
    marginBottom: 8,
    alignSelf: 'flex-start',
  },
  cardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 24,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 6,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardImage: {
    width: 70,
    height: 70,
    resizeMode: 'contain',
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 15,
    color: '#4a3993',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default AbortionTypesPage;