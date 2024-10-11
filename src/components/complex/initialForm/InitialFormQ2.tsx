import { FC, useContext, useState, useEffect } from 'react';
import { StyleSheet, View, Platform } from 'react-native';

import Colors from '@/lib/constants/Colors';

import { Text } from '@/components/ui/CustomText';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AlertBox } from '@/components/ui/AlertBox';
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

  useEffect(() => {
    const validateZipCode = async () => {
      if (zipCode.length >= 5) {
        try {
          const location = await getZipCodeByZip(zipCode);
          setUserLocation(location);
        } catch (error) {
          console.error('Error al obtener la ubicación:', error);
          setUserLocation(null);
        }
      } else {
        setUserLocation(null);
      }
    };

    validateZipCode();
  }, [zipCode]);
  const handleOnChange = (value: string) => {
    setZipCode(value);
  };

  const handleNextClick = () => {
    onNextPage && onNextPage({ zipCode });
  };

  const isValidZipCode = zipCode.length >= 5 && userLocation;

  return (
    <View style={styles.sliderItem}>
      <View style={styles.sliderItemHeader}>
        <Text size={20}>{translations.carenav_question_3}</Text>
      </View>
      <View style={styles.sliderItemBody}>
        <Input
          defaultValue={zipCode}
          onChangeText={newText => {
            handleOnChange(newText);
          }}
          placeholder={translations.zip_code}
          keyboardType={Platform.OS === 'android' ? 'numeric' : 'number-pad'}
        />

        {isValidZipCode && (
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
        )}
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
  warningItem: {
    marginVertical: 3,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
});

export default InitialFormQ2;
