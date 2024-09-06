import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import { YYYYMMDD } from '@/lib/constants/dateConstants';

dayjs.extend(customParseFormat);

type GestationalAge = {
  weeks: number;
  days: number;
};

export const isValidDate = (date: string): boolean => {
  return dayjs(date, YYYYMMDD, true).isValid();
};

export const calculateGestationalAge = (
  dateString: string,
): GestationalAge | undefined => {
  if (isValidDate(dateString)) {
    const inputDate = new Date(dateString);
    const currentDate = new Date();

    const diffInMilliseconds = currentDate.getTime() - inputDate.getTime();
    const diffInDays = Math.floor(diffInMilliseconds / (1000 * 60 * 60 * 24));

    const weeks = Math.floor(diffInDays / 7);
    const days = diffInDays % 7;

    return {
      weeks: weeks,
      days: days,
    };
  } else {
    return undefined;
  }
};
