import { ProvidersItemSchema } from '@/components/complex/BoxProviderItem';

export type AppRootShema = {
  providers: undefined;
  support: undefined;
  providerDetail: {
    urlSlug: string;
    providerType: ProvidersItemSchema['providerType'];
  };
  supportDetail: {};
  welcome: undefined;
  welcomeForm: undefined;
};
