import { KeyValueType } from '@/schemas/commonShemas';

const convertToSentence = (string: string): string => {
  const pascalCamelRegex = /([a-z])([A-Z])/g;

  const camelCaseString = string.replace(/_/g, ' ');

  const spacedString = camelCaseString.replace(pascalCamelRegex, '$1 $2');

  const capitalizedString =
    spacedString.charAt(0).toUpperCase() + spacedString.slice(1).toLowerCase();

  return capitalizedString;
};

const convertToQuery = (params: KeyValueType): string => {
  if (!params) {
    return '';
  }

  const queryString = Object.entries(params)
    .map(([key, value]) => {
      return `${encodeURIComponent(key)}=${encodeURIComponent(
        value.toString(),
      )}`;
    })
    .join('&');
  return `?${queryString}`;
};

const transformToPhoneNumber = (number: string): string => {
  const digitsOnly = number.replace(/\D/g, '');
  return `tel:+${digitsOnly}`;
};

export { convertToSentence, convertToQuery, transformToPhoneNumber };
