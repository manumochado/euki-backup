package com.kollectivemobile.euki.ui.rn;

import android.util.Log;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReadableArray;
import com.facebook.react.bridge.ReadableMap;
import com.facebook.react.bridge.WritableArray;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.bridge.Arguments;
import com.kollectivemobile.euki.App;
import com.kollectivemobile.euki.manager.ReminderManager;
import com.kollectivemobile.euki.model.database.entity.ReminderItem;
import com.kollectivemobile.euki.networking.EukiCallback;
import com.kollectivemobile.euki.networking.ServerError;

import java.util.Date;
import java.util.List;

public class EukiReminderBridge extends ReactContextBaseJavaModule {
    private final ReactApplicationContext reactContext;
    private static final String TAG = "EukiReminderBridge";
    
    private ReminderManager mReminderManager;

    public EukiReminderBridge(ReactApplicationContext reactContext) {
        super(reactContext);
        this.reactContext = reactContext;
        // Obtener ReminderManager directamente desde App
        this.mReminderManager = ((App) reactContext.getApplicationContext()).getAppComponent().getReminderManager();
    }

    @Override
    public String getName() {
        return "EukiReminderBridge";
    }

    /**
     * Obtener todos los reminders
     */
    @ReactMethod
    public void getReminders(Promise promise) {
        Log.d(TAG, "getReminders: Obteniendo todos los reminders");
        
        mReminderManager.getReminders(new EukiCallback<List<ReminderItem>>() {
            @Override
            public void onSuccess(List<ReminderItem> reminderItems) {
                Log.d(TAG, "getReminders: Éxito - " + reminderItems.size() + " reminders encontrados");
                
                WritableArray remindersArray = Arguments.createArray();
                for (ReminderItem reminder : reminderItems) {
                    WritableMap reminderMap = Arguments.createMap();
                    reminderMap.putInt("id", reminder.getId());
                    reminderMap.putString("alertId", reminder.getAlertId());
                    reminderMap.putString("title", reminder.getTitle());
                    reminderMap.putString("text", reminder.getText());
                    reminderMap.putDouble("date", reminder.getDate() != null ? reminder.getDate().getTime() : 0);
                    reminderMap.putInt("repeatDays", reminder.getRepeatDays() != null ? reminder.getRepeatDays() : 0);
                    reminderMap.putDouble("lastAlert", reminder.getLastAlert() != null ? reminder.getLastAlert().getTime() : 0);
                    remindersArray.pushMap(reminderMap);
                }
                
                promise.resolve(remindersArray);
            }

            @Override
            public void onError(ServerError serverError) {
                Log.e(TAG, "getReminders: Error - " + serverError.getMessage());
                promise.reject("REMINDER_ERROR", "Error al obtener reminders: " + serverError.getMessage());
            }
        });
    }

    /**
     * Agregar un nuevo reminder
     */
    @ReactMethod
    public void addReminder(ReadableMap reminderData, Promise promise) {
        try {
            Log.d(TAG, "addReminder: Agregando nuevo reminder");
            
            ReminderItem reminder = new ReminderItem();
            reminder.setTitle(reminderData.getString("title"));
            reminder.setText(reminderData.getString("text"));
            
            // Convertir timestamp a Date
            long timestamp = (long) reminderData.getDouble("date");
            reminder.setDate(new Date(timestamp));
            
            // Obtener repeatDays (opcional, por defecto 0)
            if (reminderData.hasKey("repeatDays")) {
                reminder.setRepeatDays(reminderData.getInt("repeatDays"));
            } else {
                reminder.setRepeatDays(0);
            }
            
            // Validar campos requeridos
            if (reminder.getTitle() == null || reminder.getTitle().isEmpty() || reminder.getDate() == null) {
                promise.reject("VALIDATION_ERROR", "Título y fecha son requeridos");
                return;
            }
            
            mReminderManager.addReminder(reminder);
            Log.d(TAG, "addReminder: Éxito - Reminder agregado");
            promise.resolve(true);
            
        } catch (Exception e) {
            Log.e(TAG, "addReminder: Error - " + e.getMessage());
            promise.reject("REMINDER_ERROR", "Error al agregar reminder: " + e.getMessage());
        }
    }

    /**
     * Actualizar un reminder existente
     */
    @ReactMethod
    public void updateReminder(ReadableMap reminderData, Promise promise) {
        try {
            Log.d(TAG, "updateReminder: Actualizando reminder ID: " + reminderData.getInt("id"));
            
            ReminderItem reminder = new ReminderItem();
            reminder.setId(reminderData.getInt("id"));
            reminder.setTitle(reminderData.getString("title"));
            reminder.setText(reminderData.getString("text"));
            
            // Convertir timestamp a Date
            long timestamp = (long) reminderData.getDouble("date");
            reminder.setDate(new Date(timestamp));
            
            // Obtener repeatDays
            if (reminderData.hasKey("repeatDays")) {
                reminder.setRepeatDays(reminderData.getInt("repeatDays"));
            } else {
                reminder.setRepeatDays(0);
            }
            
            // Validar campos requeridos
            if (reminder.getTitle() == null || reminder.getTitle().isEmpty() || reminder.getDate() == null) {
                promise.reject("VALIDATION_ERROR", "Título y fecha son requeridos");
                return;
            }
            
            mReminderManager.updateReminder(reminder);
            Log.d(TAG, "updateReminder: Éxito - Reminder actualizado");
            promise.resolve(true);
            
        } catch (Exception e) {
            Log.e(TAG, "updateReminder: Error - " + e.getMessage());
            promise.reject("REMINDER_ERROR", "Error al actualizar reminder: " + e.getMessage());
        }
    }

    /**
     * Eliminar un reminder
     */
    @ReactMethod
    public void removeReminder(ReadableMap reminderData, Promise promise) {
        try {
            Log.d(TAG, "removeReminder: Eliminando reminder ID: " + reminderData.getInt("id"));
            
            ReminderItem reminder = new ReminderItem();
            reminder.setId(reminderData.getInt("id"));
            reminder.setTitle(reminderData.getString("title"));
            reminder.setText(reminderData.getString("text"));
            
            // Convertir timestamp a Date
            long timestamp = (long) reminderData.getDouble("date");
            reminder.setDate(new Date(timestamp));
            
            if (reminderData.hasKey("repeatDays")) {
                reminder.setRepeatDays(reminderData.getInt("repeatDays"));
            }
            
            mReminderManager.removeReminder(reminder);
            Log.d(TAG, "removeReminder: Éxito - Reminder eliminado");
            promise.resolve(true);
            
        } catch (Exception e) {
            Log.e(TAG, "removeReminder: Error - " + e.getMessage());
            promise.reject("REMINDER_ERROR", "Error al eliminar reminder: " + e.getMessage());
        }
    }

    /**
     * Eliminar todos los reminders
     */
    @ReactMethod
    public void removeAllReminders(Promise promise) {
        try {
            Log.d(TAG, "removeAllReminders: Eliminando todos los reminders");
            
            mReminderManager.removeAll();
            Log.d(TAG, "removeAllReminders: Éxito - Todos los reminders eliminados");
            promise.resolve(true);
            
        } catch (Exception e) {
            Log.e(TAG, "removeAllReminders: Error - " + e.getMessage());
            promise.reject("REMINDER_ERROR", "Error al eliminar todos los reminders: " + e.getMessage());
        }
    }

    /**
     * Obtener el próximo reminder pendiente
     */
    @ReactMethod
    public void getPendingReminder(Promise promise) {
        Log.d(TAG, "getPendingReminder: Obteniendo próximo reminder pendiente");
        
        mReminderManager.pendingNotify(new EukiCallback<ReminderItem>() {
            @Override
            public void onSuccess(ReminderItem reminder) {
                if (reminder != null) {
                    Log.d(TAG, "getPendingReminder: Éxito - Reminder pendiente encontrado ID: " + reminder.getId());
                    
                    WritableMap reminderMap = Arguments.createMap();
                    reminderMap.putInt("id", reminder.getId());
                    reminderMap.putString("alertId", reminder.getAlertId());
                    reminderMap.putString("title", reminder.getTitle());
                    reminderMap.putString("text", reminder.getText());
                    reminderMap.putDouble("date", reminder.getDate() != null ? reminder.getDate().getTime() : 0);
                    reminderMap.putInt("repeatDays", reminder.getRepeatDays() != null ? reminder.getRepeatDays() : 0);
                    reminderMap.putDouble("lastAlert", reminder.getLastAlert() != null ? reminder.getLastAlert().getTime() : 0);
                    
                    promise.resolve(reminderMap);
                } else {
                    Log.d(TAG, "getPendingReminder: No hay reminders pendientes");
                    promise.resolve(null);
                }
            }

            @Override
            public void onError(ServerError serverError) {
                Log.e(TAG, "getPendingReminder: Error - " + serverError.getMessage());
                promise.reject("REMINDER_ERROR", "Error al obtener reminder pendiente: " + serverError.getMessage());
            }
        });
    }
}
