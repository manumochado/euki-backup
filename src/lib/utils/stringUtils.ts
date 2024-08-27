import { KeyValueType } from '@/schemas/commonShemas';

const convertToSentence = (string: string): string => {
  let words = string.split('_');
  words = words.map(word => word.charAt(0).toUpperCase() + word.slice(1));
  return words.join(' ');
};

const convertToQuery = (data: Array<KeyValueType>): string => {
  if (data.length === 0) return '';

  const queryString = data
    .map(
      item =>
        `${encodeURIComponent(item.key)}=${encodeURIComponent(item.value)}`,
    )
    .join('&');
  return `?${queryString}`;
};

export { convertToSentence, convertToQuery };
