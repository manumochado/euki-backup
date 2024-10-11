import { ProvidersItemSchema } from '@/components/complex/BoxProviderItem';

export type AppRootShema = {
  providers: undefined;
  support: undefined;
  providerDetail: {
    urlSlug: string;
    providerType: ProvidersItemSchema['providerType'];
  };
  supportDetail: {
    urlSlug: string;
  };
  welcome: undefined;
  welcomeForm: undefined;
  WebViewPage: {
    url: string;
  };
};
