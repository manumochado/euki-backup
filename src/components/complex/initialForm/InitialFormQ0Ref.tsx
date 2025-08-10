import { FC, useContext } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui/CustomText';
import { Button } from '@/components/ui/Button';
import Colors from '@/lib/constants/Colors';
import { LocalizationContext } from '@/components/ui/Translations';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useNavigation } from '@react-navigation/native';
import useLocalStorage from '@/lib/hooks/useLocalStorage';

const InitialFormQ0Ref = () => {
  const { translations } = useContext(LocalizationContext);
  const navigation = useNavigation();
  const { removeAnswers } = useLocalStorage();

  const handleNextClick = () => {
    navigation.navigate('InitialFormQ1Ref' as never);
  };

  const handleCancel = async () => {
    navigation.navigate('welcomePage' as never);
  };

  const goToPrev = () => {
    navigation.navigate('welcomePage' as never);
  };

  const handleNotNow = async () => {
    try {
      console.log('🔄 [Q0Ref] Opción "No ahora" - limpiando datos...');
      
      // Limpiar todos los datos del formulario
      const result = await removeAnswers();
      
      if (result.result) {
        console.log('✅ [Q0Ref] Datos limpiados, navegando a welcomeForm');
        navigation.navigate('welcomeForm' as never);
      } else {
        console.error('❌ [Q0Ref] Error al limpiar datos');
        // Navegar de todos modos
        navigation.navigate('welcomeForm' as never);
      }
    } catch (error) {
      console.error('❌ [Q0Ref] Error en handleNotNow:', error);
      // Navegar de todos modos en caso de error
      navigation.navigate('welcomeForm' as never);
    }
  };

  return (
    <View style={styles.container}>
      
      <View style={styles.headerContainer}>
        <View style={styles.headerContainerActions}>
          <Pressable
            style={styles.headerContainerActionsButton}
            onPress={goToPrev}>
            
          </Pressable>
          <Pressable
            style={styles.headerContainerActionsButton}
            onPress={handleCancel}>
            <Text style={styles.headerContainerActionsButtonLabel}>
              {translations.cancel.toLocaleUpperCase()}
            </Text>
          </Pressable>
        </View>
       
      </View>
    
    
    <View style={styles.sliderItem}>
      <View style={styles.sliderItemHeader}>
        <Text lineHeight={30} size={20}>
          {translations.carenav_question_1}
        </Text>
      </View>
      <View style={styles.sliderItemBody}>
        <Text>{translations.carenav_question_1_explanation}</Text>
      </View>
      <View style={styles.sliderItemFooter}>
        <Button onPress={handleNextClick}>
          <Text color={'white'}>
            {translations.lets_start_button.toLocaleUpperCase()}
          </Text>
        </Button>
        <Button color="primaryInverse" onPress={handleNotNow}>
          <Text color={Colors.light.primary}>
            {translations.triage_no_button.toLocaleUpperCase()}
          </Text>
        </Button>
        </View>
      
    </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  headerContainer: {
    marginBottom: 20,
  },
  headerContainerActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  headerContainerActionsButton: {
    padding: 12,
  },
  headerContainerActionsButtonLabel: {
    color: Colors.light.primary,
    fontSize: 12,
    fontWeight: 'bold',
  },
  sliderItem: {
    flex: 1,
    justifyContent: 'space-between',
  },
  sliderItemHeader: {
    // paddingRight: 50,
  },
  sliderItemBody: {
    marginTop: '70%',
    flex: 1,
  },
  sliderItemFooter: {
    gap: 12,
  },
});

export default InitialFormQ0Ref;
