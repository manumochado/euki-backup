import { FC, useContext, useState, useEffect } from 'react';
import { StyleSheet, View, Platform } from 'react-native';

import Colors from '@/lib/constants/Colors';
import { Text } from '@/components/ui/CustomText';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
//import { AlertBox } from '@/components/ui/AlertBox';
import Icon from '@/components/ui/Icon';
import { KeyValueType } from '@/schemas/commonShemas';
import { LocalizationContext } from '@/components/ui/Translations';
import { getZipCodeByZip } from '../../../lib/data/dbQueries';

type InitialFormQ2Props = {
  onNextPage?: (stepValue?: KeyValueType) => void;
};

const InitialFormQ2: FC<InitialFormQ2Props> = ({
  onNextPage,
}: InitialFormQ2Props) => {
  const { translations } = useContext(LocalizationContext);
  const [zipCode, setZipCode] = useState('');
  const [userLocation, setUserLocation] = useState<any | null>(null);
  const [zipError, setZipError] = useState<string>('');

  useEffect(() => {
    const validateZipCode = async () => {
      if (zipCode.length < 5 || zipCode.length > 5) {
        setUserLocation(null);
        setZipError(
          zipCode.length > 0
            ? translations['enter_a_valid_us_zip_code_(5_digits)']
            : '',
        );
        return;
      }

      try {
        const location = await getZipCodeByZip(zipCode);
        if (!location) {
          setZipError(translations['enter_a_valid_us_zip_code_(5_digits)']);
          setUserLocation(null);
        } else {
          setUserLocation(location);
          setZipError('');
        }
      } catch (error) {
        setZipError(translations['enter_a_valid_us_zip_code_(5_digits)']);
        setUserLocation(null);
      }
    };

    validateZipCode();
  }, [zipCode, translations]);

  const handleOnChange = (value: string) => {
    setZipCode(value);
  };

  const handleNextClick = () => {
    onNextPage && onNextPage({ zipCode });
  };

  const isValidZipCode = zipCode.length === 5 && userLocation;

  return (
    <View style={styles.sliderItem}>
      <View style={styles.sliderItemHeader}>
        <Text size={20}>{translations.carenav_question_3}</Text>
      </View>
      <View style={styles.sliderItemBody}>
        <View style={styles.inputContainer}>
          <Input
            defaultValue={zipCode}
            onChangeText={newText => handleOnChange(newText)}
            placeholder={translations.zip_code}
            keyboardType={Platform.OS === 'android' ? 'numeric' : 'number-pad'}
            style={styles.input}
          />
          {zipCode.length > 0 && (
            <Icon
              name={isValidZipCode ? 'checkmark' : 'info'}
              size={24}
              color={zipError ? Colors.light.errorText : 'green'}
              style={styles.icon}
            />
          )}
        </View>

        {zipError && (
          <Text color={Colors.light.errorText} size={12}>
            {zipError}
          </Text>
        )}

        {/* {isValidZipCode && (
          <View>
            <Text>{translations.carenav_question_2_restrictions}</Text>
            <AlertBox className="mt-5" title="Georgia state laws">
              <View style={styles.warningItem}>
                <Icon name="warning" color={Colors.light.warningYellow} />
                <Text>Abortion up to 6 weeks</Text>
              </View>
              <View style={styles.warningItem}>
                <Icon name="warning" color={Colors.light.warningYellow} />
                <Text>48 hrs waiting period</Text>
              </View>
              <View style={styles.warningItem}>
                <Icon name="warning" color={Colors.light.warningYellow} />
                <Text>Parental consent required</Text>
              </View>
              <View style={styles.warningItem}>
                <Text className="ml-5" size={12}>
                  updated as of [date]
                </Text>
              </View>
            </AlertBox>
          </View>
        )} */}
      </View>
      <View style={styles.sliderItemFooter}>
        <Button disabled={!isValidZipCode} onPress={handleNextClick}>
          <Text color={'white'}>{translations.next.toLocaleUpperCase()}</Text>
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  sliderItem: {
    flex: 1,
    justifyContent: 'space-between',
  },
  sliderItemHeader: {},
  sliderItemBody: {
    marginTop: '30%',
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
    paddingRight: 40,
  },
  icon: {
    position: 'absolute',
    right: 10,
    top: '40%',
    transform: [{ translateY: -12 }],
  },
  warningItem: {
    marginVertical: 3,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
});

export default InitialFormQ2;
