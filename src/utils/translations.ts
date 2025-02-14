import { LocalizedStrings } from 'react-native-localization';

export const getTranslation = (
  translations: LocalizedStrings<any>, 
  key: string
): string => {
  return String(translations[key as keyof typeof translations]);
}; 