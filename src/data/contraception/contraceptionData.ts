import { AppRootShema } from '@/schemas/appRouterShemas';

export type ContraceptionKeys = 
  | 'contraception'
  | 'contraception_content'
  | 'compare_methods'
  | 'method_information'
  | 'i_had_unprotected_sex'
  | 'preparing_for_clinic'
  | 'talking_about_contraception'
  | 'learn_ec'
  | 'coercion'
  | 'what_if_no_method_works'
  | 'resources'
  | 'iud'
  | 'copper_uid'
  | 'implant'
  | 'shot'
  | 'patch'
  | 'pill'
  | 'ring'
  | 'other_barriers'
  | 'condom'
  | 'pull_out'
  | 'tubes_tied'
  | 'rhythm'
  | 'practicing_abstinence'
  | 'diaphragm'
  | 'spermicide'
  | 'withdrawal'
  | 'fertility_awareness'
  | 'what_is_it_p'
  | 'how_does_it_work_p'
  | 'advantages_p'
  | 'disadvantages_p'
  | 'what_is_it'
  | 'how_use_it'
  | 'pregnancy_prevention_effectiveness'
  | 'positive_negative_effect'
  | 'how_where_get_it'
  | 'who_shouldnt_use_it'
  | 'more_information'
  | 'iud_content_1'
  | 'iud_content_2'
  | 'iud_content_3'
  | 'iud_content_4'
  | 'iud_content_5'
  | 'iud_content_6'
  | 'iud_content_7'
  | 'bedsider_association'
  | 'copper_uid_content_1'
  | 'copper_uid_content_2'
  | 'copper_uid_content_3'
  | 'copper_uid_content_4'
  | 'copper_uid_content_5'
  | 'copper_uid_content_6'
  | 'copper_uid_content_7'
  | 'implant_content_1'
  | 'implant_content_2'
  | 'implant_content_3'
  | 'implant_content_4'
  | 'implant_content_5'
  | 'implant_content_6'
  | 'implant_content_7'
  | 'shot_content_1'
  | 'shot_content_2'
  | 'shot_content_3'
  | 'shot_content_4'
  | 'shot_content_5'
  | 'shot_content_6'
  | 'shot_content_7'
  | 'practicing_abstinence_content_7'
  | 'practicing_abstinence_content'
  | 'bedsider_association'
  | 'patch_content_1'
  | 'patch_content_2'
  | 'patch_content_3'
  | 'patch_content_4'
  | 'patch_content_5'
  | 'patch_content_6'
  | 'patch_content_7'
  | 'pill_content_1'
  | 'pill_content_2'
  | 'pill_content_3'
  | 'pill_content_4'
  | 'pill_content_5'
  | 'pill_content_6'
  | 'pill_content_7'
  | 'ring_content_1'
  | 'ring_content_2'
  | 'ring_content_3'
  | 'ring_content_4'
  | 'ring_content_5'
  | 'ring_content_6'
  | 'ring_content_7'
  | 'other_barriers_content_1'
  | 'other_barriers_content_2'
  | 'other_barriers_content_3'
  | 'other_barriers_content_4'
  | 'other_barriers_content_5'
  | 'other_barriers_content_6'
  | 'other_barriers_content_7'
  | 'condom_content_1'
  | 'condom_content_2'
  | 'condom_content_3'
  | 'condom_content_4'
  | 'condom_content_5'
  | 'condom_content_6'
  | 'condom_content_7'
  | 'pull_out_content_1'
  | 'pull_out_content_2'
  | 'pull_out_content_3'
  | 'pull_out_content_4'
  | 'pull_out_content_5'
  | 'pull_out_content_6'
  | 'pull_out_content_7'
  | 'tubes_tied_content_1'
  | 'tubes_tied_content_2'
  | 'tubes_tied_content_3'
  | 'tubes_tied_content_4'
  | 'tubes_tied_content_5'
  | 'tubes_tied_content_6'
  | 'tubes_tied_content_7'
  | 'rhythm_content_1'
  | 'rhythm_content_2'
  | 'rhythm_content_3'
  | 'rhythm_content_4'
  | 'rhythm_content_5'
  | 'rhythm_content_6'
  | 'rhythm_content_7'
  | 'emergency_contraception'
  | 'worried_about_sti'
  | 'worried_about_pregnancy'
  | 'concerned_sti_hiv'
  | 'concerned_pregnancy'
  | 'emergency_contraception_content_1'
  | 'concerned_sti_hiv_content'
  | 'concerned_sti_hiv_content_1'
  | 'sti_hiv_info'
  | 'concerned_pregnancy_content'
  | 'concerned_pregnancy_content_1'
  | 'pregnancy_info'
  | 'what_kinds_are_there'
  | 'how_does_it_work'
  | 'are_they_safe'
  | 'learn_ec_content_1'
  | 'learn_ec_content_2'
  | 'learn_ec_content_3'
  | 'learn_ec_content_4'
  | 'learn_ec_content_5'
  | 'learn_ec_content_6'
  | 'when_use_it'
  | 'learn_ec_content_7'
  | 'learn_ec_content_8'
  | 'sti_information'
  | 'preventing_sti'
  | 'getting_tested'
  | 'talking_to_partner'
  | 'stis_faqs'
  | 'sexuality_resources'
  | 'stis_description'
  | 'bacterial_vaginosis'
  | 'chlamydia'
  | 'herpes'
  | 'gonorrhea'
  | 'hiv_aids'
  | 'hpv'
  | 'syphilis'
  | 'trichomoniasis'
  | 'sti_short_info';

export interface SubSection {
  id: number;
  title: ContraceptionKeys;
  content: ContraceptionKeys;
  isExpandable: boolean;
  image?: {
    source: any;
    caption: ContraceptionKeys;
  };
  details?: {
    headerTitle?: ContraceptionKeys;
    sectionTitle?: ContraceptionKeys;
    image?: any;
    description?: ContraceptionKeys;
    subSections?: SubSection[];
    items?: Array<{
      id: number;
      title: ContraceptionKeys;
      image: any;
    }>;
  };
}

interface Section {
  id: number;
  title: ContraceptionKeys;
  content: Array<Record<string, never>>;
  route?: keyof AppRootShema;
  details?: {
    title?: ContraceptionKeys;
    sectionTitle?: ContraceptionKeys;
    headerTitle?: ContraceptionKeys;
    image?: any;
    description?: ContraceptionKeys;
    showDescription?: boolean;
    source?: ContraceptionKeys;
    route?: keyof AppRootShema;
    subSections?: SubSection[];
    links?: Array<{
      id: number;
      title: ContraceptionKeys;
      route: string;
    }>;
    resources?: Array<{
      id: number;
      title: ContraceptionKeys;
      links: Array<{
        text: string;
        url: string;
      }>;
    }>;
    products?: Array<{
      id: number;
      title: ContraceptionKeys;
      image: any;
      details?: {
        subSections?: SubSection[];
        description?: ContraceptionKeys;
        source?: ContraceptionKeys;
        route?: string;
      };
    }>;
  };
}

export const contraceptionData: {
  headerTitle: ContraceptionKeys;
  title: ContraceptionKeys;
  introduction: {
    text: ContraceptionKeys;
    image: any;
  };
  subheader?: ContraceptionKeys;
  sections: Section[];
} = {
  headerTitle: 'contraception',
  title: 'contraception',
  introduction: {
    text: 'contraception_content',
    image: require('@/assets/images/contraceptionIcon.png')
  },
  sections: [
    {
      id: 1,
      title: 'compare_methods',
      content: [{}],
      route: 'ContraceptionMethods'
    },
    {
      id: 2,
      title: 'method_information',
      content: [{}],
      route: 'ContraceptionInfo',
      details: {
        headerTitle: 'contraception',
        sectionTitle: 'method_information',
        image: require('@/assets/images/contraceptionIcon.png'),
        products: [
          {
            id: 1,
            title: 'iud',
            image: require('@/assets/images/diu.png'),
            details: {
              subSections: [
                {
                  id: 1,
                  title: 'what_is_it',
                  content: 'iud_content_1',
                  isExpandable: true
                },
                {
                  id: 2,
                  title: 'how_use_it',
                  content: 'iud_content_2',
                  isExpandable: true
                },
                {
                  id: 3,
                  title: 'pregnancy_prevention_effectiveness',
                  content: 'iud_content_3',
                  isExpandable: true
                },
                {
                  id: 4,
                  title: 'positive_negative_effect',
                  content: 'iud_content_4',
                  isExpandable: true
                },
                {
                  id: 5,
                  title: 'how_where_get_it',
                  content: 'iud_content_5',
                  isExpandable: true
                },
                {
                  id: 6,
                  title: 'who_shouldnt_use_it',
                  content: 'iud_content_6',
                  isExpandable: true
                },
                {
                  id: 7,
                  title: 'more_information',
                  content: 'iud_content_7',
                  isExpandable: true
                }
              ],
              source: 'bedsider_association'
            }
          },
          {
            id: 2,
            title: 'copper_uid',
            image: require('@/assets/images/copper_diu.png'),
            details: {
              subSections: [
                {
                  id: 1,
                  title: 'what_is_it',
                  content: 'copper_uid_content_1',
                  isExpandable: true
                },
                {
                  id: 2,
                  title: 'how_use_it',
                  content: 'copper_uid_content_2',
                  isExpandable: true
                },
                {
                  id: 3,
                  title: 'pregnancy_prevention_effectiveness',
                  content: 'copper_uid_content_3',
                  isExpandable: true
                },
                {
                  id: 4,
                  title: 'positive_negative_effect',
                  content: 'copper_uid_content_4',
                  isExpandable: true
                },
                {
                  id: 5,
                  title: 'how_where_get_it',
                  content: 'copper_uid_content_5',
                  isExpandable: true
                },
                {
                  id: 6,
                  title: 'who_shouldnt_use_it',
                  content: 'copper_uid_content_6',
                  isExpandable: true
                },
                {
                  id: 7,
                  title: 'more_information',
                  content: 'copper_uid_content_7',
                  isExpandable: true
                }
              ],
              source: 'bedsider_association'
            }
          },
          {
            id: 3,
            title: 'implant',
            image: require('@/assets/images/implante.png'),
            details: {
              subSections: [
                {
                  id: 1,
                  title: 'what_is_it',
                  content: 'implant_content_1',
                  isExpandable: true 
                },
                {
                  id: 2,
                  title: 'how_use_it',
                  content: 'implant_content_2',
                  isExpandable: true
                },
                {
                  id: 3,
                  title: 'pregnancy_prevention_effectiveness',
                  content: 'implant_content_3',
                  isExpandable: true
                },
                {
                  id: 4,
                  title: 'positive_negative_effect',
                  content: 'implant_content_4',
                  isExpandable: true
                },
                {
                  id: 5,
                  title: 'how_where_get_it',
                  content: 'implant_content_5',
                  isExpandable: true
                },
                {
                  id: 6,
                  title: 'who_shouldnt_use_it',
                  content: 'implant_content_6',
                  isExpandable: true
                },
                {
                  id: 7,
                  title: 'more_information',
                  content: 'implant_content_7',
                  isExpandable: true
                }
              ],
              source: 'bedsider_association'
            }
          },
          {
            id: 4,
            title: 'shot',
            image: require('@/assets/images/shot.png'),
            details: {
              subSections: [
                {
                  id: 1,
                  title: 'what_is_it',
                  content: 'shot_content_1',
                  isExpandable: true
                },
                {
                  id: 2,
                  title: 'how_use_it',
                  content: 'shot_content_2',
                  isExpandable: true
                },
                {
                  id: 3,
                  title: 'pregnancy_prevention_effectiveness',
                  content: 'shot_content_3',
                  isExpandable: true
                },
                {
                  id: 4,
                  title: 'positive_negative_effect',
                  content: 'shot_content_4',
                  isExpandable: true
                },
                {
                  id: 5,
                  title: 'how_where_get_it',
                  content: 'shot_content_5',
                  isExpandable: true
                },
                {
                  id: 6,
                  title: 'who_shouldnt_use_it',
                  content: 'shot_content_6',
                  isExpandable: true
                },
                {
                  id: 7,
                  title: 'more_information',
                  content: 'shot_content_7',
                  isExpandable: true
                }
              ],
              source: 'bedsider_association'
            }
          },
          {
            id: 5,
            title: 'patch',
            image: require('@/assets/images/path.png'),
            details: {
              subSections: [
                {
                  id: 1,
                  title: 'what_is_it',
                  content: 'patch_content_1',
                  isExpandable: true
                },
                {
                  id: 2,
                  title: 'how_use_it',
                  content: 'patch_content_2',
                  isExpandable: true
                },
                {
                  id: 3,
                  title: 'pregnancy_prevention_effectiveness',
                  content: 'patch_content_3',
                  isExpandable: true
                },
                {
                  id: 4,
                  title: 'positive_negative_effect',
                  content: 'patch_content_4',
                  isExpandable: true
                },
                {
                  id: 5,
                  title: 'how_where_get_it',
                  content: 'patch_content_5',
                  isExpandable: true
                },
                {
                  id: 6,
                  title: 'who_shouldnt_use_it',
                  content: 'patch_content_6',
                  isExpandable: true
                },
                {
                  id: 7,
                  title: 'more_information',
                  content: 'patch_content_7',
                  isExpandable: true
                }
              ],
              source: 'bedsider_association'
            }
          },
          {
            id: 6,
            title: 'pill',
            image: require('@/assets/images/pill.png'),
            details: {
              subSections: [
                {
                  id: 1,
                  title: 'what_is_it',
                  content: 'pill_content_1',
                  isExpandable: true
                },
                {
                  id: 2,
                  title: 'how_use_it',
                  content: 'pill_content_2',
                  isExpandable: true
                },
                {
                  id: 3,
                  title: 'pregnancy_prevention_effectiveness',
                  content: 'pill_content_3',
                  isExpandable: true
                },
                {
                  id: 4,
                  title: 'positive_negative_effect',
                  content: 'pill_content_4',
                  isExpandable: true
                },
                {
                  id: 5,
                  title: 'how_where_get_it',
                  content: 'pill_content_5',
                  isExpandable: true
                },
                {
                  id: 6,
                  title: 'who_shouldnt_use_it',
                  content: 'pill_content_6',
                  isExpandable: true
                },
                {
                  id: 7,
                  title: 'more_information',
                  content: 'pill_content_7',
                  isExpandable: true
                }
              ],
              source: 'bedsider_association'
            }
          },
          {
            id: 7,
            title: 'ring',
            image: require('@/assets/images/ring.png'),
            details: {
              subSections: [
                {
                  id: 1,
                  title: 'what_is_it',
                  content: 'ring_content_1',
                  isExpandable: true
                },
                {
                  id: 2,
                  title: 'how_use_it',
                  content: 'ring_content_2',
                  isExpandable: true
                },
                {
                  id: 3,
                  title: 'pregnancy_prevention_effectiveness',
                  content: 'ring_content_3',
                  isExpandable: true
                },
                {
                  id: 4,
                  title: 'positive_negative_effect',
                  content: 'ring_content_4',
                  isExpandable: true
                },
                {
                  id: 5,
                  title: 'how_where_get_it',
                  content: 'ring_content_5',
                  isExpandable: true
                },
                {
                  id: 6,
                  title: 'who_shouldnt_use_it',
                  content: 'ring_content_6',
                  isExpandable: true
                },
                {
                  id: 7,
                  title: 'more_information',
                  content: 'ring_content_7',
                  isExpandable: true
                }
              ],
              source: 'bedsider_association'
            }
          },
          {
            id: 8,
            title: 'other_barriers',
            image: require('@/assets/images/other_barriers.png'),
            details: {
              subSections: [
                {
                  id: 1,
                  title: 'what_is_it',
                  content: 'other_barriers_content_1',
                  isExpandable: true
                },
                {
                  id: 2,
                  title: 'how_use_it',
                  content: 'other_barriers_content_2',
                  isExpandable: true
                },
                {
                  id: 3,
                  title: 'pregnancy_prevention_effectiveness',
                  content: 'other_barriers_content_3',
                  isExpandable: true
                },
                {
                  id: 4,
                  title: 'positive_negative_effect',
                  content: 'other_barriers_content_4',
                  isExpandable: true
                },
                {
                  id: 5,
                  title: 'how_where_get_it',
                  content: 'other_barriers_content_5',
                  isExpandable: true
                },
                {
                  id: 6,
                  title: 'who_shouldnt_use_it',
                  content: 'other_barriers_content_6',
                  isExpandable: true
                },
                {
                  id: 7,
                  title: 'more_information',
                  content: 'other_barriers_content_7',
                  isExpandable: true
                }
              ],
              source: 'bedsider_association'
            }
          },
          {
            id: 9,
            title: 'condom',
            image: require('@/assets/images/condom.png'),
            details: {
              subSections: [
                {
                  id: 1,
                  title: 'what_is_it',
                  content: 'condom_content_1',
                  isExpandable: true
                },
                {
                  id: 2,
                  title: 'how_use_it',
                  content: 'condom_content_2',
                  isExpandable: true
                },
                {
                  id: 3,
                  title: 'pregnancy_prevention_effectiveness',
                  content: 'condom_content_3',
                  isExpandable: true
                },
                {
                  id: 4,
                  title: 'positive_negative_effect',
                  content: 'condom_content_4',
                  isExpandable: true
                },
                {
                  id: 5,
                  title: 'how_where_get_it',
                  content: 'condom_content_5',
                  isExpandable: true
                },
                {
                  id: 6,
                  title: 'who_shouldnt_use_it',
                  content: 'condom_content_6',
                  isExpandable: true
                },
                {
                  id: 7,
                  title: 'more_information',
                  content: 'condom_content_7',
                  isExpandable: true
                }
              ],
              source: 'bedsider_association'
            }
          },
          {
            id: 10,
            title: 'pull_out',
            image: require('@/assets/images/pull_out.png'),
            details: {
              subSections: [
                {
                  id: 1,
                  title: 'what_is_it',
                  content: 'pull_out_content_1',
                  isExpandable: true
                },
                {
                  id: 2,
                  title: 'how_use_it',
                  content: 'pull_out_content_2',
                  isExpandable: true
                },
                {
                  id: 3,
                  title: 'pregnancy_prevention_effectiveness',
                  content: 'pull_out_content_3',
                  isExpandable: true
                },
                {
                  id: 4,
                  title: 'positive_negative_effect',
                  content: 'pull_out_content_4',
                  isExpandable: true
                },
                {
                  id: 5,
                  title: 'how_where_get_it',
                  content: 'pull_out_content_5',
                  isExpandable: true
                },
                {
                  id: 6,
                  title: 'who_shouldnt_use_it',
                  content: 'pull_out_content_6',
                  isExpandable: true
                },
                {
                  id: 7,
                  title: 'more_information',
                  content: 'pull_out_content_7',
                  isExpandable: true
                }
              ],
              source: 'bedsider_association'
            }
          },
          {
            id: 11,
            title: 'tubes_tied',
            image: require('@/assets/images/trompes.png'),
            details: {
              subSections: [
                {
                  id: 1,
                  title: 'what_is_it',
                  content: 'tubes_tied_content_1',
                  isExpandable: true
                },
                {
                  id: 2,
                  title: 'how_use_it',
                  content: 'tubes_tied_content_2',
                  isExpandable: true
                },
                {
                  id: 3,
                  title: 'pregnancy_prevention_effectiveness',
                  content: 'tubes_tied_content_3',
                  isExpandable: true
                },
                {
                  id: 4,
                  title: 'positive_negative_effect',
                  content: 'tubes_tied_content_4',
                  isExpandable: true
                },
                {
                  id: 5,
                  title: 'how_where_get_it',
                  content: 'tubes_tied_content_5',
                  isExpandable: true
                },
                {
                  id: 6,
                  title: 'who_shouldnt_use_it',
                  content: 'tubes_tied_content_6',
                  isExpandable: true
                },
                {
                  id: 7,
                  title: 'more_information',
                  content: 'tubes_tied_content_7',
                  isExpandable: true
                }
              ],
              source: 'bedsider_association'
            }
          },
          {
            id: 12,
            title: 'rhythm',
            image: require('@/assets/images/observation.png'),
            details: {
              subSections: [
                {
                  id: 1,
                  title: 'what_is_it',
                  content: 'rhythm_content_1',
                  isExpandable: true
                },
                {
                  id: 2,
                  title: 'how_use_it',
                  content: 'rhythm_content_2',
                  isExpandable: true
                },
                {
                  id: 3,
                  title: 'pregnancy_prevention_effectiveness',
                  content: 'rhythm_content_3',
                  isExpandable: true
                },
                {
                  id: 4,
                  title: 'positive_negative_effect',
                  content: 'rhythm_content_4',
                  isExpandable: true
                },
                
                {
                  id: 5,
                  title: 'who_shouldnt_use_it',
                  content: 'rhythm_content_5',
                  isExpandable: true
                },
                {
                  id: 6,
                  title: 'more_information',
                  content: 'rhythm_content_6',
                  isExpandable: true
                }
              ],
              source: 'bedsider_association'
            }
          },
          {
            id: 13,
            title: 'practicing_abstinence',
            image: require('@/assets/images/abstinence.png'),
            details: {
              description: 'practicing_abstinence_content',
              source: 'bedsider_association'
            }
          }
        ]
      }
    },
    {
      id: 3,
      title: 'i_had_unprotected_sex',
      content: [{}],
      route: 'EmergencyContraception',
      details: {
        headerTitle: 'i_had_unprotected_sex',
        sectionTitle: 'i_had_unprotected_sex',
        image: require('@/assets/images/contraceptionIcon.png'),
        description: 'emergency_contraception',
        subSections: [
          {
            id: 1,
            title: 'learn_ec',
            content: 'emergency_contraception_content_1',
            isExpandable: false,
            image: {
              source: require('@/assets/images/contraceptionIcon.png'),
              caption: 'learn_ec'
            },
            details: {
              headerTitle: 'contraception',
              sectionTitle: 'learn_ec',
              image: require('@/assets/images/contraceptionIcon.png'),
              subSections: [
                {
                  id: 1,
                  title: 'how_use_it',
                  content: 'learn_ec_content_1',
                  isExpandable: true
                },
                {
                  id: 2,
                  title: 'what_kinds_are_there',
                  content: 'learn_ec_content_2',
                  isExpandable: true
                },
                {
                  id: 3,
                  title: 'when_use_it',
                  content: 'learn_ec_content_3',
                  isExpandable: true
                },
                {
                  id: 4,
                  title: 'how_does_it_work',
                  content: 'learn_ec_content_4',
                  isExpandable: true
                },
                {
                  id: 5,
                  title: 'positive_negative_effect',
                  content: 'learn_ec_content_5',
                  isExpandable: true
                },
                {
                  id: 6,
                  title: 'how_where_get_it',
                  content: 'learn_ec_content_6',
                  isExpandable: true
                },
                {
                  id: 7,
                  title: 'are_they_safe',
                  content: 'learn_ec_content_7',
                  isExpandable: true
                },
                {
                  id: 8,
                  title: 'who_shouldnt_use_it',
                  content: 'learn_ec_content_8',
                  isExpandable: true
                }
              ]
            }
          },
          {
            id: 2,
            title: 'concerned_sti_hiv',
            content: 'concerned_sti_hiv_content',
            isExpandable: false,
            image: {
              source: require('@/assets/images/stisIcon.png'),
              caption: 'concerned_sti_hiv'
            },
            details: {
              headerTitle: 'contraception',
              sectionTitle: 'concerned_sti_hiv',
              image: require('@/assets/images/stisIcon.png'),
              description: 'stis_description',
              subSections: [
                {
                  id: 1,
                  title: 'sti_short_info',
                  content: 'concerned_sti_hiv_content_1',
                  isExpandable: true
                },
                {
                  id: 2,
                  title: 'preventing_sti',
                  content: 'concerned_sti_hiv_content_1',
                  isExpandable: true
                },
                {
                  id: 3,
                  title: 'getting_tested',
                  content: 'concerned_sti_hiv_content_1',
                  isExpandable: true
                },
                {
                  id: 4,
                  title: 'talking_to_partner',
                  content: 'concerned_sti_hiv_content_1',
                  isExpandable: true
                },
                {
                  id: 5,
                  title: 'stis_faqs',
                  content: 'concerned_sti_hiv_content_1',
                  isExpandable: true
                }
              ]
            }
          },
          {
            id: 3,
            title: 'concerned_pregnancy',
            content: 'concerned_pregnancy_content',
            isExpandable: false,
            image: {
              source: require('@/assets/images/contraceptionIcon.png'),
              caption: 'concerned_pregnancy'
            },
            details: {
              headerTitle: 'contraception',
              sectionTitle: 'concerned_pregnancy',
              image: require('@/assets/images/contraceptionIcon.png'),
              description: 'concerned_pregnancy_content',
              subSections: [
                {
                  id: 1,
                  title: 'pregnancy_info',
                  content: 'concerned_pregnancy_content_1',
                  isExpandable: true
                }
              ]
            }
          }
        ]
      }
    },
    {
      id: 4,
      title: 'preparing_for_clinic',
      content: [{}],
      route: 'ComingSoon'
    },
    {
      id: 5,
      title: 'talking_about_contraception',
      content: [{}],
      route: 'ComingSoon'
    },
    {
      id: 6,
      title: 'coercion',
      content: [{}],
      route: 'ComingSoon'
    },
    {
      id: 7,
      title: 'what_if_no_method_works',
      content: [{}],
      route: 'ComingSoon'
    },
    {
      id: 8,
      title: 'resources',
      content: [{}],
      route: 'ComingSoon'
    }
  ]
};