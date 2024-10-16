import { FC } from 'react';
import { StyleSheet } from 'react-native';
import DateTimePicker from 'react-native-ui-datepicker';
import {
  DatePickerSingleProps,
  DatePickerRangeProps,
  DatePickeMultipleProps,
} from 'react-native-ui-datepicker/src/DateTimePicker';
import Colors from '@/lib/constants/Colors';

type DatePickerProps =
  | DatePickerSingleProps
  | DatePickerRangeProps
  | DatePickeMultipleProps;

const DatePicker: FC<DatePickerProps> = (props: DatePickerProps) => {
  return (
    <DateTimePicker
      selectedItemColor={Colors.light.primary}
      headerButtonColor={Colors.light.primary}
      // headerButtonsPosition={'right'}
      calendarTextStyle={styles.calendarTextStyle}
      dayContainerStyle={styles.dayContainerStyle}
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  calendarTextStyle: { fontSize: 16, color: Colors.black },
  dayContainerStyle: { width: 45, minHeight: 45 },
});

export default DatePicker;
