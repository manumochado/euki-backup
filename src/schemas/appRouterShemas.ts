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
  AbortionSection: undefined;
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
  MenstruationPeriods: undefined;
  Menarquia: undefined;
  Menopausia: undefined;
  ComingSoon: undefined;
  MenstrualProducts: undefined;
  MenstrualProductDetail: {
    productId: number;
    fromSurvey: boolean;
  };
  SymptomManagement: undefined;
  MenstruationRelatedDisorders: undefined;
  MenstruationFAQs: undefined;
  Resources: undefined;
  Contraception: undefined;
  ContraceptionMethods: undefined;
  ContraceptionComingSoon: undefined;
  ContraceptionInfo: undefined;
  ContraceptionMethodDetail: {
    methodId: number;
  };
  SectionDetail: {
    headerTitle: string;
    backTitle: string;
    mainImage: any;
    description?: string;
    items: Array<{
      id: number;
      title: string;
      isExpandable: boolean;
      content?: string;
      route?: keyof AppRootShema;
      routeParams?: Record<string, any>;
    }>;
  };
  ContraceptionSection: {
    type: 'compare_methods' | 'methods_info' | 'unprotected_sex' | 'clinic_visit' | 'talk_about_contraception' | 'coercion' | 'no_method_works';
  };
  STIGrid: undefined;
  STIDetail: {
    title: string;
    backTitle: string;
    content: string;
    mainImage: any;
    items: any;
  };
  ScreenInfo: {
    headerTitle: string;
    backTitle: string;
    mainImage: any;
    description?: string;
    source?: string;
    cards?: boolean;
    cardsTwo?: boolean;
    links?: Array<{
      text: string;
      url: string;
    }>;
    items?: Array<{
      id: number;
      title: string;
      content: string;
      isExpandable: boolean;
    }>;
  };
  HelloWorld: undefined;
  AbortionTypes: undefined;
  Medinfo: {
    title: string;
    text1: string;
    text2: string;
    text3: string;
    text4: string;
    text5: string;
    text6: string;
    text7: string;
    source: string;
    image1: any;
    image2: any;
    image3: any;
    image4: any;
    image5: any;
    image6: any;
    buttonText: string;
    backTitle: string;
  };
  MedinfoDetail: {
    title: string;
    text1: string;
    text2: string;
    text3: string;
    text4: string;
    text5: string;
    text6: string;
    source: string;
    image1: any;
    image2: any;
    image3: any;
    image4: any;
    image5: any;
    buttonText: string;
    backTitle: string;
  };
  MediClinicPage: {
    title: string;
    text1: string;
    text2: string;
    text3: string;
    text4: string;
    source: string;
    image1: any;
    image2: any;
    image3: any;
    image4: any;
    buttonText: string;
    backTitle: string;
  };
  MediClinicPageDetail: {
    title: string;
    text1: string;
    text2: string;
    text3: string;
    text4: string;
    source: string;
    image1: any;
    image2: any;
    image3: any;
    image4: any;
    buttonText: string;
    backTitle: string;
  };
  MenstruationSurvey: undefined;
  Bookmarks: undefined;
};
