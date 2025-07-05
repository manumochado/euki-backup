import React, { useState, useRef, useEffect, useContext } from 'react';
import { 
  View, 
  StyleSheet, 
  ScrollView, 
  Image, 
  TouchableOpacity, 
  Dimensions, 
  Animated, 
  FlatList,
  SafeAreaView,
  Text
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppRootShema } from '../../schemas/appRouterShemas';
import { HeaderWithBookmark } from '../../components/ui/HeaderWithBookmark';
import { LocalizationContext } from '@/components/ui/Translations';
import { getTranslation } from '@/utils/translations'

type Props = NativeStackScreenProps<AppRootShema, 'MenstruationSurvey'>;

interface ProductType {
  id: string;
  id_number: number;
  name: string;
  image: any;
  isSelected: boolean;
  isRecommended: boolean;
}

interface QuestionType {
  id: string;
  question: string;
  options: Array<{
    id: string;
    text: string;
  }>;
  selectedOption: string | null;
}

const MenstruationSurvey = ({ navigation }: Props) => {
  const windowWidth = Dimensions.get('window').width;
  const flatListRef = useRef<FlatList>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [allSlides, setAllSlides] = useState<any[]>([]);
  const [showResults, setShowResults] = useState(false);
  const { translations } = useContext(LocalizationContext);
  const currentLanguage = translations.getLanguage();
  // Preguntas de la encuesta
  const [questions, setQuestions] = useState<QuestionType[]>([
    {
      id: 'q1',
      question: getTranslation(translations, 'id_prefer_to_get_menstrual_products'),
      options: [
        { id: 'q1_1', text: getTranslation(translations, 'at_the_pharmacy') },
        { id: 'q1_2', text: getTranslation(translations, 'at_the_grocery_store') },
        { id: 'q1_3', text: getTranslation(translations, 'at_the_gas_station') },
        { id: 'q1_4', text: getTranslation(translations, 'online') },
        { id: 'q1_5', text: getTranslation(translations, 'free_at_a_clinic') },
      ],
      selectedOption: null,
    },
    {
      id: 'q2',
      question: getTranslation(translations, 'id_prefer_to_pay'),
      options: [
        { id: 'q2_1', text: getTranslation(translations, 'about_5_10_per_month') },
        { id: 'q2_2', text: getTranslation(translations, 'about_15_20_per_month') },
        { id: 'q2_3', text: getTranslation(translations, 'about_20_50_one_time') },
      ],
      selectedOption: null,
    },
    {
      id: 'q3',
      question: getTranslation(translations, 'id_like_a_product_i_can_swim_in'),
      options: [
        { id: 'q3_1', text: getTranslation(translations, 'yes') },
        { id: 'q3_2', text: getTranslation(translations, 'no') },
      ],
      selectedOption: null,
    },
    {
      id: 'q4',
      question: getTranslation(translations, 'i_want_a_product_that_i_only_have_to_change_every'),
      options: [
        { id: 'q4_1', text: getTranslation(translations, 'two_four_hours') },
        { id: 'q4_2', text: getTranslation(translations, 'four_eight_hours') },
        { id: 'q4_3', text: getTranslation(translations, 'up_to_12_hours') },
      ],
      selectedOption: null,
    },
    {
      id: 'q5',
      question: getTranslation(translations, 'id_prefer_a_product_that_i_can'),
      options: [
        { id: 'q5_1', text: getTranslation(translations, 'wear_outside_of_my_body') },
        { id: 'q5_2', text: getTranslation(translations, 'insert_into_my_body') },
      ],
      selectedOption: null,
    },
  ]);

  // Productos disponibles
  const [products, setProducts] = useState<ProductType[]>([
    {
      id: 'reusable_pad',
      id_number: 1,
      name: getTranslation(translations, 'reusable_pad'),
      image: require('@/assets/images/menstraution_product1.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'disposable_pad',
      id_number: 2,
      name: getTranslation(translations, 'disposable_pad'),
      image: require('@/assets/images/menstraution_product2.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'tampon',
      id_number: 3,
      name: getTranslation(translations, 'tampon'),
      image: require('@/assets/images/menstraution_product3.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'menstrual_cup',
      id_number: 4,
      name: getTranslation(translations, 'menstrual_cup'),
      image: require('@/assets/images/menstraution_product4.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'menstrual_disc',
      id_number: 5,
      name: getTranslation(translations, 'menstrual_disc'),
      image: require('@/assets/images/menstraution_product5.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'period_underwear',
      id_number: 6,
      name: getTranslation(translations, 'period_underwear'),
      image: require('@/assets/images/menstraution_product6.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'liner',
      id_number: 7,
      name: getTranslation(translations, 'liner'),
      image: require('@/assets/images/menstraution_product7.png'),
      isSelected: false,
      isRecommended: false,
    },
  ]);

  // Estado para guardar los productos activados para cada pregunta
  const [questionProducts, setQuestionProducts] = useState<{[key: string]: ProductType[]}>({});

  // Preparar todas las diapositivas (intro + preguntas + resultados)
  useEffect(() => {
    // Primero la slide de introducción
    const introSlide = {
      id: 'intro',
      type: 'intro',
      content: getTranslation(translations, 'menstruation_quiz_instructions')
    };
    
    // Luego las preguntas
    const questionSlides = questions.map(q => ({
      id: q.id,
      type: 'question',
      question: q
    }));
    
    // Añadir slide de resultados
    const hasUserAnswers = questions.some(q => q.selectedOption !== null);
    const resultsSlide = {
      id: 'results',
      type: 'results',
      content: hasUserAnswers 
        ? getTranslation(translations, 'recommended_methods_menstruation')
        : getTranslation(translations, 'no_recommended_methods_menstruation')
    };
    
    // Combinamos todas las slides
    setAllSlides([introSlide, ...questionSlides, resultsSlide]);
  }, [questions, translations]);

  // Efecto para asegurar que todos los productos estén desactivados en la introducción
  useEffect(() => {
    if (currentQuestionIndex === 0) {
      // Si estamos en la introducción, desactivar todos los productos
      const resetProducts = products.map(p => ({...p, isRecommended: false}));
      setProducts(resetProducts);
    } else if (currentQuestionIndex > 0 && currentQuestionIndex <= questions.length) {
      // Si estamos en una pregunta, mostrar los productos guardados para esa pregunta
      const currentQuestion = questions[currentQuestionIndex - 1];
      if (currentQuestion && questionProducts[currentQuestion.id]) {
        setProducts(questionProducts[currentQuestion.id]);
      } else {
        // Si no hay productos guardados para esta pregunta, desactivar todos
        const resetProducts = products.map(p => ({...p, isRecommended: false}));
        setProducts(resetProducts);
      }
    } else if (currentQuestionIndex === questions.length + 1) {
      // Si estamos en la pantalla de resultados, actualizar los productos
      updateResultsProducts();
    }
  }, [currentQuestionIndex, questionProducts]);

  // Función para actualizar productos en la pantalla de resultados
  const updateResultsProducts = () => {
    // Calcular puntuaciones
    const scores: {[key: string]: number} = {};
    
    // Iterar por todas las preguntas que tienen respuesta
    questions.forEach(question => {
      if (question.selectedOption) {
        // Buscar los productos recomendados para esta pregunta
        const productsForQuestion = questionProducts[question.id];
        if (productsForQuestion) {
          // Incrementar la puntuación de cada producto recomendado
          productsForQuestion.forEach(product => {
            if (product.isRecommended) {
              scores[product.id] = (scores[product.id] || 0) + 1;
            }
          });
        }
      }
    });
    
    // Obtener los IDs de los 3 productos con mayor puntuación
    const topProductIds = Object.keys(scores)
      .sort((a, b) => scores[b] - scores[a])
      .slice(0, 3);
    
    // Actualizar los productos
    const updatedProducts = products.map(p => ({
      ...p,
      isRecommended: topProductIds.includes(p.id)
    }));
    
    setProducts(updatedProducts);
  };

  // Verificar si hay respuestas seleccionadas
  const hasAnswers = () => {
    return questions.some(q => q.selectedOption !== null);
  };

  // Efecto para actualizar productos basados en respuestas
  useEffect(() => {
    // Solo procesamos si no estamos en la introducción
    if (currentQuestionIndex > 0 && currentQuestionIndex <= questions.length) {
      const currentQuestion = questions[currentQuestionIndex - 1];
      
      // Solo actualizamos si hay una respuesta seleccionada
      if (currentQuestion && currentQuestion.selectedOption) {
        let updatedProducts: ProductType[] = products.map(p => ({...p, isRecommended: false}));
        
        // Lógica para la Pregunta 1
        if (currentQuestion.id === 'q1') {
          if (currentQuestion.selectedOption === 'q1_1') {
            // En la farmacia
            updatedProducts = updatedProducts.map(p => {
              if (['disposable_pad', 'tampon', 'menstrual_cup', 'menstrual_disc', 'liner'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q1_2') {
            // En el supermercado
            updatedProducts = updatedProducts.map(p => {
              if (['reusable_pad', 'disposable_pad', 'tampon', 'liner'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q1_3') {
            // En la gasolinera
            updatedProducts = updatedProducts.map(p => {
              if (['disposable_pad', 'tampon', 'liner'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q1_4') {
            // En línea
            updatedProducts = updatedProducts.map(p => ({...p, isRecommended: true}));
          } else if (currentQuestion.selectedOption === 'q1_5') {
            // Gratis en una clínica
            updatedProducts = updatedProducts.map(p => {
              if (['disposable_pad', 'tampon', 'liner'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          }
        }
        
        // Lógica para la Pregunta 2
        else if (currentQuestion.id === 'q2') {
          if (currentQuestion.selectedOption === 'q2_1') {
            // About $5-10 per month
            updatedProducts = updatedProducts.map(p => {
              if (['disposable_pad', 'tampon', 'liner'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q2_2') {
            // About $15-20 per month
            updatedProducts = updatedProducts.map(p => {
              if (['menstrual_disc'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q2_3') {
            // About $20-50 one-time
            updatedProducts = updatedProducts.map(p => {
              if (['reusable_pad', 'menstrual_cup', 'period_underwear'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          }
        }
        
        // Lógica para la Pregunta 3
        else if (currentQuestion.id === 'q3') {
          if (currentQuestion.selectedOption === 'q3_1') {
            // Respuesta "sí" - puede nadar con el producto
            updatedProducts = updatedProducts.map(p => {
              if (['tampon', 'menstrual_cup', 'menstrual_disc'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q3_2') {
            // Respuesta "no" - no es necesario nadar con el producto
            updatedProducts = updatedProducts.map(p => {
              if (['reusable_pad', 'disposable_pad', 'period_underwear', 'liner'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          }
        }
        
        // Lógica para la Pregunta 4
        else if (currentQuestion.id === 'q4') {
          if (currentQuestion.selectedOption === 'q4_1') {
            // Two-four hours
            updatedProducts = updatedProducts.map(p => {
              if (['reusable_pad', 'disposable_pad', 'tampon', 'liner'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q4_2') {
            // Four-eight hours
            updatedProducts = updatedProducts.map(p => {
              if (['tampon', 'period_underwear'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q4_3') {
            // Up to 12 hours
            updatedProducts = updatedProducts.map(p => {
              if (['menstrual_cup', 'menstrual_disc', 'period_underwear'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          }
        }
        
        // Lógica para la Pregunta 5
        else if (currentQuestion.id === 'q5') {
          if (currentQuestion.selectedOption === 'q5_1') {
            // Usar fuera del cuerpo
            updatedProducts = updatedProducts.map(p => {
              if (['reusable_pad', 'disposable_pad', 'period_underwear', 'liner'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q5_2') {
            // Insertar en el cuerpo
            updatedProducts = updatedProducts.map(p => {
              if (['tampon', 'menstrual_cup', 'menstrual_disc'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          }
        }
        
        // Actualizar los productos en la UI
        setProducts(updatedProducts);
        
        // Guardar el estado de productos para esta pregunta específica
        setQuestionProducts(prev => ({
          ...prev,
          [currentQuestion.id]: updatedProducts
        }));
      }
    }
  }, [currentQuestionIndex, questions]);

  // Seleccionar respuesta
  const handleSelectOption = (questionId: string, optionId: string) => {
    const updatedQuestions = questions.map(q => 
      q.id === questionId ? {...q, selectedOption: optionId} : q
    );
    setQuestions(updatedQuestions);
  };

  // Evento cuando cambia la página del carrusel
  const handlePageChange = (event: any) => {
    // Calcular el índice de página basado en el desplazamiento
    const offset = event.nativeEvent.contentOffset.x;
    const page = Math.round(offset / windowWidth);
    if (page !== currentQuestionIndex) {
      setCurrentQuestionIndex(page);
    }
  };

  // Control del scroll en tiempo real
  const handleScroll = (event: any) => {
    const offset = event.nativeEvent.contentOffset.x;
    const currentPage = Math.round(offset / windowWidth);
    
    // Solo permitir cambios cuando estemos muy cerca del centro de una tarjeta
    const tolerance = 20; // Muy pequeña tolerancia
    const targetOffset = currentPage * windowWidth;
    
    if (Math.abs(offset - targetOffset) < tolerance) {
      if (currentPage !== currentQuestionIndex && currentPage >= 0 && currentPage < allSlides.length) {
        setCurrentQuestionIndex(currentPage);
      }
    }
  };

  const handleProductPress = (productId: number) => {
    // Aquí puedes navegar a la página de detalle del producto
    navigation.navigate('MenstrualProductDetail', { productId: productId });
  };

  const handleBookmarkPress = () => {
    // Implementar lógica de bookmark aquí
  };

  const resetSurvey = () => {
    setShowResults(false);
    setQuestions(questions.map(q => ({...q, selectedOption: null})));
    setTimeout(() => {
      flatListRef.current?.scrollToIndex({ index: 0, animated: true });
    }, 100);
  };

  const renderSlideItem = ({ item, index }: { item: any, index: number }) => {
    if (item.type === 'intro') {
      // Slide de introducción
      return (
        <View style={[styles.slideItem, { width: windowWidth }]}>
          <View style={[styles.card, styles.introCard]}>
            <Text style={styles.introText}>{item.content}</Text>
          </View>
        </View>
      );
    } else if (item.type === 'question') {
      // Slide de pregunta
      const question = item.question;
      return (
        <View style={[styles.slideItem, { width: windowWidth }]}>
          <View style={[styles.card, styles.questionCard]}>
            <Text style={styles.questionText}>{question.question}</Text>
            <View style={styles.optionsContainer}>
              {question.options.map((option: {id: string, text: string}) => (
                <TouchableOpacity
                  key={option.id}
                  style={[
                    styles.optionButton,
                    question.selectedOption === option.id && styles.selectedOption
                  ]}
                  onPress={() => handleSelectOption(question.id, option.id)}
                >
                  <View style={styles.radioButton}>
                    {question.selectedOption === option.id && 
                      <View style={styles.radioButtonInner} />
                    }
                  </View>
                  <Text style={styles.optionText}>{option.text}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      );
    } else if (item.type === 'results') {
      // Slide de resultados
      return (
        <View style={[styles.slideItem, { width: windowWidth }]}>
          <View style={[styles.card, styles.introCard]}>
            <Text style={styles.resultsText}>
              {item.content}
            </Text>
          </View>
        </View>
      );
    }
    return null;
  };

  // Pantalla principal con carrusel de slides
  return (
    <SafeAreaView style={styles.container}>
      <HeaderWithBookmark 
        title={getTranslation(translations, 'back_button')}
        centerTitle={getTranslation(translations, 'quiz')}
        hideBookmarkButton={true}
        onDonePress={() => navigation.goBack()}
      />
      {/* <Text style={{ fontFamily: 'SFProText-Medium', fontSize: 30 }}>PRUEBA</Text>
      <Text style={{ fontFamily: 'SF Pro Text Medium', fontSize: 30 }}>PRUEBA</Text>
      <Text style={{ fontFamily: 'SF Pro Text', fontSize: 30 }}>PRUEBA</Text> */}
      <View style={styles.content}>
        <View style={styles.carouselContainer}>
          <FlatList
            ref={flatListRef}
            data={allSlides}
            renderItem={renderSlideItem}
            keyExtractor={item => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            scrollEnabled={true}
            initialScrollIndex={0}
            snapToAlignment="center"
            snapToInterval={windowWidth}
            decelerationRate="normal"
            getItemLayout={(data, index) => ({
              length: windowWidth,
              offset: windowWidth * index,
              index,
            })}
            onScroll={handleScroll}
            contentContainerStyle={styles.flatListContainer}
            scrollEventThrottle={1}
            bounces={false}
            overScrollMode="never"
            disableIntervalMomentum={true}
          />
        </View>
        
        <View style={styles.productsGrid}>
          {products.map((product) => (
            <TouchableOpacity
              key={product.id}
              style={styles.productItem}
              onPress={() => handleProductPress(product.id_number)}
            >
              <Image 
                source={product.image} 
                style={[
                  styles.productImage,
                  !product.isRecommended && styles.disabledImage
                ]} 
              />
              <Text style={[
                styles.productText,
                product.isRecommended ? styles.recommendedText : styles.disabledText
              ]}>
                {product.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    flex: 1,
    paddingVertical: 8,
  },
  carouselContainer: {
    height: 280, 
  },
  cardContainer: {
    height: 280,
    marginBottom: 30,
  },
  slideItem: {
    height: 280,
    width: '100%',
    alignItems: 'center',
    paddingTop: 2,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    height: '90%', 
    width: '93%', 
    shadowColor: 'rgba(0, 0, 0, 0.15)',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 3,
  },
  introCard: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  questionCard: {
    justifyContent: 'flex-start',
  },
  introText: {
    fontFamily: 'SFProText-Medium',
    fontSize: 16,
    fontWeight: '500',
    color: '#000000',
    lineHeight: 24,
    alignSelf: 'flex-start',
    width: '100%',
    textAlign: 'left',
  },
  questionText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  optionsContainer: {
    flex: 1,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
    paddingVertical: 4,
    paddingHorizontal: 2,
    borderRadius: 3,
  },
  radioButton: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#4A3880',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  radioButtonInner: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: '#4A3880',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
  selectedOption: {
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  productItem: {
    width: '30%',
    alignItems: 'center',
    marginBottom: 16,
  },
  recommendedProduct: {
    opacity: 1,
  },
  disabledProduct: {
    opacity: 0.4,
  },
  productImage: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
    marginBottom: 8,
  },
  disabledImage: {
    opacity: 0.4,
  },
  productText: {
    fontSize: 12,
    textAlign: 'center',
    color: '#666',
  },
  disabledText: {
    color: '#999',
  },
  recommendedText: {
    color: '#4A3880',
    fontWeight: 'bold',
  },
  resetButton: {
    alignSelf: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  resetButtonText: {
    color: '#4A3880',
    fontSize: 14,
    fontWeight: 'bold',
  },
  resultTitle: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
    textAlign: 'center',
  },
  flatListContainer: {
    paddingHorizontal: 0,
  },
  resultsProductsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    width: '100%',
  },
  resultProductItem: {
    width: '30%',
    alignItems: 'center',
    marginHorizontal: 5,
    marginBottom: 10,
  },
  resultProductImage: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
    marginBottom: 5,
  },
  resultProductText: {
    fontSize: 12,
    textAlign: 'center',
    color: '#666',
  },
  resultsCard: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4A3880',
    marginBottom: 20,
    textAlign: 'center',
  },
  noResultsText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginVertical: 20,
  },
  resultsText: {
    fontSize: 15,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#333',
    lineHeight: 18,
    paddingHorizontal: 10,
    maxWidth: '95%',
  },
});

export default MenstruationSurvey;

