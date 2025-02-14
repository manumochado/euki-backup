interface TranslationsType extends Record<MenstruationKeys, string> {
  // ... resto de las propiedades existentes
}

export const LocalizationContext = createContext<{
  translations: TranslationsType;
  // ... resto del contexto
}>(/* ... */); 