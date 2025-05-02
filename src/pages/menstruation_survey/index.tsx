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
      name: getTranslation(translations, 'reusable_pad'),
      image: require('@/assets/images/menstraution_product1.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'disposable_pad',
      name: getTranslation(translations, 'disposable_pad'),
      image: require('@/assets/images/menstraution_product2.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'tampon',
      name: getTranslation(translations, 'tampon'),
      image: require('@/assets/images/menstraution_product3.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'menstrual_cup',
      name: getTranslation(translations, 'menstrual_cup'),
      image: require('@/assets/images/menstraution_product4.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'menstrual_disc',
      name: getTranslation(translations, 'menstrual_disc'),
      image: require('@/assets/images/menstraution_product5.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'period_underwear',
      name: getTranslation(translations, 'period_underwear'),
      image: require('@/assets/images/menstraution_product6.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'liner',
      name: getTranslation(translations, 'liner'),
      image: require('@/assets/images/menstraution_product7.png'),
      isSelected: false,
      isRecommended: false,
    },
  ]);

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
    const resultsSlide = {
      id: 'results',
      type: 'results',
      content: 'Según tus respuestas, estos productos podrían funcionar para ti. Si respondiste más de dos preguntas que corresponden a un método determinado, ese método aparece a continuación.'
    };
    
    // Combinamos todas las slides
    setAllSlides([introSlide, ...questionSlides, resultsSlide]);
  }, [questions, translations]);

  // Seleccionar respuesta
  const handleSelectOption = (questionId: string, optionId: string) => {
    const updatedQuestions = questions.map(q => 
      q.id === questionId ? {...q, selectedOption: optionId} : q
    );
    setQuestions(updatedQuestions);
    
    // Determinar productos recomendados cuando se responden todas las preguntas
    const allAnswered = updatedQuestions.every(q => q.selectedOption !== null);
    if (allAnswered) {
      determineRecommendedProducts();
    }
  };

  // Evento cuando cambia la página del carrusel
  const handlePageChange = (event: any) => {
    // Calcular el índice de página basado en el desplazamiento
    const offset = event.nativeEvent.contentOffset.x;
    const page = Math.round(offset / (windowWidth - 32));
    if (page !== currentQuestionIndex) {
      setCurrentQuestionIndex(page);
    }
  };

  // Determinar productos recomendados basados en las respuestas
  const determineRecommendedProducts = () => {
    // Crear una copia de los productos
    let updatedProducts = [...products];
    
    // Reiniciar recomendaciones
    updatedProducts = updatedProducts.map(p => ({...p, isRecommended: false}));
    
    // Algoritmo básico para determinar productos recomendados
    // Pregunta 1: Preferencia sobre usar fuera o insertar
    const q1Answer = questions[0].selectedOption;
    if (q1Answer === 'q1_1') {
      // Prefiere usar fuera: toallas, ropa interior
      updatedProducts = updatedProducts.map(p => 
        ['reusable_pad', 'disposable_pad', 'period_underwear', 'liner'].includes(p.id) 
          ? {...p, isRecommended: true} 
          : p
      );
    } else if (q1Answer === 'q1_2') {
      // Prefiere insertar: tampones, copa, disco
      updatedProducts = updatedProducts.map(p => 
        ['tampon', 'menstrual_cup', 'menstrual_disc'].includes(p.id) 
          ? {...p, isRecommended: true} 
          : p
      );
    }
    
    // Pregunta 2: Frecuencia de cambio
    const q2Answer = questions[1].selectedOption;
    if (q2Answer === 'q2_3') { // Hasta 12 horas
      // Incrementar recomendación para copa y disco
      updatedProducts = updatedProducts.map(p => 
        ['menstrual_cup', 'menstrual_disc'].includes(p.id) 
          ? {...p, isRecommended: p.isRecommended || true} 
          : p
      );
    }
    
    // Pregunta 3: Actividades acuáticas/especiales
    const q3Answer = questions[2].selectedOption;
    if (q3Answer === 'q3_1') { // Sí a natación, etc.
      // Favorable para tampones, copa, disco
      updatedProducts = updatedProducts.map(p => 
        ['tampon', 'menstrual_cup', 'menstrual_disc'].includes(p.id) 
          ? {...p, isRecommended: p.isRecommended || true} 
          : p
      );
    }
    
    // Pregunta 4: Presupuesto
    const q4Answer = questions[3].selectedOption;
    if (q4Answer === 'q4_3') { // Productos de larga duración
      // Favorable para productos reutilizables
      updatedProducts = updatedProducts.map(p => 
        ['reusable_pad', 'menstrual_cup', 'menstrual_disc', 'period_underwear'].includes(p.id) 
          ? {...p, isRecommended: p.isRecommended || true} 
          : p
      );
    }
    
    setProducts(updatedProducts);
  };

  const handleProductPress = (productId: string) => {
    // Aquí puedes navegar a la página de detalle del producto
    navigation.navigate('MenstrualProductDetail', { productId: parseInt(productId) });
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
            <Text style={styles.introText}>{item.content}</Text>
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
        title={currentQuestionIndex === 0 ? "DONE" : "QUIZ"}
        onBookmarkPress={handleBookmarkPress}
      />
      <View style={styles.content}>
        <View style={styles.carouselContainer}>
          <FlatList
            ref={flatListRef}
            data={allSlides}
            renderItem={renderSlideItem}
            keyExtractor={item => item.id}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            scrollEnabled={true}
            initialScrollIndex={0}
            snapToAlignment="center"
            snapToInterval={windowWidth}
            decelerationRate="fast"
            getItemLayout={(data, index) => ({
              length: windowWidth,
              offset: windowWidth * index,
              index,
            })}
            onMomentumScrollEnd={handlePageChange}
            contentContainerStyle={styles.flatListContainer}
          />
        </View>
        
        <View style={styles.productsGrid}>
          {products.map((product) => (
            <View key={product.id} style={styles.productItem}>
              <Image source={product.image} style={styles.productImage} />
              <Text style={styles.productText}>{product.name}</Text>
            </View>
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
    paddingVertical: 16,
  },
  carouselContainer: {
    height: 280, 
    marginBottom: 30,
    marginTop: 10,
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
    fontFamily: 'SF Pro Text',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#333',
    lineHeight: 26,
    alignSelf: 'center',
    width: '100%',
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
    backgroundColor: 'rgba(74, 56, 128, 0.1)',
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
    tintColor: '#ccc',
  },
  productText: {
    fontSize: 12,
    textAlign: 'center',
    color: '#666',
  },
  recommendedText: {
    color: '#4A3880',
    fontWeight: 'bold',
  },
  disabledText: {
    color: '#999',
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
});

export default MenstruationSurvey;
