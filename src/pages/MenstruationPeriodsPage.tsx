import React, { useContext } from 'react';
import { View } from 'react-native';
import { LocalizationContext } from '@/components/ui/Translations';
import MenstruationLayout from '@/layouts/MenstruationLayout';
import { menstruationData } from '@/data/menstruation/menstruationData';
import { StyleSheet, Pressable, Image } from 'react-native';
import { Text } from '@/components/ui/CustomText';
import { useNavigation } from '@react-navigation/native';

const MenstruationPeriodsPage = () => {
  const { translations } = useContext(LocalizationContext);
  const navigation = useNavigation();
  const periodsData = menstruationData.sections[1];

  const handlePeriodPress = (periodType: string) => {
    if (periodType === 'menarquia') {
      navigation.navigate('Menarquia');
    } else if (periodType === 'menopausia') {
      navigation.navigate('Menopausia');
    }
  };

  return (
    <MenstruationLayout
      title={translations.menstruation}
      sectionTitle={translations.first_period_to_last_period}
      mainImage={require('@/assets/images/menstruacionIcon.png')}
      description={translations.first_period_to_last_period_content}
      bookmarkData={{
        title: 'first_period_to_last_period',
        description: 'first_period_to_last_period_content',
        route: 'MenstruationPeriods',
        params: {
          headerTitle: 'first_period_to_last_period',
          backTitle: 'menstruation',
          mainImage: require('@/assets/images/menstruacionIcon.png'),
          description: 'first_period_to_last_period_content'
        }
      }}
    >
      <View style={styles.periodsContainer}>
        <Pressable 
          style={styles.periodCard}
          onPress={() => handlePeriodPress('menarquia')}
        >
          <Image 
            source={require('@/assets/images/menarquia.png')}
            style={styles.periodImage}
          />
          <Text style={styles.periodTitle}>{translations.menarche}</Text>
        </Pressable>

        <Pressable 
          style={styles.periodCard}
          onPress={() => handlePeriodPress('menopausia')}
        >
          <Image 
            source={require('@/assets/images/menopausia.png')}
            style={styles.periodImage}
          />
          <Text style={styles.periodTitle}>{translations.menopause}</Text>
        </Pressable>
      </View>
    </MenstruationLayout>
  );
};

const styles = StyleSheet.create({
  periodsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 16,
  },
  periodCard: {
    width: 170,
    height: 194,
    flex: 1,
    marginHorizontal: 8,
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  periodImage: {
    width: '100%',
    height: 120,
    resizeMode: 'contain',
    marginBottom: 12,
  },
  periodTitle: {
    fontSize: 16,
    color: '#4A3880',
    textAlign: 'center',
    fontWeight: '600'
  },
});

export default MenstruationPeriodsPage; 