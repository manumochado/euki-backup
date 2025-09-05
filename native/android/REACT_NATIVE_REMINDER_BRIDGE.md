# 🌉 **Puente de Reminders React Native ↔ Android Nativo**

## 🎯 **Descripción**

Puente completo para gestionar reminders desde React Native, permitiendo crear, leer, actualizar y eliminar reminders con notificaciones nativas.

## 🛠️ **Instalación y Configuración**

### **1. Verificar que el puente esté registrado**

El puente ya está incluido en `EukiNavigationPackage.java`:

```java
@Override
public List<NativeModule> createNativeModules(ReactApplicationContext reactContext) {
    List<NativeModule> modules = new ArrayList<>();
    modules.add(new EukiNavigationBridge(reactContext));
    modules.add(new EukiReminderBridge(reactContext)); // ✅ Ya incluido
    return modules;
}
```

### **2. Importar en React Native**

```javascript
import { NativeModules } from 'react-native';
const { EukiReminderBridge } = NativeModules;
```

## 📱 **API Completa**

### **1. Obtener Todos los Reminders**

```javascript
EukiReminderBridge.getReminders()
  .then((reminders) => {
    console.log('Reminders obtenidos:', reminders);
    // reminders es un array de objetos ReminderItem
  })
  .catch((error) => {
    console.error('Error al obtener reminders:', error);
  });
```

**Respuesta:**
```javascript
[
  {
    id: 1,
    alertId: "alert_123",
    title: "Recordatorio médico",
    text: "Cita con el doctor",
    date: 1703123456789, // timestamp en milisegundos
    repeatDays: 0,       // 0 = sin repetición, >0 = cada X días
    lastAlert: 1703123456789 // timestamp de última alerta
  },
  // ... más reminders
]
```

### **2. Agregar Nuevo Reminder**

```javascript
const newReminder = {
  title: "Tomar medicamento",
  text: "Recordatorio para tomar la pastilla",
  date: Date.now() + (24 * 60 * 60 * 1000), // Mañana
  repeatDays: 1 // Repetir cada día
};

EukiReminderBridge.addReminder(newReminder)
  .then((success) => {
    console.log('Reminder agregado exitosamente');
  })
  .catch((error) => {
    console.error('Error al agregar reminder:', error);
  });
```

### **3. Actualizar Reminder Existente**

```javascript
const updatedReminder = {
  id: 1, // ID del reminder a actualizar
  title: "Tomar medicamento - Actualizado",
  text: "Recordatorio actualizado",
  date: Date.now() + (2 * 24 * 60 * 60 * 1000), // En 2 días
  repeatDays: 2 // Repetir cada 2 días
};

EukiReminderBridge.updateReminder(updatedReminder)
  .then((success) => {
    console.log('Reminder actualizado exitosamente');
  })
  .catch((error) => {
    console.error('Error al actualizar reminder:', error);
  });
```

### **4. Eliminar Reminder**

```javascript
const reminderToDelete = {
  id: 1,
  title: "Tomar medicamento",
  text: "Recordatorio para tomar la pastilla",
  date: 1703123456789,
  repeatDays: 1
};

EukiReminderBridge.removeReminder(reminderToDelete)
  .then((success) => {
    console.log('Reminder eliminado exitosamente');
  })
  .catch((error) => {
    console.error('Error al eliminar reminder:', error);
  });
```

### **5. Eliminar Todos los Reminders**

```javascript
EukiReminderBridge.removeAllReminders()
  .then((success) => {
    console.log('Todos los reminders eliminados');
  })
  .catch((error) => {
    console.error('Error al eliminar todos los reminders:', error);
  });
```

### **6. Obtener Próximo Reminder Pendiente**

```javascript
EukiReminderBridge.getPendingReminder()
  .then((reminder) => {
    if (reminder) {
      console.log('Próximo reminder pendiente:', reminder);
    } else {
      console.log('No hay reminders pendientes');
    }
  })
  .catch((error) => {
    console.error('Error al obtener reminder pendiente:', error);
  });
```

## 🏗️ **Implementación Completa en React Native**

### **1. Hook Personalizado para Reminders**

```javascript
// hooks/useReminders.js
import { useState, useEffect } from 'react';
import { NativeModules } from 'react-native';

const { EukiReminderBridge } = NativeModules;

export const useReminders = () => {
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadReminders = async () => {
    setLoading(true);
    setError(null);
    try {
      const remindersList = await EukiReminderBridge.getReminders();
      setReminders(remindersList);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addReminder = async (reminderData) => {
    try {
      await EukiReminderBridge.addReminder(reminderData);
      await loadReminders(); // Recargar lista
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const updateReminder = async (reminderData) => {
    try {
      await EukiReminderBridge.updateReminder(reminderData);
      await loadReminders(); // Recargar lista
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const removeReminder = async (reminderData) => {
    try {
      await EukiReminderBridge.removeReminder(reminderData);
      await loadReminders(); // Recargar lista
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const removeAllReminders = async () => {
    try {
      await EukiReminderBridge.removeAllReminders();
      setReminders([]);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  useEffect(() => {
    loadReminders();
  }, []);

  return {
    reminders,
    loading,
    error,
    loadReminders,
    addReminder,
    updateReminder,
    removeReminder,
    removeAllReminders
  };
};
```

### **2. Componente de Lista de Reminders**

```javascript
// components/ReminderList.js
import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';
import { useReminders } from '../hooks/useReminders';

const ReminderList = () => {
  const {
    reminders,
    loading,
    error,
    removeReminder,
    removeAllReminders
  } = useReminders();

  const handleDeleteReminder = (reminder) => {
    Alert.alert(
      'Eliminar Recordatorio',
      `¿Estás seguro de que quieres eliminar "${reminder.title}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => removeReminder(reminder)
        }
      ]
    );
  };

  const handleDeleteAll = () => {
    Alert.alert(
      'Eliminar Todos',
      '¿Estás seguro de que quieres eliminar todos los recordatorios?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar Todo',
          style: 'destructive',
          onPress: removeAllReminders
        }
      ]
    );
  };

  const renderReminder = ({ item }) => (
    <View style={styles.reminderItem}>
      <View style={styles.reminderInfo}>
        <Text style={styles.reminderTitle}>{item.title}</Text>
        <Text style={styles.reminderText}>{item.text}</Text>
        <Text style={styles.reminderDate}>
          {new Date(item.date).toLocaleString()}
        </Text>
        {item.repeatDays > 0 && (
          <Text style={styles.repeatInfo}>
            Repetir cada {item.repeatDays} día(s)
          </Text>
        )}
      </View>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => handleDeleteReminder(item)}
      >
        <Text style={styles.deleteButtonText}>Eliminar</Text>
      </TouchableOpacity>
    </View>
  );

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
      <View style={styles.header}>
        <Text style={styles.title}>Recordatorios</Text>
        {reminders.length > 0 && (
          <TouchableOpacity onPress={handleDeleteAll}>
            <Text style={styles.deleteAllText}>Eliminar Todo</Text>
          </TouchableOpacity>
        )}
      </View>
      
      {reminders.length === 0 ? (
        <View style={styles.centerContainer}>
          <Text>No hay recordatorios</Text>
        </View>
      ) : (
        <FlatList
          data={reminders}
          renderItem={renderReminder}
          keyExtractor={(item) => item.id.toString()}
          style={styles.list}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0'
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold'
  },
  deleteAllText: {
    color: '#ff4444',
    fontSize: 16
  },
  list: {
    flex: 1
  },
  reminderItem: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    alignItems: 'center'
  },
  reminderInfo: {
    flex: 1
  },
  reminderTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4
  },
  reminderText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4
  },
  reminderDate: {
    fontSize: 12,
    color: '#999'
  },
  repeatInfo: {
    fontSize: 12,
    color: '#007AFF',
    marginTop: 4
  },
  deleteButton: {
    backgroundColor: '#ff4444',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 12
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  errorText: {
    color: '#ff4444',
    textAlign: 'center'
  }
});

export default ReminderList;
```

### **3. Formulario para Crear/Editar Reminders**

```javascript
// components/ReminderForm.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useReminders } from '../hooks/useReminders';

const ReminderForm = ({ reminder = null, onSave, onCancel }) => {
  const [title, setTitle] = useState(reminder?.title || '');
  const [text, setText] = useState(reminder?.text || '');
  const [date, setDate] = useState(new Date(reminder?.date || Date.now()));
  const [repeatDays, setRepeatDays] = useState(reminder?.repeatDays || 0);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const { addReminder, updateReminder } = useReminders();

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'El título es requerido');
      return;
    }

    const reminderData = {
      title: title.trim(),
      text: text.trim(),
      date: date.getTime(),
      repeatDays: repeatDays
    };

    if (reminder) {
      reminderData.id = reminder.id;
    }

    try {
      if (reminder) {
        await updateReminder(reminderData);
      } else {
        await addReminder(reminderData);
      }
      
      Alert.alert(
        'Éxito',
        reminder ? 'Recordatorio actualizado' : 'Recordatorio creado',
        [{ text: 'OK', onPress: onSave }]
      );
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const handleDateChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.label}>Título *</Text>
        <TextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle}
          placeholder="Ej: Tomar medicamento"
          maxLength={100}
        />

        <Text style={styles.label}>Descripción</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={text}
          onChangeText={setText}
          placeholder="Descripción del recordatorio"
          multiline
          numberOfLines={3}
          maxLength={500}
        />

        <Text style={styles.label}>Fecha y Hora</Text>
        <TouchableOpacity
          style={styles.dateButton}
          onPress={() => setShowDatePicker(true)}
        >
          <Text style={styles.dateButtonText}>
            {date.toLocaleString()}
          </Text>
        </TouchableOpacity>

        <Text style={styles.label}>Repetición</Text>
        <View style={styles.repeatContainer}>
          {[0, 1, 2, 7, 30].map((days) => (
            <TouchableOpacity
              key={days}
              style={[
                styles.repeatButton,
                repeatDays === days && styles.repeatButtonActive
              ]}
              onPress={() => setRepeatDays(days)}
            >
              <Text
                style={[
                  styles.repeatButtonText,
                  repeatDays === days && styles.repeatButtonTextActive
                ]}
              >
                {days === 0 ? 'Sin repetición' :
                 days === 1 ? 'Diario' :
                 days === 2 ? 'Cada 2 días' :
                 days === 7 ? 'Semanal' :
                 'Mensual'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>
              {reminder ? 'Actualizar' : 'Crear'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="datetime"
          display="default"
          onChange={handleDateChange}
        />
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  form: {
    padding: 16
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333'
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top'
  },
  dateButton: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16
  },
  dateButtonText: {
    fontSize: 16,
    color: '#333'
  },
  repeatContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 24
  },
  repeatButton: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8
  },
  repeatButtonActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF'
  },
  repeatButtonText: {
    fontSize: 14,
    color: '#666'
  },
  repeatButtonTextActive: {
    color: '#fff'
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  cancelButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 16,
    marginRight: 8
  },
  cancelButtonText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#666'
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 16,
    marginLeft: 8
  },
  saveButtonText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold'
  }
});

export default ReminderForm;
```

### **4. Pantalla Principal de Reminders**

```javascript
// screens/RemindersScreen.js
import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  Modal
} from 'react-native';
import ReminderList from '../components/ReminderList';
import ReminderForm from '../components/ReminderForm';

const RemindersScreen = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingReminder, setEditingReminder] = useState(null);

  const handleEditReminder = (reminder) => {
    setEditingReminder(reminder);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingReminder(null);
  };

  return (
    <View style={styles.container}>
      <ReminderList onEditReminder={handleEditReminder} />
      
      <TouchableOpacity
        style={styles.fab}
        onPress={() => setShowForm(true)}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      <Modal
        visible={showForm}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>
              {editingReminder ? 'Editar Recordatorio' : 'Nuevo Recordatorio'}
            </Text>
            <TouchableOpacity onPress={handleCloseForm}>
              <Text style={styles.closeButton}>✕</Text>
            </TouchableOpacity>
          </View>
          
          <ReminderForm
            reminder={editingReminder}
            onSave={handleCloseForm}
            onCancel={handleCloseForm}
          />
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4
  },
  fabText: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold'
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#fff'
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0'
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold'
  },
  closeButton: {
    fontSize: 20,
    color: '#666'
  }
});

export default RemindersScreen;
```

## 🔧 **Configuración de Dependencias**

### **Instalar DateTimePicker (opcional pero recomendado):**

```bash
npm install @react-native-community/datetimepicker
```

### **Para iOS, agregar al Podfile:**

```ruby
pod 'RNDateTimePicker', :path => '../node_modules/@react-native-community/datetimepicker'
```

## 🚀 **Características del Puente**

### **✅ Funcionalidades Implementadas:**
- ✅ **CRUD completo** de reminders
- ✅ **Notificaciones nativas** automáticas
- ✅ **Repetición configurable** (diaria, semanal, mensual, etc.)
- ✅ **Validaciones** de campos requeridos
- ✅ **Manejo de errores** robusto
- ✅ **Logging detallado** para debugging
- ✅ **Inyección de dependencias** con Dagger
- ✅ **Promesas nativas** para operaciones asíncronas

### **🔧 Integración con Sistema Nativo:**
- **Base de datos SQLite** con Room
- **Notificaciones locales** con AlarmManager
- **Gestión de alarmas** automática
- **Persistencia** permanente de datos
- **Sincronización** con sistema de notificaciones

## 📝 **Estructura de Datos**

### **ReminderItem (JavaScript):**
```javascript
{
  id: number,           // ID único (auto-generado)
  alertId: string,      // ID de alerta (opcional)
  title: string,        // Título del reminder
  text: string,         // Descripción (opcional)
  date: number,         // Timestamp en milisegundos
  repeatDays: number,   // 0 = sin repetición, >0 = cada X días
  lastAlert: number     // Timestamp de última alerta
}
```

### **Validaciones:**
- **Título**: Requerido, no puede estar vacío
- **Fecha**: Requerida, debe ser válida
- **Repetición**: Opcional, por defecto 0 (sin repetición)

## 🎯 **Casos de Uso Comunes**

### **1. Recordatorio Simple (Sin Repetición):**
```javascript
{
  title: "Cita médica",
  text: "Consulta con el cardiólogo",
  date: Date.now() + (7 * 24 * 60 * 60 * 1000), // En 7 días
  repeatDays: 0
}
```

### **2. Recordatorio Diario:**
```javascript
{
  title: "Tomar medicamento",
  text: "Pastilla para la presión",
  date: Date.now() + (24 * 60 * 60 * 1000), // Mañana
  repeatDays: 1
}
```

### **3. Recordatorio Semanal:**
```javascript
{
  title: "Revisión de peso",
  text: "Pesarse y registrar",
  date: Date.now() + (7 * 24 * 60 * 60 * 1000), // En 7 días
  repeatDays: 7
}
```

## 🔍 **Debugging y Logs**

El puente incluye logging detallado. Para ver los logs:

```bash
# Android
adb logcat | grep EukiReminderBridge

# iOS
xcrun simctl spawn booted log stream --predicate 'process == "Euki"'
```

### **Logs Disponibles:**
- `getReminders`: Obtención de lista
- `addReminder`: Creación de nuevos reminders
- `updateReminder`: Actualización de reminders
- `removeReminder`: Eliminación de reminders
- `getPendingReminder`: Obtención de próximo reminder

## 🎉 **Resultado Final**

Un sistema completo de reminders que:
- **Se integra perfectamente** con React Native
- **Utiliza notificaciones nativas** de Android
- **Persiste datos** en SQLite
- **Maneja repeticiones** automáticamente
- **Proporciona API simple** y fácil de usar
- **Incluye validaciones** robustas
- **Ofrece logging** para debugging

¡El puente está listo para usar! 🚀
