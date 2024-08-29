import { ProvidersItemSchema } from '@/components/complex/BoxProviderItem';

export type AppRootShema = {
  providers: undefined;
  providerDetail: {
    urlSlug: string;
    providerType: ProvidersItemSchema['providerType'];
  };
  welcome: undefined;
};
