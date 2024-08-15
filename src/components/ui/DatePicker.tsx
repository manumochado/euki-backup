import DateTimePicker from 'react-native-ui-datepicker';
import dayjs from 'dayjs';
import { useState } from 'react';
import Colors from '@/lib/constants/Colors';

const DatePicker: React.FC = () => {
  const [date, setDate] = useState(dayjs());

  const handleDateChange = (params: any) => {
    if (params.date) {
      setDate(dayjs(params.date));
    }
  };

  return (
    <DateTimePicker
      mode="single"
      date={date.toDate()}
      onChange={handleDateChange}
      selectedItemColor={Colors.light.primary}
      headerButtonColor={Colors.light.primary}
      headerButtonsPosition={'right'}
      calendarTextStyle={{ fontSize: 16, color: Colors.black }}
      dayContainerStyle={{ width: 45, minHeight: 45 }}
    />
  );
};

// const styles = StyleSheet.create({

// });

export default DatePicker;
