import React, { useState, useEffect, useContext, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  StyleSheet,
  Platform,
  Image,
  Animated,
  PanResponder,
  NativeModules,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { LocalizationContext } from '@/components/ui/Translations';
import { getTranslation } from '@/utils/translations';
import DatePicker from '@/components/ui/DatePicker';
import dayjs from 'dayjs';
import { HeaderWithBookmark } from '@/components/ui/HeaderWithBookmark';

// Importar los puentes nativos
const { EukiReminderBridge, RemindersBridge } = NativeModules;

// Tipos
interface ReminderItem {
  id?: string;
  title?: string;
  text?: string;
  date?: Date;
  repeatDays?: number;
  lastAlert?: Date;
}

interface ReminderFormData {
  title: string;
  text: string;
  date: Date;
  repeatDays: number;
}

const REPEAT_OPTIONS = [
  { label: 'reminders.none', value: -1 },
  ...Array.from({ length: 30 }, (_, i) => ({
    label: `reminders.${i + 1}_days`,
    value: i + 1
  }))
];

// Hook para manejar reminders con puentes nativos
const useReminders = () => {
  const [reminders, setReminders] = useState<ReminderItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Convertir datos nativos a formato React Native
  const convertNativeToReminder = (nativeData: any): ReminderItem => ({
    id: nativeData.id?.toString(),
    title: nativeData.title || '',
    text: nativeData.text || '',
    date: new Date(nativeData.date * 1000), // Convertir de segundos a milisegundos
    repeatDays: nativeData.repeatDays || 0,
    lastAlert: nativeData.lastAlert && nativeData.lastAlert > 0 ? new Date(nativeData.lastAlert * 1000) : undefined,
  });

  // Convertir datos React Native a formato nativo
  const convertReminderToNative = (reminder: ReminderItem) => ({
    title: reminder.title || '',
    text: reminder.text || '',
    date: Math.floor((reminder.date || new Date()).getTime() / 1000), // Convertir a segundos
    repeatDays: reminder.repeatDays || 0,
  });

  // Función para cargar reminders desde puente nativo
  const loadReminders = async () => {
    console.log('🔄 [Reminders] Iniciando carga de reminders...');
    console.log('📱 [Reminders] Plataforma:', Platform.OS);
    console.log('🌉 [Reminders] EukiReminderBridge disponible:', !!EukiReminderBridge);
    console.log('🌉 [Reminders] RemindersBridge disponible:', !!RemindersBridge);
    
    setLoading(true);
    setError(null);
    
    try {
      let remindersList: any[] = [];
      
      if (Platform.OS === 'android' && EukiReminderBridge) {
        console.log('🤖 [Reminders] Usando puente nativo Android');
        console.log('📞 [Reminders] Llamando a EukiReminderBridge.getReminders()...');
        
        remindersList = await EukiReminderBridge.getReminders();
        console.log('📋 [Reminders] Respuesta del puente Android:', remindersList);
        
      } else if (Platform.OS === 'ios' && RemindersBridge) {
        console.log('🍎 [Reminders] Usando puente nativo iOS');
        console.log('📞 [Reminders] Llamando a RemindersBridge.getReminders()...');
        
        remindersList = await RemindersBridge.getReminders();
        console.log('📋 [Reminders] Respuesta del puente iOS:', remindersList);
        
      } else {
        console.log('⚠️ [Reminders] No hay puente disponible, usando AsyncStorage como fallback');
        // Fallback a AsyncStorage si no hay puente disponible
        const stored = await AsyncStorage.getItem('RemindesKey');
        if (stored) {
          const remindersData = JSON.parse(stored);
          remindersList = Array.isArray(remindersData) ? remindersData : [];
        }
      }
      
      console.log('📊 [Reminders] Tipo de respuesta:', typeof remindersList);
      console.log('📊 [Reminders] Es array:', Array.isArray(remindersList));
      console.log('📊 [Reminders] Longitud:', remindersList?.length || 0);
      
      if (remindersList && Array.isArray(remindersList)) {
        const parsedReminders = remindersList.map((item: any, index: number) => {
          console.log(`🔍 [Reminders] Procesando item ${index}:`, item);
          return convertNativeToReminder(item);
        });
        console.log('✅ [Reminders] Reminders procesados:', parsedReminders);
        setReminders(parsedReminders);
      } else {
        console.log('⚠️ [Reminders] Respuesta inválida del puente, estableciendo array vacío');
        setReminders([]);
      }
    } catch (error) {
      console.error('❌ [Reminders] Error loading reminders:', error);
      console.error('❌ [Reminders] Stack trace:', error instanceof Error ? error.stack : 'No stack available');
      setError(error instanceof Error ? error.message : 'Error desconocido');
      setReminders([]);
    } finally {
      console.log('🏁 [Reminders] Carga completada');
      setLoading(false);
    }
  };

  // Función para agregar reminder
  const addReminder = async (reminder: ReminderItem) => {
    console.log('➕ [Reminders] Agregando reminder:', reminder);
    console.log('📱 [Reminders] Plataforma:', Platform.OS);
    
    try {
      const nativeData = convertReminderToNative(reminder);
      console.log('📤 [Reminders] Datos convertidos a nativo:', nativeData);
      
      if (Platform.OS === 'android' && EukiReminderBridge) {
        console.log('🤖 [Reminders] Usando puente nativo Android para agregar');
        await EukiReminderBridge.addReminder(nativeData);
        console.log('✅ [Reminders] Reminder agregado exitosamente en Android');
        
      } else if (Platform.OS === 'ios' && RemindersBridge) {
        console.log('🍎 [Reminders] Usando puente nativo iOS para agregar');
        await RemindersBridge.addReminder(nativeData);
        console.log('✅ [Reminders] Reminder agregado exitosamente en iOS');
        
      } else {
        console.log('⚠️ [Reminders] No hay puente disponible, usando AsyncStorage como fallback');
        // Fallback a AsyncStorage
        const newReminder = {
          ...reminder,
          id: reminder.id || Date.now().toString(),
        };
        const updatedReminders = [...reminders, newReminder];
        await AsyncStorage.setItem('RemindesKey', JSON.stringify(updatedReminders));
        setReminders(updatedReminders);
      }
      
      await loadReminders(); // Recargar lista
      return true;
    } catch (error) {
      console.error('❌ [Reminders] Error adding reminder:', error);
      console.error('❌ [Reminders] Stack trace:', error instanceof Error ? error.stack : 'No stack available');
      setError(error instanceof Error ? error.message : 'Error al agregar recordatorio');
      return false;
    }
  };

  // Función para actualizar reminder
  const updateReminder = async (id: string, updatedReminder: ReminderItem) => {
    console.log('✏️ [Reminders] Actualizando reminder con ID:', id);
    console.log('📱 [Reminders] Plataforma:', Platform.OS);
    
    try {
      if (!id) {
        throw new Error('ID de reminder requerido');
      }
      
      const nativeData = {
        id: id,
        ...convertReminderToNative(updatedReminder),
      };
      console.log('📤 [Reminders] Datos para actualizar:', nativeData);
      
      if (Platform.OS === 'android' && EukiReminderBridge) {
        console.log('🤖 [Reminders] Usando puente nativo Android para actualizar');
        await EukiReminderBridge.updateReminder(nativeData);
        console.log('✅ [Reminders] Reminder actualizado exitosamente en Android');
        
      } else if (Platform.OS === 'ios' && RemindersBridge) {
        console.log('🍎 [Reminders] Usando puente nativo iOS para actualizar');
        await RemindersBridge.updateReminder(nativeData);
        console.log('✅ [Reminders] Reminder actualizado exitosamente en iOS');
        
      } else {
        console.log('⚠️ [Reminders] No hay puente disponible, usando AsyncStorage como fallback');
        // Fallback a AsyncStorage
        const updatedReminders = reminders.map(reminder =>
          reminder.id === id ? { ...reminder, ...updatedReminder } : reminder
        );
        await AsyncStorage.setItem('RemindesKey', JSON.stringify(updatedReminders));
        setReminders(updatedReminders);
      }
      
      await loadReminders(); // Recargar lista
      return true;
    } catch (error) {
      console.error('❌ [Reminders] Error updating reminder:', error);
      console.error('❌ [Reminders] Stack trace:', error instanceof Error ? error.stack : 'No stack available');
      setError(error instanceof Error ? error.message : 'Error al actualizar recordatorio');
      return false;
    }
  };

  // Función para eliminar reminder
  const deleteReminder = async (id: string) => {
    console.log('🗑️ [Reminders] Eliminando reminder con ID:', id);
    console.log('📱 [Reminders] Plataforma:', Platform.OS);
    
    try {
      if (Platform.OS === 'android' && EukiReminderBridge) {
        console.log('🤖 [Reminders] Usando puente nativo Android para eliminar');
        
        // Android requiere el objeto completo para eliminar
        const reminderToDelete = reminders.find(r => r.id === id);
        if (reminderToDelete) {
          const reminderData = {
            id: parseInt(id),
            title: reminderToDelete.title || '',
            text: reminderToDelete.text || '',
            date: reminderToDelete.date ? Math.floor(reminderToDelete.date.getTime() / 1000) : Math.floor(Date.now() / 1000),
            repeatDays: reminderToDelete.repeatDays || 0,
          };
          console.log('📤 [Reminders] Datos enviados al puente Android para eliminar:', reminderData);
          await EukiReminderBridge.removeReminder(reminderData);
          console.log('✅ [Reminders] Reminder eliminado exitosamente en Android');
        }
        
      } else if (Platform.OS === 'ios' && RemindersBridge) {
        console.log('🍎 [Reminders] Usando puente nativo iOS para eliminar');
        await RemindersBridge.deleteReminder(id);
        console.log('✅ [Reminders] Reminder eliminado exitosamente en iOS');
        
      } else {
        console.log('⚠️ [Reminders] No hay puente disponible, usando AsyncStorage como fallback');
        // Fallback a AsyncStorage
        const updatedReminders = reminders.filter(reminder => reminder.id !== id);
        await AsyncStorage.setItem('RemindesKey', JSON.stringify(updatedReminders));
        setReminders(updatedReminders);
      }
      
      await loadReminders(); // Recargar lista
      return true;
    } catch (error) {
      console.error('❌ [Reminders] Error deleting reminder:', error);
      console.error('❌ [Reminders] Stack trace:', error instanceof Error ? error.stack : 'No stack available');
      setError(error instanceof Error ? error.message : 'Error al eliminar recordatorio');
      return false;
    }
  };



  useEffect(() => {
    console.log('🚀 [Reminders] useEffect ejecutado - cargando reminders iniciales');
    loadReminders();
  }, []);

  return {
    reminders,
    loading,
    error,
    addReminder,
    updateReminder,
    deleteReminder,
    loadReminders,
  };
};

// Componente principal
const RemindersScreen = ({ navigation }: any) => {
  const { translations } = useContext(LocalizationContext);
  const { reminders, loading, error, addReminder, updateReminder, deleteReminder } = useReminders();
  
  // Log del estado actual
  console.log('📊 [Reminders] Estado actual:', {
    remindersCount: reminders.length,
    loading,
    error,
    platform: Platform.OS,
    hasAndroidBridge: !!EukiReminderBridge,
    hasIOSBridge: !!RemindersBridge
  });
  const [swipeableItems, setSwipeableItems] = useState<any[]>([]);
  const scrollViewRef = useRef<ScrollView>(null);

  const SWIPE_THRESHOLD = 80;
  const DELETE_BUTTON_WIDTH = 130;
  
  const [formData, setFormData] = useState<ReminderFormData>({
    title: '',
    text: '',
    date: new Date(),
    repeatDays: 0,
  });

  useEffect(() => {
    // Crear items swipeables cuando cambian los reminders
    const items = reminders.map((reminder) => ({
      id: reminder.id,
      reminder,
      translateX: new Animated.Value(0),
      isOpen: false,
    }));
    setSwipeableItems(items);
  }, [reminders]);
  
  const [showRepeatPicker, setShowRepeatPicker] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const handleSave = async () => {
    if (!formData.title.trim() || !formData.text.trim()) {
      Alert.alert(getTranslation(translations, 'error_message_title'), getTranslation(translations, 'reminder_all_fields'));
      return;
    }

    const reminderData: ReminderItem = {
      title: formData.title.trim(),
      text: formData.text.trim(),
      date: formData.date,
      repeatDays: formData.repeatDays,
    };

    try {
      if (editingId) {
        await updateReminder(editingId, reminderData);
      } else {
        await addReminder(reminderData);
      }
      
      // Limpiar formulario
      setFormData({
        title: '',
        text: '',
        date: new Date(),
        repeatDays: 0,
      });
      setEditingId(null);
      setIsEditing(false);
      setShowForm(false);
    } catch (error) {
      Alert.alert(getTranslation(translations, 'reminders.error'), getTranslation(translations, 'reminders.save_error'));
    }
  };

  const handleEdit = (reminder: ReminderItem) => {
    setFormData({
      title: reminder.title || '',
      text: reminder.text || '',
      date: reminder.date || new Date(),
      repeatDays: reminder.repeatDays || 0,
    });
    setEditingId(reminder.id || null);
    setIsEditing(true);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    deleteReminder(id);
  };

  const handleCancel = () => {
    setFormData({
      title: '',
      text: '',
      date: new Date(),
      repeatDays: 0,
    });
    setEditingId(null);
    setIsEditing(false);
    setShowForm(false);
  };

  const formatDate = (date: Date) => {
    return dayjs(date).format('ddd, MMM D, YYYY h:mm A');
  };

  const getRepeatText = (repeatDays: number) => {
    if (repeatDays === 0) {
      return getTranslation(translations, 'repeat');
    }
    if (repeatDays === -1) {
      return getTranslation(translations, 'none');
    }
    return getTranslation(translations, 'repeat_format').replace('%d', repeatDays.toString());
  };

  const createPanResponder = (item: any) => {
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gestureState) => {
        return Math.abs(gestureState.dx) > Math.abs(gestureState.dy) && Math.abs(gestureState.dx) > 10;
      },
      onPanResponderGrant: () => {
        setSwipeableItems(prev => 
          prev.map(otherItem => {
            if (otherItem.id !== item.id && otherItem.isOpen) {
              Animated.spring(otherItem.translateX, {
                toValue: 0,
                useNativeDriver: true,
              }).start();
              return { ...otherItem, isOpen: false };
            }
            return otherItem;
          })
        );
      },
      onPanResponderMove: (_, gestureState) => {
        const newValue = Math.min(0, Math.max(-DELETE_BUTTON_WIDTH, gestureState.dx));
        item.translateX.setValue(newValue);
      },
      onPanResponderRelease: (_, gestureState) => {
        const shouldOpen = gestureState.dx < -SWIPE_THRESHOLD;
        const shouldClose = gestureState.dx > -SWIPE_THRESHOLD / 2;
        
        if (shouldOpen) {
          Animated.spring(item.translateX, {
            toValue: -DELETE_BUTTON_WIDTH,
            useNativeDriver: true,
          }).start();
          setSwipeableItems(prev => 
            prev.map(otherItem => 
              otherItem.id === item.id 
                ? { ...otherItem, isOpen: true }
                : otherItem
            )
          );
        } else if (shouldClose) {
          Animated.spring(item.translateX, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
          setSwipeableItems(prev => 
            prev.map(otherItem => 
              otherItem.id === item.id 
                ? { ...otherItem, isOpen: false }
                : otherItem
            )
          );
        }
      },
    });
  };

  return (
    <View style={styles.container}>
        <HeaderWithBookmark title={getTranslation(translations, 'back_button')} hideBookmarkButton />
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.headerLeft}
          onPress={() => {
            setFormData({
              title: '',
              text: '',
              date: new Date(),
              repeatDays: 0,
            });
            setEditingId(null);
            setIsEditing(false);
            setShowForm(true);
          }}
        >
          <Image 
            source={require('@/assets/images/plus.png')}
            style={styles.headerIcon}
          />
          <Text style={styles.headerTitle}>
            {getTranslation(translations, 'contraception_uid_1')}
          </Text>
        </TouchableOpacity>
        
       
      </View>

      <ScrollView style={styles.scrollView}>
        {/* Formulario */}
        {showForm && (
          <View style={styles.formContainer}>
          
          {/* Título */}
          <View style={styles.inputContainer}>
           
            <TextInput
              style={styles.textInput}
              value={formData.title}
              onChangeText={(text) => setFormData({ ...formData, title: text })}
              placeholder={getTranslation(translations, 'title')}
              placeholderTextColor="#999"
            />
          </View>

          {/* Descripción */}
          <View style={styles.inputContainer}>
            
            <TextInput
              style={[styles.textInput, styles.textArea]}
              value={formData.text}
              onChangeText={(text) => setFormData({ ...formData, text: text })}
              placeholder={getTranslation(translations, 'text')}
              placeholderTextColor="#999"
              multiline
              numberOfLines={3}
            />
          </View>

          {/* Fecha y hora */}
          <View style={styles.inputContainer}>
            <TouchableOpacity
              style={styles.pickerButton}
              onPress={() => setShowDatePicker(true)}
            >
              <Text style={styles.pickerButtonText}>
                {formatDate(formData.date)}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Repetición */}
          <View style={styles.inputContainer}>
            <TouchableOpacity
              style={styles.pickerButton}
              onPress={() => setShowRepeatPicker(true)}
            >
              <Text style={styles.pickerButtonText}>
                {getRepeatText(formData.repeatDays)}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Botones */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
              <Text style={styles.cancelButtonText}>{getTranslation(translations, 'cancel').toUpperCase()}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveButtonText}>
                {isEditing ? getTranslation(translations, 'update').toUpperCase() : getTranslation(translations, 'add').toUpperCase()}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        )}

        {/* Lista de recordatorios */}
        <View style={styles.listContainer}>
          {
            swipeableItems.length > 0 && (
              <Text style={styles.sectionTitle}>
            {getTranslation(translations, 'scheduled')}
          </Text>    
            )
          }
          
          
          {loading ? (
            <View style={styles.loadingContainer}>
              <Text style={styles.loadingText}>
                {getTranslation(translations, 'loading')}
              </Text>
            </View>
          ) : error ? (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>
                {getTranslation(translations, 'error')}: {error}
              </Text>
            </View>
          ) : swipeableItems.length === 0 ? (
            <Text style={styles.emptyText}>
            </Text>
          ) : (
            swipeableItems.map((item, index, array) => (
              <View key={item.id} style={styles.swipeableContainer}>
                {/* Botón DELETE detrás del contenido */}
                <View style={styles.deleteButtonContainer}>
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => handleDelete(item.reminder.id!)}
                  >
                    <Text style={styles.deleteButtonText}>
                      {getTranslation(translations, 'delete')}
                    </Text>
                  </TouchableOpacity>
                </View>
                
                {/* Contenido del reminder */}
                <Animated.View
                  style={[
                    styles.reminderCard,
                    index === 0 && styles.firstCard,
                    index === array.length - 1 && styles.lastCard,
                    {
                      transform: [{ translateX: item.translateX }],
                    },
                  ]}
                  {...createPanResponder(item).panHandlers}
                >
                  <TouchableOpacity
                    style={styles.reminderContent}
                    onPress={() => handleEdit(item.reminder)}
                  >
                    <Text style={styles.reminderTitle}>
                      {item.reminder.title}
                    </Text>
                  </TouchableOpacity>
                </Animated.View>
              </View>
            ))
          )}
        </View>
      </ScrollView>



      {/* Repeat Picker */}
      {showRepeatPicker && (
        <View style={styles.pickerModal}>
          <View style={styles.pickerContainer}>
            
            <ScrollView style={styles.pickerContent}>
              {REPEAT_OPTIONS.map((option) => (
                <TouchableOpacity
                  key={option.value}
                  style={[
                    styles.pickerOption,
                    formData.repeatDays === option.value && styles.pickerOptionSelected
                  ]}
                  onPress={() => {
                    setFormData({ ...formData, repeatDays: option.value });
                    setShowRepeatPicker(false);
                  }}
                >
                  <Text style={[
                    styles.pickerOptionText,
                    formData.repeatDays === option.value && styles.pickerOptionTextSelected
                  ]}>
                    {option.value === -1 
                      ? getTranslation(translations, 'none')
                      : option.value === 0
                      ? getTranslation(translations, 'repeat')
                      : `${option.value} ${getTranslation(translations, 'days')}`
                    }
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      )}

      {/* Date Picker */}
      {showDatePicker && (
        <View style={styles.pickerModal}>
          <View style={styles.pickerContainer}>
            <View style={styles.pickerHeader}>
              <TouchableOpacity onPress={() => setShowDatePicker(false)}>
                <Text style={styles.pickerCancelText}>{getTranslation(translations, 'cancel')}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  setShowDatePicker(false);
                }}
              >
                <Text style={styles.pickerDoneText}>{getTranslation(translations, 'done')}</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.datePickerContainer}>
              <DatePicker
                date={dayjs(formData.date)}
                mode="single"
                minDate={dayjs()}
                onChange={(params: any) => {
                  if (params.date) {
                    setFormData({ ...formData, date: new Date(params.date) });
                  }
                }}
              />
            </View>
            
            {/* Time Selector */}
            <View style={styles.timeSelectorContainer}>
              <Text style={styles.timeSelectorTitle}>Time:</Text>
              <ScrollView style={styles.timeSelectorContent}>
                {Array.from({ length: 24 }, (_, hour) => (
                  <View key={hour} style={styles.timeRow}>
                    {Array.from({ length: 4 }, (_, minute) => {
                      const time = hour * 60 + minute * 15;
                      const hours = Math.floor(time / 60);
                      const minutes = time % 60;
                      const timeString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
                      const currentTime = dayjs(formData.date);
                      const isSelected = currentTime.hour() === hours && currentTime.minute() === minutes;
                      
                      return (
                        <TouchableOpacity
                          key={minute}
                          style={[
                            styles.timeOption,
                            isSelected && styles.timeOptionSelected
                          ]}
                          onPress={() => {
                            const newDate = dayjs(formData.date)
                              .hour(hours)
                              .minute(minutes)
                              .toDate();
                            setFormData({ ...formData, date: newDate });
                          }}
                        >
                          <Text style={[
                            styles.timeOptionText,
                            isSelected && styles.timeOptionTextSelected
                          ]}>
                            {timeString}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                ))}
              </ScrollView>
            </View>
          </View>
        </View>
      )}



    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f7f6',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#FFFFFF',
    minHeight: 80,
    borderBottomWidth: 1,
    borderBottomColor: '#000000',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    width: 24,
    height: 24,
    marginRight: 8,
    tintColor: '#5b4b9c',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#4934a8',
    textAlign: 'left',
  },
  platformIndicator: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  platformText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  doneButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  doneButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  formContainer: {
    backgroundColor: 'white',
    padding: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 0,
    color: '#000000',
    textAlign: 'left',
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 10,
    minHeight: 80,
    backgroundColor: '#f1f7f6',
    borderBottomWidth: 1,
    borderBottomColor: '#000000',
    textAlignVertical: 'center',
  },
  inputContainer: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
    color: '#333',
  },
  repeatLabel: {
    color: '#999',
  },
  textInput: {
    borderBottomWidth: 1,
    borderBottomColor: '#a69dd1',
    paddingVertical: 16,
    fontSize: 16,
    backgroundColor: '#f6f5f9',
    color: '#333',
    paddingHorizontal: 12,
    minHeight: 56,
  },
  textArea: {
    textAlignVertical: 'top',
  },
  pickerButton: {
    borderBottomWidth: 1,
    borderBottomColor: '#a69dd1',
    paddingVertical: 12,
    backgroundColor: 'transparent',
  },
  pickerButtonText: {
    fontSize: 16,
    color: '#333',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 28,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#5b4b9c',
    fontSize: 18,
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#5b4b9c',
    fontSize: 18,
    fontWeight: '600',
  },
  listContainer: {
    backgroundColor: '#f1f7f6',
    margin: 0,
    padding: 0,
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    fontSize: 16,
    fontStyle: 'italic',
    paddingHorizontal: 16,
    marginTop: 50,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
    paddingHorizontal: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#ff4444',
    textAlign: 'center',
  },
  reminderItem: {
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  reminderContentOld: {
    marginBottom: 8,
  },
  reminderTitleOld: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  reminderText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  reminderDate: {
    fontSize: 12,
    color: '#999',
    marginBottom: 2,
  },
  reminderRepeat: {
    fontSize: 12,
    color: '#007AFF',
  },
  reminderActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  editButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    marginRight: 8,
  },
  editButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  deleteButtonOld: {
    backgroundColor: '#FF3B30',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  deleteButtonTextOld: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  pickerModal: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pickerContainer: {
    backgroundColor: 'white',
    borderRadius: 0,
    width: '90%',
    height: '95%',
  },
  pickerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  pickerCancelText: {
    color: '#007AFF',
    fontSize: 16,
  },
  pickerDoneText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
  },
  pickerContent: {
    padding: 16,
    flex: 1,
  },
  pickerOption: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  pickerOptionSelected: {
    backgroundColor: '#f0f8ff',
  },
  pickerOptionText: {
    fontSize: 16,
    color: '#333',
  },
  pickerOptionTextSelected: {
    color: '#007AFF',
    fontWeight: '600',
  },
  swipeableContainer: {
    position: 'relative',
  },
  deleteButtonContainer: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 130,
    backgroundColor: '#D6B9FF',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  deleteButton: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteButtonText: {
    fontSize: 16,
    fontWeight: '500',
    fontFamily: 'SFProText-Medium',
    color: '#614FC2',
    textTransform: 'uppercase',
  },
  reminderCard: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    padding: 20,
    marginBottom: 0,
    borderTopWidth: 0,
    borderBottomWidth: 1,
    borderTopColor: '#000000',
    borderBottomColor: '#000000',
    elevation: 0,
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    zIndex: 2,
    minHeight: 80,
  },
  reminderContent: {
    width: '100%',
    flex: 1,
    justifyContent: 'center',
  },
  reminderTitle: {
    fontSize: 16,
    fontWeight: '500',
    fontFamily: 'SFProText-Medium',
    color: '#4A3880',
    textAlign: 'left',
  },
  firstCard: {
    borderTopWidth: 1,
  },
  lastCard: {
    borderBottomWidth: 1,
  },
  datePickerContainer: {
    backgroundColor: 'white',
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 8,
  },
  timeOption: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginHorizontal: 4,
  },
  timeOptionSelected: {
    backgroundColor: '#5b4b9c',
  },
  timeOptionText: {
    fontSize: 16,
    color: '#333',
  },
  timeOptionTextSelected: {
    color: 'white',
    fontWeight: '600',
  },
  timeSelectorContainer: {
    flex: 1,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  timeSelectorTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
    textAlign: 'center',
  },
  timeSelectorContent: {
    height: '100%',
  },
});

export default RemindersScreen;