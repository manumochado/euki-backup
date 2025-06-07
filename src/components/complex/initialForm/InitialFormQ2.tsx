import { FC, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { StyleSheet, View, Platform, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React from 'react';

import Colors from '@/lib/constants/Colors';
import { Text } from '@/components/ui/CustomText';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import Icon from '@/components/ui/Icon';
import { KeyValueType } from '@/schemas/commonShemas';
import { LocalizationContext } from '@/components/ui/Translations';
import { getZipCodeByZip } from '../../../lib/data/dbQueries';
import type { UserLocation } from '../../../lib/utils/types';
import LawsBox from '../LawsBox';
import useLocalStorage, { StorageSchema } from '@/lib/hooks/useLocalStorage';

type InitialFormQ2Props = {
  onNextPage?: (stepValue?: KeyValueType) => void;
  formResponses?: StorageSchema['userResponse'];
};

const InitialFormQ2: FC<InitialFormQ2Props> = React.memo(({
  onNextPage,
  formResponses,
}: InitialFormQ2Props) => {
  const { translations } = useContext(LocalizationContext);
  const [zipCode, setZipCode] = useState('');
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);
  const [zipError, setZipError] = useState<string>('');
  const { saveWithKey } = useLocalStorage();
  const mountedRef = useRef(true);

  // Cleanup al desmontar
  useEffect(() => {
    return () => {
      mountedRef.current = false;
    };
  }, []);

  // Validación de código postal
  const validateZipCode = useCallback(async (zip: string) => {
    if (!mountedRef.current) return;
    
    if (zip.length !== 5) {
      setUserLocation(null);
      setZipError(
        zip.length > 0
          ? translations['enter_a_valid_us_zip_code_(5_digits)']
          : '',
      );
      return;
    }

    try {
      const location = await getZipCodeByZip(zip);

      if (!mountedRef.current) return;

      if (!location) {
        setZipError(translations['enter_a_valid_us_zip_code_(5_digits)']);
        setUserLocation(null);
      } else {
        setUserLocation(location);
        saveWithKey('userLocation', location);
        setZipError('');
      }
    } catch (error) {
      if (!mountedRef.current) return;
      setZipError(translations['enter_a_valid_us_zip_code_(5_digits)']);
      setUserLocation(null);
    }
  }, [translations, saveWithKey, mountedRef]);

  // Efecto para validar código postal
  useEffect(() => {
    const shouldValidate = zipCode.length === 5 && !userLocation;
    if (shouldValidate) {
      validateZipCode(zipCode);
    } else if (zipCode.length < 5) {
      setUserLocation(null);
    }
  }, [zipCode, validateZipCode, userLocation]);

  // Limpiar estado si no hay datos en storage
  useEffect(() => {
    if (!mountedRef.current) return;
    
    const checkStorage = async () => {
      try {
        const value = await AsyncStorage.getItem('euky-storage');
        if (!value) {
          setZipCode('');
          setUserLocation(null);
          setZipError('');
        }
      } catch (error) {
        // Silently handle error
      }
    };
    checkStorage();
  }, []);

  const handleOnChange = useCallback((value: string) => {
    setZipCode(value);
  }, []);

  const handleNextClick = useCallback(() => {
    onNextPage && onNextPage({ zipCode });
  }, [onNextPage, zipCode]);

  const isValidZipCode = zipCode.length === 5 && userLocation;

  return (
    <View style={styles.sliderItem}>
      <View style={styles.sliderItemHeader}>
        <Text size={20}>{translations.carenav_question_3}</Text>
      </View>
      <ScrollView>
        <View style={styles.sliderItemBody}>
          <View style={styles.inputContainer}>
            <Input
              value={zipCode}
              onChangeText={handleOnChange}
              placeholder={translations.zip_code}
              keyboardType={
                Platform.OS === 'android' ? 'numeric' : 'number-pad'
              }
              style={styles.input}
              maxLength={5}
            />
            {zipCode.length > 0 && (
              <Icon
                name={isValidZipCode ? 'checkmark' : 'info'}
                size={24}
                color={isValidZipCode ? 'green' : 'red'}
                style={styles.icon}
              />
            )}
          </View>

          {zipError && (
            <Text color={Colors.light.errorText} size={12}>
              {zipError}
            </Text>
          )}

          {isValidZipCode && userLocation && (
            <>
              <LawsBox state={userLocation.state_name} fromZipCode={true} />
              <View style={styles.separator} />
            </>
          )}
        </View>
      </ScrollView>

      <View style={styles.sliderItemFooter}>
        <Button disabled={!isValidZipCode} onPress={handleNextClick}>
          <Text color={'white'}>{translations.next.toLocaleUpperCase()}</Text>
        </Button>
      </View>
    </View>
  );
}, (prevProps, nextProps) => {
  // Solo re-renderizar si las props realmente cambiaron
  return prevProps.onNextPage === nextProps.onNextPage;
});

const styles = StyleSheet.create({
  sliderItem: {
    flex: 1,
    justifyContent: 'space-between',
  },
  sliderItemHeader: {},
  sliderItemBody: {
    marginTop: '20%',
    flex: 1,
  },
  sliderItemFooter: {
    gap: 12,
  },
  inputContainer: {
    position: 'relative',
    justifyContent: 'center',
  },
  input: {
    color: 'black',
    paddingRight: 40,
  },
  icon: {
    position: 'absolute',
    right: 10,
    top: '40%',
    transform: [{ translateY: -12 }],
  },
  warningItem: {
    marginVertical: 8,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
  },
  warningIcon: {
    marginTop: 1,
  },
  separator: {
    height: 20,
  },
});

export default InitialFormQ2;
