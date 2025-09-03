import { useState, useEffect, useCallback } from 'react';
import { Platform, NativeEventEmitter, NativeModules } from 'react-native';
import { ReminderItem, NativeReminderData } from '../types/reminders';

const { RemindersBridge } = NativeModules;

export const useRemindersSync = () => {
  const [reminders, setReminders] = useState<ReminderItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Convertir datos nativos a formato React Native
  const convertNativeToReminder = (nativeData: NativeReminderData): ReminderItem => ({
    id: nativeData.id,
    title: nativeData.title,
    text: nativeData.text,
    date: new Date(nativeData.date * 1000),
    repeatDays: nativeData.repeatDays,
    lastAlert: nativeData.lastAlert > 0 ? new Date(nativeData.lastAlert * 1000) : undefined,
  });

  // Convertir datos React Native a formato nativo
  const convertReminderToNative = (reminder: ReminderItem) => ({
    title: reminder.title,
    text: reminder.text,
    date: Math.floor(reminder.date.getTime() / 1000),
    repeatDays: reminder.repeatDays,
  });

  // Cargar reminders
  const loadReminders = useCallback(async () => {
    console.log('🔄 [Reminders] Iniciando carga de reminders...');
    console.log('📱 [Reminders] Plataforma:', Platform.OS);
    console.log('🌉 [Reminders] RemindersBridge disponible:', !!RemindersBridge);
    
    setLoading(true);
    setError(null);
    
    try {
      if (Platform.OS === 'ios' && RemindersBridge) {
        console.log('🍎 [Reminders] Usando puente nativo iOS');
        const nativeReminders = await RemindersBridge.getReminders();
        console.log('📋 [Reminders] Respuesta del puente iOS:', nativeReminders);
        
        const convertedReminders = nativeReminders.map(convertNativeToReminder);
        setReminders(convertedReminders);
        console.log('✅ [Reminders] Reminders cargados:', convertedReminders.length);
      } else {
        console.log('⚠️ [Reminders] No hay puente disponible');
        setReminders([]);
      }
    } catch (err) {
      console.error('❌ [Reminders] Error cargando reminders:', err);
      setError(err instanceof Error ? err.message : 'Error desconocido');
      setReminders([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Agregar reminder
  const addReminder = useCallback(async (reminder: ReminderItem) => {
    setError(null);
    
    try {
      console.log('➕ [Reminders] Agregando reminder:', reminder.title);
      
      if (Platform.OS === 'ios' && RemindersBridge) {
        const nativeData = convertReminderToNative(reminder);
        await RemindersBridge.addReminder(nativeData);
        console.log('✅ [Reminders] Reminder agregado exitosamente');
      } else {
        throw new Error('Puente no disponible');
      }
      
      await loadReminders();
      return true;
    } catch (err) {
      console.error('❌ [Reminders] Error agregando reminder:', err);
      setError(err instanceof Error ? err.message : 'Error al agregar recordatorio');
      return false;
    }
  }, [loadReminders]);

  // Actualizar reminder
  const updateReminder = useCallback(async (reminder: ReminderItem) => {
    if (!reminder.id) {
      setError('ID de reminder requerido');
      return false;
    }
    
    setError(null);
    
    try {
      console.log('✏️ [Reminders] Actualizando reminder:', reminder.id);
      
      if (Platform.OS === 'ios' && RemindersBridge) {
        const nativeData = {
          id: reminder.id,
          ...convertReminderToNative(reminder),
        };
        await RemindersBridge.updateReminder(nativeData);
        console.log('✅ [Reminders] Reminder actualizado exitosamente');
      } else {
        throw new Error('Puente no disponible');
      }
      
      await loadReminders();
      return true;
    } catch (err) {
      console.error('❌ [Reminders] Error actualizando reminder:', err);
      setError(err instanceof Error ? err.message : 'Error al actualizar recordatorio');
      return false;
    }
  }, [loadReminders]);

  // Eliminar reminder
  const deleteReminder = useCallback(async (id: string) => {
    setError(null);
    
    try {
      console.log('🗑️ [Reminders] Eliminando reminder:', id);
      
      if (Platform.OS === 'ios' && RemindersBridge) {
        await RemindersBridge.deleteReminder(id);
        console.log('✅ [Reminders] Reminder eliminado exitosamente');
      } else {
        throw new Error('Puente no disponible');
      }
      
      await loadReminders();
      return true;
    } catch (err) {
      console.error('❌ [Reminders] Error eliminando reminder:', err);
      setError(err instanceof Error ? err.message : 'Error al eliminar recordatorio');
      return false;
    }
  }, [loadReminders]);

  // Escuchar cambios desde nativo
  useEffect(() => {
    if (Platform.OS === 'ios' && RemindersBridge) {
      const eventEmitter = new NativeEventEmitter(RemindersBridge);
      const subscription = eventEmitter.addListener('remindersChanged', () => {
        console.log('🔄 [Reminders] Cambio detectado desde nativo, recargando...');
        loadReminders();
      });

      loadReminders();

      return () => {
        subscription.remove();
      };
    } else {
      loadReminders();
    }
  }, [loadReminders]);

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






