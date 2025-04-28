import { createContext, useState, useEffect } from 'react';
import LocalizedStrings from 'react-native-localization';
import * as RNLocalize from 'react-native-localize';
import en from '@/lib/lang/en.json';
import es from '@/lib/lang/es.json';

const DEFAULT_LANGUAGE = 'es';

const languages = { en, es };

const translations = new LocalizedStrings(languages);

export const LocalizationContext = createContext({
  translations,
  setAppLanguage: () => {},
  appLanguage: DEFAULT_LANGUAGE,
  initializeAppLanguage: () => {},
});

export const LocalizationProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [appLanguage, setAppLanguage] = useState(DEFAULT_LANGUAGE);

  const setLanguage = (language: string) => {
    translations.setLanguage(language);
    setAppLanguage(language);
  };

  const initializeAppLanguage = async () => {
    let localeCode = DEFAULT_LANGUAGE;
    const supportedLocaleCodes = translations.getAvailableLanguages();
    const phoneLocaleCodes = RNLocalize.getLocales().map(
      locale => locale.languageCode,
    );
    phoneLocaleCodes.some(code => {
      if (supportedLocaleCodes.includes(code)) {
        localeCode = code;
        return true;
      }
    });
    setLanguage(localeCode);
  };

  useEffect(() => {
    initializeAppLanguage();
  }, []);

  return (
    <LocalizationContext.Provider
      value={{
        translations,
        setAppLanguage: setLanguage,
        appLanguage,
        initializeAppLanguage,
      }}>
      {children}
    </LocalizationContext.Provider>
  );
};
