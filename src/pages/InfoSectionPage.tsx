import { FC, useEffect, useContext, useState, useRef } from 'react';
import {
  Dimensions,
  Pressable,
  StyleSheet,
  View,
  ScrollView,
  Image,
  NativeModules,
  Platform,
  Animated,
  PanResponder,
  GestureResponderEvent,
  LayoutAnimation,
  UIManager,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppRootShema } from '@/schemas/appRouterShemas';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LocalizationContext } from '@/components/ui/Translations';

import { Text } from '@/components/ui/CustomText';
import { Button } from '@/components/ui/Button';
import Colors from '@/lib/constants/Colors';
import React from 'react';
import ShapeIcon from '@/assets/images/svg/shapeIcon.svg';
import BookmarkIcon from '@/assets/images/svg/BookmarkIcon.svg';

interface InfoSectionPageProps {
  onFinished?: () => void;
}

interface MenuItem {
  id: number;
  title: string;
  imageUrl: any;
  color: string;
  isVisible: boolean;
  order: number;
}

const MENU_ITEMS_KEY = 'euky-menu-items';

async function loadMenuItemsFromStorage() {
  try {
    const stored = await AsyncStorage.getItem(MENU_ITEMS_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        console.log('CARGADO DE STORAGE:', parsed);
        return parsed;
      }
    }
  } catch (e) {
    console.error('Error leyendo menuItems del storage', e);
  }
  return null;
}

async function saveMenuItemsToStorage(items) {
  try {
    await AsyncStorage.setItem(MENU_ITEMS_KEY, JSON.stringify(items));
    console.log('GUARDADO EN STORAGE:', items);
  } catch (e) {
    console.error('Error guardando menuItems en storage', e);
  }
}

function restoreImageUrl(item) {
  switch (item.id) {
    case 1:
      return { ...item, imageUrl: require('@/assets/images/menstruacionIcon.png') };
    case 2:
      return { ...item, imageUrl: require('@/assets/images/abortionIcon.png') };
    case 3:
      return { ...item, imageUrl: require('@/assets/images/contraceptionIcon.png') };
    case 4:
      return { ...item, imageUrl: require('@/assets/images/stisIcon.png') };
    case 5:
      return { ...item, imageUrl: require('@/assets/images/sexualityIcon.png') };
    case 6:
      return { ...item, imageUrl: require('@/assets/images/pregnancyIcon.png') };
    case 7:
      return { ...item, imageUrl: require('@/assets/images/miscarriageIcon.png') };
    default:
      return item;
  }
}

const InfoSectionPage: FC<InfoSectionPageProps> = ({ onFinished }) => {
  const navigation = useNavigation<NativeStackNavigationProp<AppRootShema>>();
  const { translations } = useContext(LocalizationContext);
  const [isEditMode, setIsEditMode] = useState(false);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  // Cargar al montar
  useEffect(() => {
    (async () => {
      const loaded = await loadMenuItemsFromStorage();
      if (loaded) {
        setMenuItems(loaded.map(restoreImageUrl));
      } else {
        // Si no hay nada en storage, usar los items por defecto
        setMenuItems([
          {
            id: 1,
            title: translations.info_section_menstruation,
            imageUrl: require('@/assets/images/menstruacionIcon.png'),
            color: '#FF6347',
            isVisible: true,
            order: 1,
          },
          {
            id: 2,
            title: translations.info_section_abortion,
            imageUrl: require('@/assets/images/abortionIcon.png'),
            color: '#90EE90',
            isVisible: true,
            order: 2,
          },
          {
            id: 3,
            title: translations.info_section_contraceptives,
            imageUrl: require('@/assets/images/contraceptionIcon.png'),
            color: '#4682B4',
            isVisible: true,
            order: 3,
          },
          {
            id: 4,
            title: translations.info_section_stis,
            imageUrl: require('@/assets/images/stisIcon.png'),
            color: '#32CD32',
            isVisible: true,
            order: 4,
          },
          {
            id: 5,
            title: translations.info_section_sexuality,
            imageUrl: require('@/assets/images/sexualityIcon.png'),
            color: '#FFD700',
            isVisible: true,
            order: 5,
          },
          {
            id: 6,
            title: translations.info_section_pregnancy,
            imageUrl: require('@/assets/images/pregnancyIcon.png'),
            color: '#1E90FF',
            isVisible: true,
            order: 6,
          },
          {
            id: 7,
            title: translations.info_section_miscarriage,
            imageUrl: require('@/assets/images/miscarriageIcon.png'),
            color: '#32CD32',
            isVisible: true,
            order: 7,
          },
        ]);
      }
    })();
  }, []);

  // Guardar cada vez que cambian
  useEffect(() => {
    if (menuItems.length > 0) {
      saveMenuItemsToStorage(menuItems);
    }
  }, [menuItems]);

  // PanResponder global para drag and drop
  const pan = useRef(new Animated.ValueXY()).current;
  const [draggedCardLayout, setDraggedCardLayout] = useState<{ x: number; y: number } | null>(null);
  const [draggedId, setDraggedId] = useState<number | null>(null);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const gridRefs = useRef<(View | null)[]>([]);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: (evt, gestureState) => {
        console.log('🟣 onPanResponderGrant fired');
        // Detecta qué tarjeta se está tocando
        const { pageX, pageY } = evt.nativeEvent;
        const idx = gridRefs.current.findIndex(ref => {
          if (!ref) return false;
          let found = false;
          ref.measureInWindow((x, y, w, h) => {
            if (
              pageX > x &&
              pageX < x + w &&
              pageY > y &&
              pageY < y + h
            ) {
              found = true;
            }
          });
          return found;
        });
        if (idx !== -1) {
          setDraggedIndex(idx);
          setDraggedId(menuItems[idx].id);
          setIsDragging(true);
          gridRefs.current[idx]?.measureInWindow((x, y, width, height) => {
            setDraggedCardLayout({ x, y });
            pan.setValue({ x: 0, y: 0 });
          });
        }
      },
      onPanResponderMove: Animated.event([
        null,
        { dx: pan.x, dy: pan.y },
      ], {
        useNativeDriver: false,
        listener: (evt, gestureState) => {
          console.log('🟡 dragging', gestureState.dx, gestureState.dy);
          // Detectar colisión
          if (isDragging && draggedCardLayout && draggedIndex !== null) {
            const draggedAbsX = (draggedCardLayout?.x ?? 0) + pan.x._value + cardWidth / 2;
            const draggedAbsY = (draggedCardLayout?.y ?? 0) + pan.y._value + 100;
            gridRefs.current.forEach((ref, idx) => {
              if (ref && idx !== draggedIndex) {
                ref.measureInWindow((rx, ry, rw, rh) => {
                  if (
                    draggedAbsX > rx &&
                    draggedAbsX < rx + rw &&
                    draggedAbsY > ry &&
                    draggedAbsY < ry + rh
                  ) {
                    if (hoveredIndex !== idx) {
                      setHoveredIndex(idx);
                    }
                  }
                });
              }
            });
          }
        }
      }),
      onPanResponderRelease: () => {
        if (
          hoveredIndex !== null &&
          draggedIndex !== null &&
          hoveredIndex !== draggedIndex
        ) {
          LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
          setMenuItems(prev => {
            const newArr = [...prev];
            const [removed] = newArr.splice(draggedIndex, 1);
            newArr.splice(hoveredIndex, 0, removed);
            return newArr;
          });
        }
        Animated.spring(pan, {
          toValue: { x: 0, y: 0 },
          useNativeDriver: false,
        }).start();
        setIsDragging(false);
        setDraggedId(null);
        setDraggedIndex(null);
        setHoveredIndex(null);
        setDraggedCardLayout(null);
      },
    })
  ).current;

  const toggleItemVisibility = (itemId: number) => {
    // Configurar la animación
    LayoutAnimation.configureNext({
      duration: 600,
      create: {
        type: LayoutAnimation.Types.easeInEaseOut,
        property: LayoutAnimation.Properties.opacity,
      },
      update: {
        type: LayoutAnimation.Types.easeInEaseOut,
      },
      delete: {
        type: LayoutAnimation.Types.easeInEaseOut,
        property: LayoutAnimation.Properties.opacity,
      },
    });

    setMenuItems(prevItems => {
      const items = [...prevItems];
      const itemIndex = items.findIndex(item => item.id === itemId);
      const item = items[itemIndex];
      
      if (item.isVisible) {
        // Si se está ocultando (X), mover al final de la lista
        const maxOrder = Math.max(...items.map(i => i.order));
        items[itemIndex] = {
          ...item,
          isVisible: false,
          order: maxOrder + 1
        };
      } else {
        // Si se está mostrando (+), mover al final de los items visibles
        const visibleItems = items.filter(i => i.isVisible);
        const maxVisibleOrder = visibleItems.length > 0 
          ? Math.max(...visibleItems.map(i => i.order))
          : 0;
        
        items[itemIndex] = {
          ...item,
          isVisible: true,
          order: maxVisibleOrder + 1
        };
      }
      
      return items.sort((a, b) => a.order - b.order);
    });
  };

  const handleEditButtonPress = () => {
    if (isEditMode) {
      // Animación suave al salir del modo edición
      LayoutAnimation.configureNext({
        duration: 600,
        update: {
          type: LayoutAnimation.Types.easeInEaseOut,
        },
        create: {
          type: LayoutAnimation.Types.easeInEaseOut,
          property: LayoutAnimation.Properties.opacity,
        },
        delete: {
          type: LayoutAnimation.Types.easeInEaseOut,
          property: LayoutAnimation.Properties.opacity,
        },
      });
      // Guardar cambios al salir del modo edición
      console.log('handleEditButtonPress: guardando menuItems:', menuItems);
      saveMenuItemsToStorage(menuItems);
    }
    setIsEditMode(!isEditMode);
  };

  const MARGIN = 12;
  const CARDS_PER_ROW = 2;
  const screenWidth = Dimensions.get('window').width;
  const cardWidth = (screenWidth - MARGIN * (CARDS_PER_ROW + 1)) / CARDS_PER_ROW;

  useFocusEffect(
    React.useCallback(() => {
      if (NativeModules.EukiNavigation) {
        NativeModules.EukiNavigation.setNavBarVisible(true);

        return () => {
          NativeModules.EukiNavigation.setNavBarVisible(false);
        };
      }
      return undefined;
    }, [])
  );

  // Habilitar LayoutAnimation en Android
  useEffect(() => {
    if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
      UIManager.setLayoutAnimationEnabledExperimental(true);
    }
  }, []);

  // Fuerza offset inicial al empezar a arrastrar
  useEffect(() => {
    if (isDragging) {
      pan.setValue({ x: 50, y: 50 }); // debug: mueve el clon al arrancar
    }
  }, [isDragging]);

  const handleCardPress = (itemId: number) => {
    if (itemId === 1) { 
      navigation.navigate('Menstruation');
    } else if (itemId === 2) { 
      navigation.navigate('AbortionSection');
    } else if (itemId === 3) { 
      navigation.navigate('Contraception');
    }else if (itemId === 4) {
      navigation.navigate('SectionDetail', {
        headerTitle: 'stis',
        backTitle: 'nav_info',
        mainImage: require('@/assets/images/stisIcon.png'),
        description: 'stis_description',
        items: [
          {
            id: 1,
            title: 'sti_short_info',
            isExpandable: false,
            route: 'STIGrid' as keyof AppRootShema,
            routeParams: undefined
          },
          {
            id: 2,
            title: 'preventing_sti',
            isExpandable: false,
            route: 'ScreenInfo' as keyof AppRootShema,
            routeParams: {
              headerTitle: 'preventing_sti',
              backTitle: 'back_button',
              mainImage: require('@/assets/images/stisIcon.png'),
              description: 'preventing_sti_content',
              source: 'Centers for Disease Control',
            }
          },
          
          {
            id: 3,
            title: 'getting_tested',
            isExpandable: false,
            route: 'ScreenInfo' as keyof AppRootShema,
            routeParams: {
              headerTitle: 'getting_tested',
              backTitle: 'back_button',
              mainImage: require('@/assets/images/stisIcon.png'),
              description: 'getting_tested_content',
              links: [
                {
                  text: 'el sitio web de CDC',
                  url: 'https://www.cdc.gov/std/healthcomm/fact_sheets.htm'
                },
                {
                  text: 'Completa este simple test de Planned Parenthood',
                  url: 'https://tools.plannedparenthood.org/std/intro'
                },
                {
                  text: 'the CDC website',
                  url: 'https://www.cdc.gov/std/healthcomm/fact_sheets.htm'
                },
                {
                  text: 'Take this simple quiz from Planned Parenthood',
                  url: 'https://www.aafp.org/afp/2004/0201/p1099.html'
                },
                
              ]
            }
          },
          {
            id: 4,
            title: 'talking_to_partner',
            isExpandable: false,
            route: 'ScreenInfo' as keyof AppRootShema,
            routeParams: {
              headerTitle: 'talking_to_partner',
              backTitle: 'back_button',
              mainImage: require('@/assets/images/stisIcon.png'),
              description: 'talking_to_partner_content',
              source: 'Get Yourself Tested Campaign'
            }
          },
          {
            id: 5,
            title: 'stis_faqs',
            isExpandable: false,
            route: 'ScreenInfo' as keyof AppRootShema,
            routeParams: {
              headerTitle: 'stis_faqs',
              backTitle: 'back_button',
              mainImage: require('@/assets/images/stisIcon.png'),
              description: 'stis_faqs_content',
              items: [
                {
                  id: 1,
                  title: 'stis_faq_question_1',
                  content: 'stis_faq_answer_1',
                  isExpandable: true
                },
                {
                  id: 2,
                  title: 'stis_faq_question_2',
                  content: 'stis_faq_answer_2',
                  isExpandable: true
                },
                {
                  id: 3,
                  title: 'stis_faq_question_3',
                  content: 'stis_faq_answer_3',
                  isExpandable: true
                },
                {
                  id: 4,
                  title: 'stis_faq_question_4',
                  content: 'stis_faq_answer_4',
                  isExpandable: true
                }
              ]
            }
          },
          {
            id: 6,
            title: 'sexuality_resources',
            isExpandable: false,
            route: 'ScreenInfo' as keyof AppRootShema,
            routeParams: {
              headerTitle: 'sexuality_resources',
              backTitle: 'back_button',
              mainImage: require('@/assets/images/stisIcon.png'),
              description: 'resources_content',
              links: [
                {
                  text: 'Center for Disease Control',
                  url: 'https://www.cdc.gov/std/healthcomm/fact_sheets.htm'
                },
                {
                  text: 'Planned Parenthood',
                  url: 'https://www.plannedparenthood.org/learn/stds-hiv-safer-sex'
                },
                {
                  text: 'Before Play',
                  url: 'https://vermilion.com/work/'
                }
              ]
            }
          }
        ]
      });
    } 
    else if (itemId === 5) { 
      navigation.navigate('ScreenInfo', {
        headerTitle: 'sexuality',
        backTitle: 'nav_info',
        mainImage: require('@/assets/images/sexualityIcon.png'),
        description: 'sexuality_content',
        items: [
          {
            id: 1,
            title: 'sexuality_101',
            content: 'sexuality_101_content',
            isExpandable: false,
            route: 'ScreenInfo',
            routeParams: {
              headerTitle: 'sexuality_101',
              backTitle: 'sexuality',
              mainImage: require('@/assets/images/sexualityIcon.png'),
              description: 'sexuality_101_content',
              links: [
                {
                  text: 'recursos',
                  internalRoute: {
                    route: 'ScreenInfo',
                    params: {
                      headerTitle: 'sexuality_resources',
                      backTitle: 'back_button',
                      mainImage: require('@/assets/images/sexualityIcon.png'),
                      links: [
                        {
                          text: 'Pregúntale a Alicia',
                          url: 'https://goaskalice.columbia.edu/'
                        },
                        {
                          text: 'Go Ask Alice',
                          url: 'https://goaskalice.columbia.edu/'
                        },
                        {
                          text: 'Scarleteen',
                          url: 'https://www.scarleteen.com'
                        },
                        {
                          text: 'Sex, etc.',
                          url: 'https://sexetc.org/'
                        },
                        {
                          text: 'TeenSource',
                          url: 'https://www.teensource.org/'
                        },
                        {
                          text: 'Gender Spectrum',
                          url: 'https://www.genderspectrum.org/'
                        },
                        {
                          text: 'YouTube',
                          url: 'https://www.youtube.com/channel/UCNJcf6GSphlzT8xIcNUqcwg'
                        },
                        {
                          text: 'Ibis Reproductive Health',
                          url: 'https://www.inclusivesrh.org/'
                        },
                        {
                          text: 'Conoce Tus Derechos',
                          url: 'https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf'
                        },
                        {
                          text: 'Know Your Rights',
                          url: 'https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf'
                        },
                        {
                          text: 'Sylvia Rivera Law',
                          url: 'https://srlp.org/'
                        },
                        {
                          text: 'Transgender Law Center',
                          url: 'https://transgenderlawcenter.org/'
                        },
                        {
                          text: 'Centro Nacional para la Igualdad Transgénero',
                          url: 'https://transequality.org/about-us'
                        },
                        {
                          text: 'National Center for Transgender Equality',
                          url: 'https://transequality.org/about-us'
                        },
                        {
                          text: 'Transgender Legal Defense & Education Fund',
                          url: 'https://transequality.org/about-us'
                        },
                        {
                          text: 'Trans Life Line',
                          url: 'https://translifeline.org/'
                        },
                        {
                          text: 'Trans Student Educational Resources',
                          url: 'https://transstudent.org/'
                        },
                        {
                          text: 'Trans Women of Color Collective',
                          url: 'https://www.twocc.us/'
                        },
                        {
                          text: 'the Taskforce',
                          url: 'https://www.thetaskforce.org/'
                        },
                      ],
                      items: [
                        {
                          id: 1,
                          title: 'sexuality_resources_heading_1',
                          content: 'sexuality_resources_content_1',
                          isExpandable: true,
                        },
                        {
                          id: 2,
                          title: 'sexuality_resources_heading_2',
                          content: 'sexuality_resources_content_2',
                          isExpandable: true,
                        },
                        {
                          id: 3,
                          title: 'sexuality_resources_heading_3',
                          content: 'sexuality_resources_content_3',
                          isExpandable: true,
                        },
                      ]
                    }
                  }
                },
                {
                  text: 'resources',
                  internalRoute: {
                    route: 'ScreenInfo',
                    params: {
                      headerTitle: 'sexuality_resources',
                      backTitle: 'back_button',
                      mainImage: require('@/assets/images/sexualityIcon.png'),
                      links: [
                        {
                          text: 'Pregúntale a Alicia',
                          url: 'https://goaskalice.columbia.edu/'
                        },
                        {
                          text: 'Go Ask Alice',
                          url: 'https://goaskalice.columbia.edu/'
                        },
                        {
                          text: 'Scarleteen',
                          url: 'https://www.scarleteen.com'
                        },
                        {
                          text: 'Sex, etc.',
                          url: 'https://sexetc.org/'
                        },
                        {
                          text: 'TeenSource',
                          url: 'https://www.teensource.org/'
                        },
                        {
                          text: 'Gender Spectrum',
                          url: 'https://www.genderspectrum.org/'
                        },
                        {
                          text: 'YouTube',
                          url: 'https://www.youtube.com/channel/UCNJcf6GSphlzT8xIcNUqcwg'
                        },
                        {
                          text: 'Ibis Reproductive Health',
                          url: 'https://www.inclusivesrh.org/'
                        },
                        {
                          text: 'Conoce Tus Derechos',
                          url: 'https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf'
                        },
                        {
                          text: 'Know Your Rights',
                          url: 'https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf'
                        },
                        {
                          text: 'Sylvia Rivera Law',
                          url: 'https://srlp.org/'
                        },
                        {
                          text: 'Transgender Law Center',
                          url: 'https://transgenderlawcenter.org/'
                        },
                        {
                          text: 'Centro Nacional para la Igualdad Transgénero',
                          url: 'https://transequality.org/about-us'
                        },
                        {
                          text: 'National Center for Transgender Equality',
                          url: 'https://transequality.org/about-us'
                        },
                        {
                          text: 'Transgender Legal Defense & Education Fund',
                          url: 'https://transequality.org/about-us'
                        },
                        {
                          text: 'Trans Life Line',
                          url: 'https://translifeline.org/'
                        },
                        {
                          text: 'Trans Student Educational Resources',
                          url: 'https://transstudent.org/'
                        },
                        {
                          text: 'Trans Women of Color Collective',
                          url: 'https://www.twocc.us/'
                        },
                        {
                          text: 'the Taskforce',
                          url: 'https://www.thetaskforce.org/'
                        },
                      ],
                      items: [
                        {
                          id: 1,
                          title: 'sexuality_resources_heading_1',
                          content: 'sexuality_resources_content_1',
                          isExpandable: true,
                        },
                        {
                          id: 2,
                          title: 'sexuality_resources_heading_2',
                          content: 'sexuality_resources_content_2',
                          isExpandable: true,
                        },
                        {
                          id: 3,
                          title: 'sexuality_resources_heading_3',
                          content: 'sexuality_resources_content_3',
                          isExpandable: true,
                        },
                      ]
                    }
                  }
                },
                {
                  text: 'Scarleteen',
                  url: 'https://www.scarleteen.com/read/sex-sexuality/whats-sex'
                },
                {
                  text: 'mira esta lista de definiciones',
                  url: 'https://www.scarleteen.com/read/sex-sexuality/whats-sex'
                },
                {
                  text: 'see this list of definitions',
                  url: 'https://www.scarleteen.com/read/sex-sexuality/whats-sex'
                },
                {
                  text: 'glosario de Sex Etc',
                  url: 'https://sexetc.org/sex-ed/sex-terms/'
                },
                {
                  text: "Check out Sex Etc's glossary",
                  url: 'https://sexetc.org/sex-ed/sex-terms/'
                },
              ],
              items: [
                {
                  id: 1,
                  title: 'sexuality_101_heading_1',
                  content: 'sexuality_101_content_1',
                  isExpandable: true,
                },
                {
                  id: 2,
                  title: 'sexuality_101_heading_2',
                  content: 'sexuality_101_content_2',
                  isExpandable: true,
                },
                {
                  id: 3,
                  title: 'sexuality_101_heading_3',
                  content: 'sexuality_101_content_3',
                  isExpandable: true,
                },
                {
                  id: 4,
                  title: 'sexuality_101_heading_4',
                  content: 'sexuality_101_content_4',
                  isExpandable: true,
                },
                {
                  id: 5,
                  title: 'sexuality_101_heading_5',
                  content: 'sexuality_101_content_5',
                  isExpandable: true,
                },
              ]
            }
          },
          {
            id: 2,
            title: 'sexuality_consent',
            content: 'sexuality_consent_content',
            isExpandable: false,
            route: 'ScreenInfo',
            routeParams: {
              headerTitle: 'sexuality_consent',
              backTitle: 'sexuality',
              mainImage: require('@/assets/images/sexualityIcon.png'),
              description: 'sexuality_consent_content',
            }
          },
          {
            id: 3,
            title: 'sexuality_practicing_abstinence',
            content: 'sexuality_practicing_abstinence_content',
            isExpandable: false,
            route: 'ScreenInfo',
            routeParams: {
              headerTitle: 'sexuality_practicing_abstinence',
              backTitle: 'sexuality',
              mainImage: require('@/assets/images/sexualityIcon.png'),
              description: 'sexuality_practicing_abstinence_content',
            }
          },
          {
            id: 4,
            title: 'sexuality_improving_sex_life',
            content: 'sexuality_improving_sex_life_content',
            isExpandable: false,
            route: 'ScreenInfo',
            
            routeParams: {
              headerTitle: 'sexuality_improving_sex_life',
              backTitle: 'sexuality',
              mainImage: require('@/assets/images/sexualityIcon.png'),
              description: 'sexuality_improving_sex_life_content',
              links: [
                {
                  text: 'Scarleteen',
                  url: 'https://www.scarleteen.com'
                },
                {
                  text: 'Sex etc',
                  url: 'https://sexetc.org/'
                },
                {
                  text: 'Mira este vídeo',
                  url: 'https://www.youtube.com/watch?v=xoYxd3E3UXU'
                },
                {
                  text: 'Check out this video',
                  url: 'https://www.youtube.com/watch?v=xoYxd3E3UXU'
                },
                
              ],
            }
          },
          {
            id: 5,
            title: 'resources',
            content: 'sexuality_sex_education_content',
            isExpandable: false,
            route: 'ScreenInfo',
            routeParams: {
              headerTitle: 'resources',
              backTitle: 'sexuality',
              mainImage: require('@/assets/images/sexualityIcon.png'),
              links: [
                {
                  text: 'Pregúntale a Alicia',
                  url: 'https://goaskalice.columbia.edu/'
                },
                {
                  text: 'Go Ask Alice',
                  url: 'https://goaskalice.columbia.edu/'
                },
                {
                  text: 'Scarleteen',
                  url: 'https://www.scarleteen.com'
                },
                {
                  text: 'Sex, etc.',
                  url: 'https://sexetc.org/'
                },
                {
                  text: 'TeenSource',
                  url: 'https://www.teensource.org/'
                },
                {
                  text: 'Gender Spectrum',
                  url: 'https://www.genderspectrum.org/'
                },
                {
                  text: 'YouTube',
                  url: 'https://www.youtube.com/channel/UCNJcf6GSphlzT8xIcNUqcwg'
                },
                {
                  text: 'Ibis Reproductive Health',
                  url: 'https://www.inclusivesrh.org/'
                },
                {
                  text: 'Conoce Tus Derechos',
                  url: 'https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf'
                },
                {
                  text: 'Know Your Rights',
                  url: 'https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf'
                },
                {
                  text: 'Sylvia Rivera Law',
                  url: 'https://srlp.org/'
                },
                {
                  text: 'Transgender Law Center',
                  url: 'https://transgenderlawcenter.org/'
                },
                {
                  text: 'Centro Nacional para la Igualdad Transgénero',
                  url: 'https://transequality.org/about-us'
                },
                {
                  text: 'National Center for Transgender Equality',
                  url: 'https://transequality.org/about-us'
                },
                {
                  text: 'Transgender Legal Defense & Education Fund',
                  url: 'https://transequality.org/about-us'
                },
                {
                  text: 'Trans Life Line',
                  url: 'https://translifeline.org/'
                },
                {
                  text: 'Trans Student Educational Resources',
                  url: 'https://transstudent.org/'
                },
                {
                  text: 'Trans Women of Color Collective',
                  url: 'https://www.twocc.us/'
                },
                {
                  text: 'the Taskforce',
                  url: 'https://www.thetaskforce.org/'
                },
              ],
              items: [
                {
                  id: 1,
                  title: 'sexuality_resources_heading_1',
                  content: 'sexuality_resources_content_1',
                  isExpandable: true,
                },
                {
                  id: 2,
                  title: 'sexuality_resources_heading_2',
                  content: 'sexuality_resources_content_2',
                  isExpandable: true,
                },
                {
                  id: 3,
                  title: 'sexuality_resources_heading_3',
                  content: 'sexuality_resources_content_3',
                  isExpandable: true,
                },
              ]
            }
          }
        ]
      });
    }
    else if (itemId === 6) {
      navigation.navigate('ScreenInfo', {
        headerTitle: 'info_section_pregnancy',
          backTitle: 'back_button',
          mainImage: require('@/assets/images/pregnancyIcon.png'),
          description: 'pregnancy_options_content',
          items: [
            {
              id: 1,
              title: 'pregnancy_parenting',
              isExpandable: false,
              route: 'ScreenInfo',
              routeParams: {
                headerTitle: 'pregnancy_parenting',
                backTitle: 'info_section_pregnancy',
                mainImage: require('@/assets/images/pregnancyIcon.png'),
                description: 'pregnancy_parenting_content',
                links: [
                  {
                    text: 'National Parenting Center',
                    url: 'https://nationalparentingcenter.com/'
                  },
                  {
                    text: 'National Parent Helpline',
                    url: 'http://www.nationalparenthelpline.org/cgi-sys/suspendedpage.cgi'
                  },
                  {
                    text: 'Strong Families Network',
                    url: 'https://forwardtogether.org/programs/strong-families-network/'
                  },
                ]
              }
            },
            {
              id: 2,
              title: 'pregnancy_adoption',
              isExpandable: false,
              route: 'ScreenInfo',
              routeParams: {
                headerTitle: 'pregnancy_adoption',
                backTitle: 'info_section_pregnancy',
                mainImage: require('@/assets/images/pregnancyIcon.png'),
                description: 'pregnancy_adoption_content',
                links: [
                  {
                    text: 'Adoption Connection',
                    url: 'https://adoptionconnection.jfcs.org/'
                  },
                  {
                    text: 'Friends in Adoption',
                    url: 'https://www.friendsinadoption.org/'
                  },
                  {
                    text: 'Pact: An Adoption Alliance',
                    url: 'https://pactadopt.org/'
                  },
                  {
                    text: 'Open Adoption & Family Services',
                    url: 'https://openadopt.org/'
                  },
                  {
                    text: 'Adoptions Together',
                    url: 'https://pathsforfamilies.org/'
                  },
                  {
                    text: 'Choice Network',
                    url: 'https://justchoice.org/'
                  },
                  {
                    text: 'aquí',
                    url: 'https://adoptionconnection.jfcs.org/adoption-stories/'
                  },
                ]
              }
            },
            {
              id: 3,
              title: 'pregnancy_abortion',
              isExpandable: false,
              route: 'ScreenInfo',
              routeParams: {
                headerTitle: 'pregnancy_abortion',
                backTitle: 'info_section_pregnancy',
                mainImage: require('@/assets/images/pregnancyIcon.png'),
                description: 'pregnancy_abortion_content'
              }
            },
            {
              id: 4,
              title: 'pregnancy_im_unsure',
              isExpandable: false,
              route: 'ScreenInfo',
              routeParams: {
                headerTitle: 'pregnancy_im_unsure',
                backTitle: 'info_section_pregnancy',
                mainImage: require('@/assets/images/pregnancyIcon.png'),
                description: 'pregnancy_im_unsure_content',
                links: [
                  {
                    text: 'Pregnancy Options Workbook',
                    url: 'https://www.pregnancyoptions.info/'
                  },
                  {
                    text: 'A Guide to Making the Right Decision for You',
                    url: 'https://5aa1b2xfmfh2e2mk03kk8rsx-wpengine.netdna-ssl.com/wp-content/uploads/pregnancy_guide_english.pdf'
                  },
                ]
              }
            },
            {
              id: 5,
              title: 'pregnancy_more_info',
              isExpandable: false,
              route: 'ScreenInfo',
              routeParams: {
                headerTitle: 'pregnancy_more_info',
                backTitle: 'info_section_pregnancy',
                mainImage: require('@/assets/images/pregnancyIcon.png'),
                description: 'pregnancy_more_info_content',
              }
            }
          ]
      });
    }
    else if (itemId === 7) {
      navigation.navigate('ScreenInfo', {
        headerTitle: 'miscarriage',
        backTitle: 'nav_info',
        mainImage: require('@/assets/images/miscarriageIcon.png'),
        description: 'miscarriage_content',
        items: [
          {
            id: 1,
            title: 'treatment_options',
            content: 'sexuality_101_content',
            isExpandable: false,
            route: 'ScreenInfo',
            routeParams: {
              headerTitle: 'treatment_options',
              backTitle: 'miscarriage',
              mainImage: require('@/assets/images/sexualityIcon.png'),
              description: 'treatment_options_content',
              source: 'American Family Physician',
              boldTexts: [
                'Observa y espera',
                'Tratamiento quirúrgico/ procedimiento de succión',
                'Medicación',
                'Watch and wait',
                'Surgical treatment/ suction procedure',
                'Medication',
              ]
            }
          },
          {
            id: 2,
            title: 'emotional_care',
            content: 'emotional_care_content',
            isExpandable: false,
            route: 'ScreenInfo',
            routeParams: {
              headerTitle: 'emotional_care',
              backTitle: 'miscarriage',
              mainImage: require('@/assets/images/miscarriageIcon.png'),
              description: 'emotional_care_content',
              source: 'Everyday Feminism',
            }
          },
          {
            id: 3,
            title: 'shared_stories',
            content: 'shared_stories_content',
            isExpandable: false,
            route: 'ScreenInfo',
            routeParams: {
              headerTitle: 'shared_stories',
              backTitle: 'miscarriage',
              mainImage: require('@/assets/images/miscarriageIcon.png'),
              links: [
                {
                  text: 'Sue',
                  url: 'https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html'
                },
                {
                  text: 'Jennine',
                  url: 'https://www.mothermag.com/miscarriage-stories/'
                },
                {
                  text: 'Gabrielle',
                  url: 'https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html'
                },
                {
                  text: 'Lisa',
                  url: 'https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html'
                },
                {
                  text: 'Irene',
                  url: 'https://www.mothermag.com/miscarriage-stories/'
                },
                {
                  text: 'Trisha',
                  url: 'https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html'
                },
                {
                  text: 'Kelli',
                  url: 'https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html'
                },
                {
                  text: 'Jimasia',
                  url: 'https://www.mothermag.com/miscarriage-stories/'
                },
              ],
              items: [
                {
                  id: 1,
                  title: 'shared_stories_heading_1',
                  content: 'shared_stories_content_1',
                  isExpandable: true,
                },
                {
                  id: 2,
                  title: 'shared_stories_heading_2',
                  content: 'shared_stories_content_2',
                  isExpandable: true,
                },
                {
                  id: 3,
                  title: 'shared_stories_heading_3',
                  content: 'shared_stories_content_3',
                  isExpandable: true,
                },
                {
                  id: 4,
                  title: 'shared_stories_heading_4',
                  content: 'shared_stories_content_4',
                  isExpandable: true,
                },
                {
                  id: 5,
                  title: 'shared_stories_heading_5',
                  content: 'shared_stories_content_5',
                  isExpandable: true,
                },
                {
                  id: 6,
                  title: 'shared_stories_heading_6',
                  content: 'shared_stories_content_6',
                  isExpandable: true,
                },
                {
                  id: 7,
                  title: 'shared_stories_heading_7',
                  content: 'shared_stories_content_7',
                  isExpandable: true,
                },
                {
                  id: 8,
                  title: 'shared_stories_heading_8',
                  content: 'shared_stories_content_8',
                  isExpandable: true,
                },
              ]
            }
          },
          {
            id: 4,
            title: 'miscarriage_faqs',
            content: 'miscarriage_faqs_content',
            isExpandable: false,
            route: 'ScreenInfo',
            routeParams: {
              headerTitle: 'miscarriage_faqs',
              backTitle: 'miscarriage',
              mainImage: require('@/assets/images/miscarriageIcon.png'),
              description: 'miscarriage_faqs_content',
              source: 'Parents Magazine, the Miscarriage Association',
              links: [
                {
                  text: 'Miscarriage Association',
                  url: 'https://www.miscarriageassociation.org.uk/'
                },
              ],
              items: [
                {
                  id: 1,
                  title: 'miscarriage_faqs_heading_1',
                  content: 'miscarriage_faqs_content_1',
                  isExpandable: true,
                },
                {
                  id: 2,
                  title: 'miscarriage_faqs_heading_2',
                  content: 'miscarriage_faqs_content_2',
                  isExpandable: true,
                },
                {
                  id: 3,
                  title: 'miscarriage_faqs_heading_3',
                  content: 'miscarriage_faqs_content_3',
                  isExpandable: true,
                },
                {
                  id: 4,
                  title: 'miscarriage_faqs_heading_4',
                  content: 'miscarriage_faqs_content_4',
                  isExpandable: true,
                },
                {
                  id: 5,
                  title: 'miscarriage_faqs_heading_6',
                  content: 'miscarriage_faqs_content_6',
                  isExpandable: true,
                },
              ]
            }
          },
          {
            id: 5,
            title: 'resources',
            content: 'miscarriage_resources_content',
            isExpandable: false,
            route: 'ScreenInfo',
            routeParams: {
              headerTitle: 'resources',
              backTitle: 'miscarriage',
              mainImage: require('@/assets/images/miscarriageIcon.png'),
              description: 'miscarriage_resources_content',
              links: [
                {
                  text: 'All-Options Talkline',
                  url: 'https://www.alloptions.org/talkline/'
                },
                {
                  text: 'The Miscarriage Association',
                  url: 'https://www.miscarriageassociation.org.uk/'
                },
                {
                  text: '@IHadaMiscarriage',
                  url: 'https://www.instagram.com/ihadamiscarriage'
                },
                {
                  text: 'aquí',
                  url: 'http://shop.drjessicazucker.com/'
                },
              ]
            }
          }
        ]
      });
    }
  };

  return (
    <View style={styles.mainContainer}>
      <View style={Platform.OS === 'ios' ? styles.appBarIOS : styles.appBarAndroid}>
        <View style={styles.logo}></View>
        <ShapeIcon width={24} height={24} color="#4A3880" />
      </View>
      <ScrollView>
        <View style={[styles.gridContainer, { padding: MARGIN }]}> 
          {menuItems
            .filter(item => isEditMode || item.isVisible)
            .sort((a, b) => a.order - b.order)
            .map((item, index) => {
              const isDragged = draggedId === item.id && isDragging;
              if (isDragged) return null;
              return (
                <View
                  key={item.id}
                  ref={el => (gridRefs.current[index] = el as View)}
                  style={[
                    styles.gridItem,
                    { backgroundColor: 'white', width: cardWidth },
                  ]}
                >
                  <Pressable
                    style={styles.pressableContent}
                    onPress={() => !isEditMode && handleCardPress(item.id)}
                    onLongPress={() => setIsEditMode(true)}
                    disabled={isDragging}
                  >
                    {isEditMode && (
                      <Pressable
                        style={[
                          styles.visibilityToggle,
                          { backgroundColor: item.isVisible ? '#4A3880' : '#32CD32' }
                        ]}
                        onPress={() => toggleItemVisibility(item.id)}
                      >
                        <Text style={styles.visibilityToggleText}>
                          {item.isVisible ? 'X' : '+'}
                        </Text>
                      </Pressable>
                    )}
                    <Image source={item.imageUrl} style={styles.icon} />
                    <Text style={styles.itemTitle}>{item.title}</Text>
                  </Pressable>
                </View>
              );
            })}
        </View>
        <View style={styles.favoritesContainer}>
          <BookmarkIcon width={34} height={34} color="#4A3880" />
          <Text style={styles.favoritesText}>{translations.info_section_favorites}</Text>
        </View>
        <View style={styles.buttonContainer}>
          <Button
            style={styles.button}
            onPress={handleEditButtonPress}
            color="primaryInverse">
            <Text color={Colors.light.primary}>
              {isEditMode ? translations.done : translations.info_section_edit_page}
            </Text>
          </Button>
        </View>
      </ScrollView>
      {/* Clon flotante SIEMPRE al final, fuera del ScrollView y de cualquier View que pueda taparlo */}
      {isDragging && draggedIndex !== null && draggedCardLayout && (
        (() => {
          // Debug: log de valores de pan
          // @ts-ignore
          console.log('translateX:', pan.x._value, 'translateY:', pan.y._value);
          return (
            <Animated.View
              style={[
                styles.gridItem,
                {
                  backgroundColor: 'red', // debug visual fuerte
                  borderWidth: 2,
                  borderColor: 'blue',
                  width: 200, // debug: tamaño fijo
                  height: 200,
                  position: 'absolute',
                  left: draggedCardLayout.x,
                  top: draggedCardLayout.y - 100,
                  zIndex: 9999,
                  elevation: 9999,
                  opacity: 0.95,
                  transform: [
                    { translateX: pan.x },
                    { translateY: pan.y },
                  ],
                },
              ]}
              onStartShouldSetResponder={() => {
                console.log('🔥 El clon recibió un toque');
                return true;
              }}
              {...panResponder.panHandlers}
            >
              <View style={styles.pressableContent}>
                {isEditMode && (
                  <View
                    style={[
                      styles.visibilityToggle,
                      { backgroundColor: menuItems[draggedIndex].isVisible ? '#4A3880' : '#32CD32' }
                    ]}
                  >
                    <Text style={styles.visibilityToggleText}>
                      {menuItems[draggedIndex].isVisible ? 'X' : '+'}
                    </Text>
                  </View>
                )}
                <Image source={menuItems[draggedIndex].imageUrl} style={styles.icon} />
                <Text style={styles.itemTitle}>{menuItems[draggedIndex].title}</Text>
              </View>
            </Animated.View>
          );
        })()
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#f3f5f6',
  },
  appBarIOS: {
    paddingTop: 5,
    height: 35,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#f3f5f6',
    elevation: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: '#000000',
  },
  appBarAndroid: {
    paddingTop: 35,
    height: 85,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#f3f5f6',
    elevation: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: '#000000',
  },
  logo: {
    width: 80,
    height: 40,
    resizeMode: 'contain',
  },
  searchIcon: {
    width: 24,
    height: 24,
    marginRight: 5,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: 168,
    height: 205,
    marginBottom: 12,
    borderRadius: 5,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  icon: {
    width: 120,
    height: 120,
    resizeMode: 'cover',
    borderRadius: 50,
    marginBottom: 12,
  },
  itemTitle: {
    fontSize: 16,
    fontFamily: 'SF Pro',
    fontWeight: 'bold',
    lineHeight: 20,
    textAlign: 'center', 
    marginTop: 10,
    color: '#45359D',
  },
  favoritesContainer: {
    height: 80,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: '#ffffff',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    marginHorizontal: 12,
    paddingLeft: 16,
  },
  favoritesIcon: {
    width: 34,
    height: 34,
    marginRight: 8,
  },
  favoritesText: {
    fontSize: 16,
    color: '#4B0082',
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: 50,
    marginBottom: 100,
  },
  button: {
    width: '50%',
    height: 50,
    backgroundColor: '#f3f5f6',
    flex: 1,
  },
  visibilityToggle: {
    position: 'absolute',
    top: -18,
    left: -18,
    width: 30,
    height: 30,
    borderRadius: 50,
    backgroundColor: '#4A3880',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  visibilityToggleText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  pressableContent: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default InfoSectionPage;
