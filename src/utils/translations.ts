import { LocalizedStrings } from 'react-native-localization';

export const getTranslation = (
  translations: LocalizedStrings<any>, 
  key: string
): string => {
  if (!key) return '';
  if (!translations[key]) {
    console.warn(`Translation missing for key: ${key}`);
    return key;
  }
  return String(translations[key]);
}; 