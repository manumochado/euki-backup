import { ProvidersItemSchema } from '@/components/complex/BoxProviderItem';

export type AppRootShema = {
  providers: {
    from?: string;
  };
  support: undefined;
  providerDetail: {
    urlSlug: string;
    providerType: ProvidersItemSchema['providerType'];
    state?: string;
    distance?: number;
    stateName?: string[];
    medLmpOverride?: number;
  };
  supportDetail: {
    urlSlug: string;
  };
  welcome: undefined;
  welcomeForm: undefined;
  WebViewPage: {
    url: string;
  };
  InfoSection: {
    onFinished?: () => void;
  };
  Menstruation: undefined;
  MenstruationDetail: {
    sectionId: number;
  };
  MenstrualCycle: undefined;
};
