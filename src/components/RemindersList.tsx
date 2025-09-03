import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, Alert, StyleSheet } from 'react-native';
import { useRemindersSync } from '../lib/hooks/useRemindersSync';
import { ReminderItem } from '../lib/types/reminders';

const RemindersList = () => {
  const { reminders, loading, error, addReminder, deleteReminder } = useRemindersSync();
  const [formData, setFormData] = useState({
    title: '',
    text: '',
    date: new Date(),
    repeatDays: 0,
  });

  const handleAddReminder = async () => {
    if (!formData.title.trim() || !formData.text.trim()) {
      Alert.alert('Error', 'Completa todos los campos');
      return;
    }

    const success = await addReminder({
      title: formData.title.trim(),
      text: formData.text.trim(),
      date: formData.date,
      repeatDays: formData.repeatDays,
    });

    if (success) {
      setFormData({ title: '', text: '', date: new Date(), repeatDays: 0 });
      Alert.alert('Éxito', 'Recordatorio agregado');
    }
  };

  const handleDeleteReminder = async (id: string) => {
    Alert.alert(
      'Confirmar',
      '¿Eliminar este recordatorio?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            await deleteReminder(id);
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <Text>Cargando recordatorios...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Error: {error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Formulario */}
      <View style={styles.form}>
        <TextInput
          placeholder="Título"
          value={formData.title}
          onChangeText={(text) => setFormData({ ...formData, title: text })}
          style={styles.input}
        />
        <TextInput
          placeholder="Descripción"
          value={formData.text}
          onChangeText={(text) => setFormData({ ...formData, text })}
          style={styles.input}
          multiline
          numberOfLines={3}
        />
        <TouchableOpacity onPress={handleAddReminder} style={styles.addButton}>
          <Text style={styles.addButtonText}>Agregar Recordatorio</Text>
        </TouchableOpacity>
      </View>

      {/* Lista de reminders */}
      {reminders.length === 0 ? (
        <View style={styles.centerContainer}>
          <Text>No hay recordatorios</Text>
        </View>
      ) : (
        reminders.map((reminder) => (
          <View key={reminder.id} style={styles.reminderItem}>
            <Text style={styles.reminderTitle}>{reminder.title}</Text>
            <Text style={styles.reminderText}>{reminder.text}</Text>
            <Text style={styles.reminderDate}>
              {reminder.date.toLocaleDateString()}
            </Text>
            {reminder.repeatDays > 0 && (
              <Text style={styles.repeatInfo}>
                Repetir cada {reminder.repeatDays} día(s)
              </Text>
            )}
            <TouchableOpacity 
              onPress={() => handleDeleteReminder(reminder.id!)}
              style={styles.deleteButton}
            >
              <Text style={styles.deleteButtonText}>Eliminar</Text>
            </TouchableOpacity>
          </View>
        ))
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  form: {
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 12,
  },
  addButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  reminderItem: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
  },
  reminderTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  reminderText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  reminderDate: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  repeatInfo: {
    fontSize: 12,
    color: '#007AFF',
    marginBottom: 12,
  },
  deleteButton: {
    backgroundColor: '#ff4444',
    borderRadius: 6,
    padding: 8,
    alignItems: 'center',
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: '#ff4444',
    textAlign: 'center',
  },
});

export default RemindersList;






