# 📱 RemindersBridge - Implementación en React Native

## 🎯 Objetivo
Implementar el puente nativo `RemindersBridge` en React Native para sincronizar recordatorios con la app nativa iOS.

## 📋 Archivos Creados

### ✅ **Archivos React Native (Creados)**
- `src/lib/types/reminders.ts` - Tipos TypeScript
- `src/lib/hooks/useRemindersSync.ts` - Hook personalizado
- `src/components/RemindersList.tsx` - Componente de ejemplo

### ✅ **Archivos Nativos (Ya existentes)**
- `ios/Euki/React+Native/RemindersBridge.swift`
- `ios/Euki/React+Native/RemindersBridge.m`
- `ios/Euki/Support Files/Euki-Bridging-Header.h`

## 🔧 Uso del Hook

### Importar y usar el hook:

```typescript
import { useRemindersSync } from '../lib/hooks/useRemindersSync';

const MyComponent = () => {
  const { 
    reminders, 
    loading, 
    error, 
    addReminder, 
    updateReminder, 
    deleteReminder 
  } = useRemindersSync();

  // Usar las funciones...
};
```

### Funciones disponibles:

| Función | Descripción | Parámetros | Retorna |
|---------|-------------|------------|---------|
| `addReminder(reminder)` | Agregar nuevo reminder | `ReminderItem` | `Promise<boolean>` |
| `updateReminder(reminder)` | Actualizar reminder existente | `ReminderItem` | `Promise<boolean>` |
| `deleteReminder(id)` | Eliminar reminder por ID | `string` | `Promise<boolean>` |
| `loadReminders()` | Recargar lista de reminders | Ninguno | `Promise<void>` |

### Estados del hook:

| Propiedad | Tipo | Descripción |
|-----------|------|-------------|
| `reminders` | `ReminderItem[]` | Lista de reminders actuales |
| `loading` | `boolean` | Estado de carga |
| `error` | `string \| null` | Mensaje de error si existe |

## 📝 Tipos TypeScript

### ReminderItem
```typescript
interface ReminderItem {
  id?: string;           // ID opcional
  title: string;         // Título del reminder
  text: string;          // Descripción
  date: Date;            // Fecha y hora
  repeatDays: number;    // Días de repetición (0 = sin repetición)
  lastAlert?: Date;      // Última alerta mostrada
}
```

### NativeReminderData
```typescript
interface NativeReminderData {
  id: string;            // ID del reminder
  title: string;         // Título
  text: string;          // Descripción
  date: number;          // Timestamp en segundos
  repeatDays: number;    // Días de repetición
  lastAlert: number;     // Timestamp de última alerta
}
```

## 🎯 Ejemplos de Uso

### 1. Agregar un reminder:
```typescript
const success = await addReminder({
  title: "Tomar medicamento",
  text: "Recordatorio para tomar la pastilla",
  date: new Date(),
  repeatDays: 1 // Repetir diariamente
});

if (success) {
  console.log('Reminder agregado exitosamente');
}
```

### 2. Actualizar un reminder:
```typescript
const success = await updateReminder({
  id: "123",
  title: "Tomar medicamento - Actualizado",
  text: "Recordatorio actualizado",
  date: new Date(),
  repeatDays: 2 // Repetir cada 2 días
});
```

### 3. Eliminar un reminder:
```typescript
const success = await deleteReminder("123");
if (success) {
  console.log('Reminder eliminado exitosamente');
}
```

## 🔍 Logs de Debugging

### Logs esperados en React Native:
```
🌉 [Reminders] RemindersBridge disponible: true
🔄 [Reminders] Iniciando carga de reminders...
🍎 [Reminders] Usando puente nativo iOS
📋 [Reminders] Respuesta del puente iOS: [...]
✅ [Reminders] Reminders cargados: X
➕ [Reminders] Agregando reminder: Tomar medicamento
✅ [Reminders] Reminder agregado exitosamente
```

### Logs esperados en Xcode:
```
📱 [RemindersBridge] Obteniendo reminders nativos
📱 [RemindersBridge] Reminders obtenidos: X
📱 [RemindersBridge] Agregando reminder nativo
📱 [RemindersBridge] Reminder creado: Tomar medicamento
```

## ⚠️ Solución de Problemas

### Si el puente no está disponible:
```typescript
console.log('🌉 [Reminders] RemindersBridge disponible:', !!RemindersBridge);
// Debería mostrar: true
```

### Si hay errores de compilación:
1. Verifica que los archivos estén en el proyecto Xcode
2. Limpia el proyecto (Product → Clean Build Folder)
3. Rebuild el proyecto

### Si no se cargan los reminders:
1. Revisa los logs de Xcode
2. Verifica que `RemindersManager` esté funcionando
3. Confirma que `UserDefaults` tenga datos

## 🔄 Eventos Automáticos

El hook escucha automáticamente cambios desde el nativo:

```typescript
// Se ejecuta automáticamente cuando hay cambios en el nativo
useEffect(() => {
  const eventEmitter = new NativeEventEmitter(RemindersBridge);
  const subscription = eventEmitter.addListener('remindersChanged', () => {
    console.log('🔄 [Reminders] Cambio detectado desde nativo, recargando...');
    loadReminders();
  });
}, []);
```

## ✅ Checklist de Verificación

- [ ] Archivos nativos agregados al proyecto Xcode
- [ ] Tipos TypeScript importados correctamente
- [ ] Hook `useRemindersSync` funcionando
- [ ] Logs mostrando puente disponible
- [ ] Operaciones CRUD funcionando
- [ ] Eventos automáticos funcionando
- [ ] Manejo de errores implementado

## 🚀 Características

✅ **Sincronización automática** entre React Native y app nativa
✅ **Notificaciones locales** gestionadas automáticamente
✅ **Un solo lugar de verdad** (UserDefaults)
✅ **Eventos en tiempo real** para cambios
✅ **Manejo robusto de errores**
✅ **Logs detallados** para debugging
✅ **API simple y consistente**
✅ **Tipado completo** con TypeScript

---

**Versión**: 1.0.0  
**Última actualización**: Diciembre 2024






