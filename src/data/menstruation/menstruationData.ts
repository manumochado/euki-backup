export type MenstruationKeys = 
  | 'information'
  | 'menstruation_period'
  | 'menstruation_period_content'
  | 'menstrual_cycle_101_content'
  | 'menstrual_cycle_101'
  | 'what_is_a_regular_period'
  | 'what_is_a_regular_period_content'
  | 'quiz'
  | 'menstruation_quiz_instructions'
  | 'what_happens_during_a_period'
  | 'what_happens_during_a_period_content'
  | 'mental_and_emotional_health'
  | 'mental_and_emotional_health_content'
  | 'how_does_birth_control_affect_my_cycle'
  | 'how_does_birth_control_affect_my_cycle_content'
  | 'resources'
  | 'know_your_body'
  | 'know_your_body_content'
  | 'know_your_body_image_caption'
  | 'ovulation'
  | 'ovulation_content'
  | 'menstruation'
  | 'menstruation_content'
  | 'first_period_to_last_period'
  | 'product_quiz'
  | 'menstrual_products'
  | 'symptom_management'
  | 'menstruation_related_disorders';

interface SubSection {
  id: number;
  title: MenstruationKeys;
  content: MenstruationKeys;
  isExpandable: boolean;
  image?: {
    source: any;
    caption: MenstruationKeys;
  };
}

interface Section {
  id: number;
  title: MenstruationKeys;
  content: Array<Record<string, never>>;
  details?: {
    image: any;
    description: MenstruationKeys;
    subSections: SubSection[];
  };
}

export const menstruationData: {
  headerTitle: MenstruationKeys;
  title: MenstruationKeys;
  introduction: {
    text: MenstruationKeys;
    image: any;
  };
  subheader: MenstruationKeys;
  sections: Section[];
} = {
  headerTitle: 'information',
  title: 'menstruation_period',
  introduction: {
    text: 'menstruation_period_content',
    image: require('@/assets/images/menstruacionIcon.png')
  },
  subheader: 'menstrual_cycle_101_content',
  sections: [
    {
      id: 1,
      title: 'menstrual_cycle_101',
      content: [{}],
      details: {
        image: require('@/assets/images/menstrualCycleImage.png'),
        description: 'menstrual_cycle_101_content',
        subSections: [
          {
            id: 1,
            title: 'know_your_body',
            content: 'know_your_body_content',
            isExpandable: true,
            image: {
              source: require('@/assets/images/reproductive_organs.png'),
              caption: 'know_your_body_image_caption'
            }
          },
          {
            id: 2,
            title: 'ovulation',
            content: 'ovulation_content',
            isExpandable: true
          },
          {
            id: 3,
            title: 'menstruation',
            content: 'menstruation_content',
            isExpandable: true
          },
          {
            id: 4,
            title: 'how_does_birth_control_affect_my_cycle',
            content: 'how_does_birth_control_affect_my_cycle_content',
            isExpandable: true
          },
          {
            id: 5,
            title: 'what_is_a_regular_period',
            content: 'what_is_a_regular_period_content',
            isExpandable: true
          },
          {
            id: 6,
            title: 'what_happens_during_a_period',
            content: 'what_happens_during_a_period_content',
            isExpandable: true
          },
          {
            id: 7,
            title: 'mental_and_emotional_health',
            content: 'mental_and_emotional_health_content',
            isExpandable: true
          }
        ]
      }
    },
    {
      id: 2,
      title: 'first_period_to_last_period',
      content: [{}]
    },
    {
      id: 3,
      title: 'product_quiz',
      content: [{}]
    },
    {
      id: 4,
      title: 'menstrual_products',
      content: [{}]
    },
    {
      id: 5,
      title: 'symptom_management',
      content: [{}]
    },
    {
      id: 6,
      title: 'menstruation_related_disorders',
      content: [{}]
    },
    {
      id: 7,
      title: 'how_does_birth_control_affect_my_cycle',
      content: [{}]
    },
    {
      id: 8,
      title: 'resources',
      content: [{}]
    }
  ]
}; 