import {
  FC,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from 'react';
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
import type { UserLocation } from '../../../lib/utils/types';
import useLocalStorage from '../../../lib/hooks/useLocalStorage';
import {
  GestationalLimitsData,
  WaitingPeriodsData,
  AbortionLawsData,
} from '../../../lib/utils/types';

type InitialFormQ2Props = {
  onNextPage?: (stepValue?: KeyValueType) => void;
};

const InitialFormQ2: FC<InitialFormQ2Props> = ({
  onNextPage,
}: InitialFormQ2Props) => {
  const { translations } = useContext(LocalizationContext);
  const [zipCode, setZipCode] = useState('');
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);
  const [zipError, setZipError] = useState<string>('');
  const [limit, setLimit] = useState<{ week: number; day: number } | null>(
    null,
  );
  const [waitingPeriod, setWaitingPeriod] = useState<number | null>(null);
  const [parentConsentRequired, setParentConsentRequired] = useState<
    boolean | null
  >(null);

  const { getByKey } = useLocalStorage();
  const isFetchingData = useRef(false);

  const validateZipCode = useCallback(
    async (zip: string) => {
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
        const location: UserLocation = await getZipCodeByZip(zip);
        if (!location) {
          setZipError(translations['enter_a_valid_us_zip_code_(5_digits)']);
          setUserLocation(null);
        } else {
          setUserLocation(location);
          setZipError('');
        }
      } catch (error) {
        console.error('Error validating zip code:', error);
        setZipError(translations['enter_a_valid_us_zip_code_(5_digits)']);
        setUserLocation(null);
      }
    },
    [translations],
  );

  const fetchLawsData = useCallback(
    async (location: UserLocation) => {
      console.log('fetchLimitsAndWaitingPeriod');
      if (isFetchingData.current) {
        return;
      }
      isFetchingData.current = true;

      try {
        const gestationalLimitList = (await getByKey(
          'gestationalLimits',
        )) as GestationalLimitsData;

        const waitingPeriodsList = (await getByKey(
          'waitingPeriods',
        )) as WaitingPeriodsData;

        const MenorsAbortionLawsList = (await getByKey(
          'policyMinors',
        )) as AbortionLawsData;

        if (
          gestationalLimitList &&
          gestationalLimitList.gestational_limits &&
          waitingPeriodsList &&
          waitingPeriodsList.waiting_periods &&
          MenorsAbortionLawsList &&
          MenorsAbortionLawsList.minors
        ) {
          const gestationalLimitResult = Object.entries(
            gestationalLimitList.gestational_limits,
          ).find(
            ([state]) =>
              state.toLowerCase() === location.state_name.toLowerCase(),
          );

          const waitingPeriodResult = Object.entries(
            waitingPeriodsList.waiting_periods,
          ).find(
            ([state]) =>
              state.toLowerCase() === location.state_name.toLowerCase(),
          );

          const minorsResult = Object.entries(
            MenorsAbortionLawsList.minors,
          ).find(
            ([state]) =>
              state.toLowerCase() === location.state_name.toLowerCase(),
          );

          if (gestationalLimitResult) {
            const [, data] = gestationalLimitResult;
            setLimit({
              week: data.banned_after_weeks_since_LMP || 0,
              day: 0,
            });
          } else {
            setLimit(null);
          }

          if (waitingPeriodResult) {
            const [, data] = waitingPeriodResult;
            setWaitingPeriod(data.waiting_period_hours || 0);
          } else {
            setWaitingPeriod(null);
          }

          if (minorsResult) {
            console.log(minorsResult);
            const [, data] = minorsResult;
            setParentConsentRequired(data.parental_consent_required || false);
          } else {
            setParentConsentRequired(null);
          }
        } else {
          setLimit(null);
          setWaitingPeriod(null);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        setLimit(null);
        setWaitingPeriod(null);
      } finally {
        isFetchingData.current = false; // Libera el flag después del fetch
      }
    },
    [getByKey],
  );

  useEffect(() => {
    if (zipCode.length === 5) {
      validateZipCode(zipCode);
    } else {
      setUserLocation(null);
      setLimit(null);
      setWaitingPeriod(null);
    }
  }, [zipCode, validateZipCode]);

  useEffect(() => {
    if (userLocation && !isFetchingData.current) {
      fetchLawsData(userLocation);
    }
  }, [userLocation, fetchLawsData]);

  const handleOnChange = (value: string) => {
    setZipCode(value);
  };

  const handleNextClick = () => {
    onNextPage && onNextPage({ zipCode });
  };

  const isValidZipCode = zipCode.length === 5 && userLocation;

  const getAbortionLimitText = () => {
    if (!limit) {
      return 'No information available';
    }
    if (limit.week > 35) {
      return 'Abortion is allowed with no time limit';
    }

    if (limit.week === 0) {
      return 'Abortion is allowed with no time limit';
    }
    return `Abortion is allowed up to ${limit.week} weeks`;
  };

  const getWaitingPeriodText = () => {
    if (waitingPeriod === null) {
      return 'No information available';
    }
    return `There is a waiting period of ${waitingPeriod} hours between 1st appointment and abortion care`;
  };

  const getMinorsAbortionText = () => {
    if (parentConsentRequired === null) {
      return 'No information available';
    }
    return parentConsentRequired
      ? 'Parental consent or a judicial bypass waiver is needed.'
      : 'Parental consent or a judicial bypass waiver is not needed.';
  };

  return (
    <View style={styles.sliderItem}>
      <View style={styles.sliderItemHeader}>
        <Text size={20}>{translations.carenav_question_3}</Text>
      </View>
      <View style={styles.sliderItemBody}>
        <View style={styles.inputContainer}>
          <Input
            value={zipCode}
            onChangeText={handleOnChange}
            placeholder={translations.zip_code}
            keyboardType={Platform.OS === 'android' ? 'numeric' : 'number-pad'}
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
          <View>
            <Text>{translations.carenav_question_2_restrictions}</Text>
            <AlertBox
              className="mt-5"
              title={`${userLocation.state_name} state laws`}>
              <View style={styles.warningItem}>
                <View style={styles.warningIcon}>
                  <Icon
                    name="warning"
                    size={16}
                    color={Colors.light.warningYellow}
                  />
                </View>
                <Text>{getAbortionLimitText()}</Text>
              </View>
              <View style={styles.warningItem}>
                <View style={styles.warningIcon}>
                  <Icon
                    name="warning"
                    size={16}
                    color={Colors.light.warningYellow}
                  />
                </View>
                <Text>{getWaitingPeriodText()}</Text>
              </View>
              <View style={styles.warningItem}>
                <View style={styles.warningIcon}>
                  <Icon
                    name="warning"
                    size={16}
                    color={Colors.light.warningYellow}
                  />
                </View>
                <Text>{getMinorsAbortionText()}</Text>
              </View>
              <View style={styles.warningItem}>
                <View style={styles.warningIcon}>
                  <Icon
                    name="warning"
                    size={16}
                    color={Colors.light.warningYellow}
                  />
                </View>
                <Text>
                  {
                    'Contact Repro Legal Helpline for more info about legal risk 844.868.281'
                  }
                </Text>
              </View>
              <View style={styles.warningItem}>
                <Text className="ml-5" size={12} />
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
    marginVertical: 8,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
  },
  warningIcon: {
    marginTop: 1,
  },
});

export default InitialFormQ2;
