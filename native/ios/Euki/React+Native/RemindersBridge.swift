//
//  RemindersBridge.swift
//  Euki
//
//  Created by Assistant on 12/19/24.
//  Copyright © 2024 Ibis. All rights reserved.
//

import Foundation
import React

@objc(RemindersBridge)
class RemindersBridge: RCTEventEmitter {
    
    override init() {
        super.init()
    }
    
    override func supportedEvents() -> [String]! {
        return ["remindersChanged"]
    }
    
    override static func requiresMainQueueSetup() -> Bool {
        return false
    }
    
    @objc func getReminders(_ resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
        print("📱 [RemindersBridge] Obteniendo reminders nativos")
        
        RemindersManager.sharedInstance.requestReminders { reminders in
            let remindersData = reminders.map { reminder in
                return [
                    "id": reminder.id ?? "",
                    "title": reminder.title ?? "",
                    "text": reminder.text ?? "",
                    "date": reminder.date?.timeIntervalSince1970 ?? 0,
                    "repeatDays": reminder.repeatDays ?? 0,
                    "lastAlert": reminder.lastAlert?.timeIntervalSince1970 ?? 0
                ]
            }
            
            print("📱 [RemindersBridge] Reminders obtenidos: \(remindersData.count)")
            resolve(remindersData)
        }
    }
    
    @objc func addReminder(_ reminderData: [String: Any], resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
        print("📱 [RemindersBridge] Agregando reminder nativo")
        
        guard let title = reminderData["title"] as? String,
              let text = reminderData["text"] as? String,
              let dateTimestamp = reminderData["date"] as? Double,
              let repeatDays = reminderData["repeatDays"] as? Int else {
            reject("INVALID_DATA", "Datos de reminder inválidos", nil)
            return
        }
        
        let reminder = ReminderItem()
        reminder.title = title
        reminder.text = text
        reminder.date = Date(timeIntervalSince1970: dateTimestamp)
        reminder.repeatDays = repeatDays
        reminder.id = UUID().uuidString
        
        print("📱 [RemindersBridge] Reminder creado: \(reminder.title ?? "")")
        
        // Obtener reminders existentes
        RemindersManager.sharedInstance.requestReminders { existingReminders in
            var updatedReminders = existingReminders
            updatedReminders.append(reminder)
            
            // Guardar en UserDefaults
            RemindersManager.sharedInstance.saveReminders(reminders: updatedReminders)
            
            // Crear notificación local
            LocalNotificationManager.sharedInstance.createLocalNotification(
                date: reminder.date ?? Date(),
                repeatDays: reminder.repeatDays ?? 0
            ) { notificationId in
                if let notificationId = notificationId {
                    reminder.id = notificationId
                    RemindersManager.sharedInstance.saveReminders(reminders: updatedReminders)
                }
                
                print("📱 [RemindersBridge] Reminder guardado exitosamente")
                resolve(true)
                
                // Notificar a React Native que los reminders cambiaron
                self.sendEvent(withName: "remindersChanged", body: nil)
            }
        }
    }
    
    @objc func updateReminder(_ reminderData: [String: Any], resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
        print("📱 [RemindersBridge] Actualizando reminder nativo")
        
        guard let id = reminderData["id"] as? String,
              let title = reminderData["title"] as? String,
              let text = reminderData["text"] as? String,
              let dateTimestamp = reminderData["date"] as? Double,
              let repeatDays = reminderData["repeatDays"] as? Int else {
            reject("INVALID_DATA", "Datos de reminder inválidos", nil)
            return
        }
        
        // Obtener reminders existentes
        RemindersManager.sharedInstance.requestReminders { existingReminders in
            var updatedReminders = existingReminders
            
            // Encontrar y actualizar el reminder
            if let index = updatedReminders.firstIndex(where: { $0.id == id }) {
                let reminder = updatedReminders[index]
                reminder.title = title
                reminder.text = text
                reminder.date = Date(timeIntervalSince1970: dateTimestamp)
                reminder.repeatDays = repeatDays
                reminder.lastAlert = nil
                
                // Eliminar notificación anterior y crear nueva
                LocalNotificationManager.sharedInstance.deleteNotification(id: id)
                LocalNotificationManager.sharedInstance.createLocalNotification(
                    date: reminder.date ?? Date(),
                    repeatDays: reminder.repeatDays ?? 0
                ) { notificationId in
                    if let notificationId = notificationId {
                        reminder.id = notificationId
                    }
                    
                    RemindersManager.sharedInstance.saveReminders(reminders: updatedReminders)
                    print("📱 [RemindersBridge] Reminder actualizado exitosamente")
                    resolve(true)
                    
                    // Notificar a React Native
                    self.sendEvent(withName: "remindersChanged", body: nil)
                }
            } else {
                reject("NOT_FOUND", "Reminder no encontrado", nil)
            }
        }
    }
    
    @objc func deleteReminder(_ id: String, resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
        print("📱 [RemindersBridge] Eliminando reminder nativo: \(id)")
        
        // Obtener reminders existentes
        RemindersManager.sharedInstance.requestReminders { existingReminders in
            let updatedReminders = existingReminders.filter { $0.id != id }
            
            // Eliminar notificación
            LocalNotificationManager.sharedInstance.deleteNotification(id: id)
            
            // Guardar cambios
            RemindersManager.sharedInstance.saveReminders(reminders: updatedReminders)
            
            print("📱 [RemindersBridge] Reminder eliminado exitosamente")
            resolve(true)
            
            // Notificar a React Native
            self.sendEvent(withName: "remindersChanged", body: nil)
        }
    }
}
