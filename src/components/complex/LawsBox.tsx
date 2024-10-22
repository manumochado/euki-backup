import {
  FC,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '@/components/ui/CustomText';
import { LocalizationContext } from '@/components/ui/Translations';
import { AlertBox } from '../ui/AlertBox';
import Icon from '../ui/Icon';
import Colors from '@/lib/constants/Colors';
import {
  AbortionLawsData,
  GestationalLimitsData,
  WaitingPeriodsData,
} from '@/lib/utils/types';
import useLocalStorage from '@/lib/hooks/useLocalStorage';

type LawsBoxProps = {
  state: string;
};

const LawsBox: FC<LawsBoxProps> = ({ state }) => {
  const [limit, setLimit] = useState<{ week: number; day: number } | null>(
    null,
  );
  const [waitingPeriod, setWaitingPeriod] = useState<number | null>(null);
  const [parentConsentRequired, setParentConsentRequired] = useState<
    boolean | null
  >(null);

  const { getByKey } = useLocalStorage();
  const isFetchingData = useRef(false);

  const { translations } = useContext(LocalizationContext);

  const fetchLawsData = useCallback(async () => {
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
      const minorsAbortionLawsList = (await getByKey(
        'policyMinors',
      )) as AbortionLawsData;

      if (
        gestationalLimitList &&
        gestationalLimitList.gestational_limits &&
        waitingPeriodsList &&
        waitingPeriodsList.waiting_periods &&
        minorsAbortionLawsList &&
        minorsAbortionLawsList.minors
      ) {
        const gestationalLimitResult = Object.entries(
          gestationalLimitList.gestational_limits,
        ).find(
          ([stateName]) => stateName.toLowerCase() === state.toLowerCase(),
        );

        const waitingPeriodResult = Object.entries(
          waitingPeriodsList.waiting_periods,
        ).find(
          ([stateName]) => stateName.toLowerCase() === state.toLowerCase(),
        );

        const minorsResult = Object.entries(minorsAbortionLawsList.minors).find(
          ([stateName]) => stateName.toLowerCase() === state.toLowerCase(),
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
      isFetchingData.current = false;
    }
  }, [getByKey, state]);

  useEffect(() => {
    if (state && !isFetchingData.current) {
      fetchLawsData();
    }
  }, [state, fetchLawsData]);

  const getAbortionLimitText = () => {
    if (!limit) {
      return 'No information available';
    }
    if (limit.week > 35) {
      return 'Abortion is allowed with no time limit';
    }

    if (limit.week === 0) {
      return 'Abortion is not allowed';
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
    <View>
      <Text>{translations.carenav_question_2_restrictions}</Text>
      <AlertBox className="mt-5" title={`${state} state laws`}>
        <View style={styles.warningItem}>
          <View style={styles.warningIcon}>
            <Icon name="warning" size={16} color={Colors.light.warningYellow} />
          </View>
          <Text>{getAbortionLimitText()}</Text>
        </View>
        <View style={styles.warningItem}>
          <View style={styles.warningIcon}>
            <Icon name="warning" size={16} color={Colors.light.warningYellow} />
          </View>
          <Text>{getWaitingPeriodText()}</Text>
        </View>
        <View style={styles.warningItem}>
          <View style={styles.warningIcon}>
            <Icon name="warning" size={16} color={Colors.light.warningYellow} />
          </View>
          <Text>{getMinorsAbortionText()}</Text>
        </View>
        <View style={styles.warningItem}>
          <View style={styles.warningIcon}>
            <Icon name="warning" size={16} color={Colors.light.warningYellow} />
          </View>
          <Text>
            {
              'Contact Repro Legal Helpline for more info about legal risk 844.868.281'
            }
          </Text>
        </View>
      </AlertBox>
    </View>
  );
};

export default LawsBox;

const styles = StyleSheet.create({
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
