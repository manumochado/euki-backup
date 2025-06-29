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
import { AppRootShema } from '@/schemas/appRouterShemas';
import { HeaderWithBookmark } from '@/components/ui/HeaderWithBookmark';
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

const ContraceptionMethodsPage = ({ navigation }: Props) => {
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
      question: getTranslation(translations, 'how_want_start_method'),
      options: [
        { id: 'q1_1', text: getTranslation(translations, 'pn_my_own') },
        { id: 'q1_2', text: getTranslation(translations, 'at_a_clinic') },
        { id: 'q1_3', text: getTranslation(translations, 'want_permanent_method') },
      ],
      selectedOption: null,
    },
    {
      id: 'q2',
      question: getTranslation(translations, 'how_often_use_method'),
      options: [
        { id: 'q2_1', text: getTranslation(translations, 'when_i_have_sex') },
        { id: 'q2_2', text: getTranslation(translations, 'daily') },
        { id: 'q2_3', text: getTranslation(translations, 'weekly') },
        { id: 'q2_4', text: getTranslation(translations, 'monthly') },
        { id: 'q2_5', text: getTranslation(translations, 'yearly_or_less') },
      ],
      selectedOption: null,
    },
    {
      id: 'q3',
      question: getTranslation(translations, 'how_important_is_pregnancy'),
      options: [
        { id: 'q3_1', text: getTranslation(translations, 'very_important') },
        { id: 'q3_2', text: getTranslation(translations, 'somewhat_important') },
        { id: 'q3_3', text: getTranslation(translations, 'not_important') },
      ],
      selectedOption: null,
    },
    {
      id: 'q4',
      question: getTranslation(translations, 'what_benefic_interest'),
      options: [
        { id: 'q4_1', text: getTranslation(translations, 'regular_period') },
        { id: 'q4_2', text: getTranslation(translations, 'lighter_bleeding') },
        { id: 'q4_3', text: getTranslation(translations, 'less_cramping') },
        { id: 'q4_4', text: getTranslation(translations, 'less_acne') },
      ],
      selectedOption: null,
    },
    {
      id: 'q5',
      question: getTranslation(translations, 'what_side_effects_ok'),
      options: [
        { id: 'q5_1', text: getTranslation(translations, 'lighter_period') },
        { id: 'q5_2', text: getTranslation(translations, 'heavier_period') },
        { id: 'q5_3', text: getTranslation(translations, 'weight_gain') },
        { id: 'q5_4', text: getTranslation(translations, 'no_side_effects') },
      ],
      selectedOption: null,
    },
    {
      id: 'q6',
      question: getTranslation(translations, 'how_stop_using_method'),
      options: [
        { id: 'q1_1', text: getTranslation(translations, 'pn_my_own') },
        { id: 'q1_2', text: getTranslation(translations, 'at_a_clinic') },
        { id: 'q1_3', text: getTranslation(translations, 'want_permanent_method') },
      ],
      selectedOption: null,
    },
  ]);

  // Productos disponibles
  const [products, setProducts] = useState<ProductType[]>([
    {
      id: 'iud',
      id_number: 1,
      name: getTranslation(translations, 'iud'),
      image: require('@/assets/images/diu.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'copper_uid',
      id_number: 2,
      name: getTranslation(translations, 'copper_uid'),
      image: require('@/assets/images/copper_diu.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'implant',
      id_number: 3,
      name: getTranslation(translations, 'implant'),
      image: require('@/assets/images/implante.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'shot',
      id_number: 4,
      name: getTranslation(translations, 'shot'),
      image: require('@/assets/images/shot.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'patch',
      id_number: 5,
      name: getTranslation(translations, 'patch'),
      image: require('@/assets/images/path.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'pill',
      id_number: 6,
      name: getTranslation(translations, 'pill'),
      image: require('@/assets/images/pill.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'ring',
      id_number: 7,
      name: getTranslation(translations, 'ring'),
      image: require('@/assets/images/ring.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'other_barriers',
      id_number: 8,
      name: getTranslation(translations, 'other_barriers'),
      image: require('@/assets/images/other_barriers.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'condom',
      id_number: 9,
      name: getTranslation(translations, 'condom'),
      image: require('@/assets/images/condom.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'pull_out',
      id_number: 10,
      name: getTranslation(translations, 'pull_out'),
      image: require('@/assets/images/pull_out.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'tubes_tied',
      id_number: 11,
      name: getTranslation(translations, 'tubes_tied'),
      image: require('@/assets/images/trompes.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'fertility_awareness',
      id_number: 12,
      name: getTranslation(translations, 'rhythm'),
      image: require('@/assets/images/observation.png'),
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
      content: getTranslation(translations, 'contraception_quiz_instructions')
    };
    
    // Luego las preguntas
    const questionSlides = questions.map(q => ({
      id: q.id,
      type: 'question',
      question: q
    }));
    
    // Añadir slide de resultados con el contenido adecuado según si hay respuestas
    const hasUserAnswers = questions.some(q => q.selectedOption !== null);
    const resultsSlide = {
      id: 'results',
      type: 'results',
      content: hasUserAnswers 
        ? getTranslation(translations, 'recommended_methods')
        : getTranslation(translations, 'no_recommended_methods')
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
            // Opción 1: On my own - activa métodos 8, 9, 10 y 12
            updatedProducts = updatedProducts.map(p => {
              if (['other_barriers', 'condom', 'pull_out', 'fertility_awareness', 'pill'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q1_2') {
            // Opción 2: At a clinic - activa métodos 1 al 7
            updatedProducts = updatedProducts.map(p => {
              if (['iud', 'copper_uid', 'implant', 'shot', 'patch', 'pill', 'ring'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q1_3') {
            // Opción 3: Want permanent method - activa método 11
            updatedProducts = updatedProducts.map(p => {
              if (['tubes_tied'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          }
        }
        
        // Lógica para la Pregunta 2
        else if (currentQuestion.id === 'q2') {
          if (currentQuestion.selectedOption === 'q2_1') {
            // Opción 1: When I have sex - activa métodos 8, 9, 10 y 12
            updatedProducts = updatedProducts.map(p => {
              if (['other_barriers', 'condom', 'pull_out', 'fertility_awareness'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q2_2') {
            // Opción 2: Daily - activa método 6
            updatedProducts = updatedProducts.map(p => {
              if (['pill'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q2_3') {
            // Opción 3: Weekly - activa método 5
            updatedProducts = updatedProducts.map(p => {
              if (['patch'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q2_4') {
            // Opción 4: Monthly - activa métodos 4 y 7
            updatedProducts = updatedProducts.map(p => {
              if (['shot', 'ring'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q2_5') {
            // Opción 5: Yearly or less - activa métodos 1, 2, 3 y 11
            updatedProducts = updatedProducts.map(p => {
              if (['iud', 'copper_uid', 'implant', 'tubes_tied'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          }
        }
        
        // Lógica para la Pregunta 3
        else if (currentQuestion.id === 'q3') {
          if (currentQuestion.selectedOption === 'q3_1') {
            // Opción 1: Very important - activa métodos 1, 2, 3 y 11
            updatedProducts = updatedProducts.map(p => {
              if (['iud', 'copper_uid', 'implant', 'tubes_tied'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q3_2') {
            // Opción 2: Somewhat important - activa métodos 4, 5, 6 y 7
            updatedProducts = updatedProducts.map(p => {
              if (['shot', 'patch', 'pill', 'ring'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q3_3') {
            // Opción 3: Not important - activa métodos 8, 10 y 12
            updatedProducts = updatedProducts.map(p => {
              if (['other_barriers', 'condom', 'pull_out', 'fertility_awareness'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          }
        }
        
        // Lógica para la Pregunta 4
        else if (currentQuestion.id === 'q4') {
          if (currentQuestion.selectedOption === 'q4_1') {
            // Opción 1: Regular period - activa métodos 2 y 6
            updatedProducts = updatedProducts.map(p => {
              if (['copper_uid', 'pill'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q4_2') {
            // Opción 2: Lighter bleeding - activa métodos 1, 4, 5, 6 y 7
            updatedProducts = updatedProducts.map(p => {
              if (['iud', 'shot', 'patch', 'pill', 'ring'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q4_3') {
            // Opción 3: Less cramping - activa métodos 3, 5, 6 y 7
            updatedProducts = updatedProducts.map(p => {
              if (['implant', 'patch', 'pill', 'ring'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q4_4') {
            // Opción 4: Less acne - activa métodos 5, 6 y 7
            updatedProducts = updatedProducts.map(p => {
              if (['patch', 'pill', 'ring'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          }
        }
        
        // Lógica para la Pregunta 5
        else if (currentQuestion.id === 'q5') {
          if (currentQuestion.selectedOption === 'q5_1') {
            // Opción 1: Lighter period - activa métodos 1, 3, 5, 6 y 7
            updatedProducts = updatedProducts.map(p => {
              if (['iud', 'implant', 'patch', 'pill', 'ring'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q5_2') {
            // Opción 2: Heavier period - activa método 2
            updatedProducts = updatedProducts.map(p => {
              if (['copper_uid'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q5_3') {
            // Opción 3: Weight gain - activa método 4
            updatedProducts = updatedProducts.map(p => {
              if (['shot'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q5_4') {
            // Opción 4: No side effects - activa métodos 8, 9, 10, 11, 12
            updatedProducts = updatedProducts.map(p => {
              if (['other_barriers', 'condom', 'pull_out', 'tubes_tied', 'fertility_awareness'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          }
        }
        
        // Lógica para la Pregunta 6
        else if (currentQuestion.id === 'q6') {
          if (currentQuestion.selectedOption === 'q1_1') {
            // Opción 1: On my own - activa métodos 5, 6, 7, 8, 9, 10 y 12
            updatedProducts = updatedProducts.map(p => {
              if (['patch', 'pill', 'ring', 'other_barriers', 'condom', 'pull_out', 'fertility_awareness'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q1_2') {
            // Opción 2: At a clinic - activa métodos 1, 2, 3 y 4
            updatedProducts = updatedProducts.map(p => {
              if (['iud', 'copper_uid', 'implant', 'shot'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q1_3') {
            // Opción 3: Want permanent method - activa método 11
            updatedProducts = updatedProducts.map(p => {
              if (['tubes_tied'].includes(p.id)) {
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
    
    // Actualizar el slide de resultados con el contenido correcto
    const hasUserAnswers = updatedQuestions.some(q => q.selectedOption !== null);
    
    // Encontrar el índice del slide de resultados (último slide)
    const resultsIndex = allSlides.findIndex(slide => slide.id === 'results');
    if (resultsIndex !== -1) {
      const updatedSlides = [...allSlides];
      updatedSlides[resultsIndex] = {
        ...updatedSlides[resultsIndex],
        content: hasUserAnswers 
          ? getTranslation(translations, 'recommended_methods_menstruation')
          : getTranslation(translations, 'no_recommended_methods_menstruation')
      };
      setAllSlides(updatedSlides);
    }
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
    console.log('productId------', productId);
    navigation.navigate('ContraceptionMethodDetail', { methodId: productId });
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
            <Text style={styles.resultsText}>{item.content}</Text>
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
    height: 300, 
  },
  cardContainer: {
    height: 300,
    marginBottom: 30,
  },
  slideItem: {
    height: 300,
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
    fontFamily: 'SFProText-Regular',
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
    lineHeight: 20,
    paddingHorizontal: 10,
    maxWidth: '95%',
  },
});

export default ContraceptionMethodsPage;

