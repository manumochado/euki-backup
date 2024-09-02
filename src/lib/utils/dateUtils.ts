import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);

interface GestationalAge {
  weeks: number;
  days: number;
}

const isValidDate = (date: string): boolean => {
  return dayjs(date, 'YYYY-MM-DD', true).isValid();
};

// export const calculateGestationalAge = (
//   dueDate: string,
// ): GestationalAge | null => {
//   if (!isValidDate(dueDate)) {
//     throw new Error("Ivalid Date format should be 'YYYY-MM-DD'");
//   }

//   const today = dayjs();
//   const dueDay = dayjs(dueDate);

//   const diffInDays = today.diff(dueDay, 'day');
//   const weeks = Math.floor(diffInDays / 7);
//   const days = diffInDays % 7;

//   console.log(dueDate,{
//     weeks,
//     days,
//   });

//   return {
//     weeks,
//     days,
//   };
// };

export const calculateGestationalAge = (
  dateString: string,
): { weeks: number; days: number } => {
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
};
