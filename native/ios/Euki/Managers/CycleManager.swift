//
//  CycleManager.swift
//  Euki
//
//  Created by Víctor Chávez on 6/10/23.
//  Copyright © 2023 Ibis. All rights reserved.
//

import UIKit
import React

// MARK: - CyclePeriod Model
class CyclePeriod {
	var initialDate: Date
	var endDate: Date
	var duration: Int
	
	init(initialDate: Date = Date(), endDate: Date = Date(), duration: Int = 0) {
		self.initialDate = initialDate
		self.endDate = endDate
		self.duration = duration
	}
}

class CycleManager: NSObject {
	static let sharedInstance = CycleManager()
    
    var currentDay : CycleDayItem?
    var cyclePeriodData: CyclePeriodData?
		
	func requestCycleItems(responseHandler: @escaping ([CycleDayItem]) -> Void) {
		DispatchQueue.global(qos: .userInitiated).async {
			CalendarManager.sharedInstance.requestDayItems { calendarItems in
				var dict = [Date: CalendarItem]()

				calendarItems.forEach { item in
					dict[item.date.startDate()] = item
				}

				self.generateCycleItems(dict: dict) { items in
					DispatchQueue.main.async {
						responseHandler(items)
					}
				}
			}
		}
	}
	
	private func generateCycleItems(dict: [Date: CalendarItem], responseHandler: @escaping ([CycleDayItem]) -> Void) {
		let trackPeriodEnabled = LocalDataManager.sharedInstance.trackPeriodEnabled()
		
        CalendarManager.sharedInstance.predictionRange { [weak self] predictionRanges in
			let nextPredictionDate = predictionRanges.first?.lowerBound
			let today = Date().startDate()
			
			var items = [CycleDayItem]()
			
			let endDate = Date().startDate()
			let startDate = Calendar.current.date(byAdding: .year, value: -3, to: endDate) ?? Date()
			
			var currentDate = startDate
			
			var currentDayCycle = 0
			var emptyDays = 0
			
			while currentDate <= endDate {
				let calendarItem = dict[currentDate]
				let hasPeriod = calendarItem?.hasPeriod() ?? false
				let isNextPeriod = emptyDays >= Constants.MinDaysBetweenPeriods
				
				if hasPeriod {
					emptyDays = 0
				} else {
					emptyDays += 1
				}
				
				if hasPeriod && isNextPeriod {
					currentDayCycle = 1
				} else if currentDayCycle > 0 {
					currentDayCycle += 1
				}
				
				let dateNextCycle: Date?
				
				if Calendar.current.isDate(today, inSameDayAs: currentDate) && isNextPeriod {
					dateNextCycle = nextPredictionDate
				} else {
					dateNextCycle = nil
				}
				
				let item = CycleDayItem(date: currentDate, dayCycle: (!trackPeriodEnabled || currentDayCycle == 0) ? nil : currentDayCycle, dateNextCycle: dateNextCycle, calendarItem: calendarItem)
				items.append(item)
				
				currentDate = Calendar.current.date(byAdding: .day, value: 1, to: currentDate) ?? Date()
			}
            
			responseHandler(items)
            
            //workaround to have the same dayCicle in both summaries
            if let last = items.last, last.isToday(){
                guard let self else { return }
                currentDay = last
            }
		}
	}
	
	func convert(calendarItem: CalendarItem) -> [SelectItem] {
		var selectItems = [SelectItem]()
		
		//Bleeding Items
		
		if let bleedingSize = calendarItem.bleedingSize {
			selectItems.append(SelectItem(imageName: ConstansManager.sharedInstance.image(for: bleedingSize), title: ConstansManager.sharedInstance.text(for: bleedingSize)))
		}
		for (index, value) in calendarItem.bleedingClotsCounter.enumerated() {
			if value > 0 {
				if let bleedingClot = BleedingClot(rawValue: index) {
					let selectItem = SelectItem(imageName: ConstansManager.sharedInstance.image(for: bleedingClot), title: ConstansManager.sharedInstance.text(for: bleedingClot))
					selectItem.count = value
					selectItems.append(selectItem)
				}
			}
		}
        
        let indexes = bleedingProductsUIOrder.compactMap{$0.rawValue}
        for index in indexes{
            if index < calendarItem.bleedingProductsCounter.count{
                let value = calendarItem.bleedingProductsCounter[index]
                if value > 0, let bleedingProduct = BleedingProducts(rawValue: index) {
                    let selectItem = SelectItem(imageName: ConstansManager.sharedInstance.image(for: bleedingProduct), title: ConstansManager.sharedInstance.text(for: bleedingProduct))
                    selectItem.count = value
                    selectItems.append(selectItem)
                }
            }
        }
		
		//Emotions Items
		
		for emotion in calendarItem.emotions {
			selectItems.append(SelectItem(imageName: ConstansManager.sharedInstance.image(for: emotion), title: ConstansManager.sharedInstance.text(for: emotion)))
		}
		
		//Body Items
		
		for body in calendarItem.body {
			if body == .stomachache {
				selectItems.append(SelectItem(imageName: ConstansManager.sharedInstance.image(for: body), title: "body_12_break".localized))
			} else {
				selectItems.append(SelectItem(imageName: ConstansManager.sharedInstance.image(for: body), title: ConstansManager.sharedInstance.text(for: body)))
			}
		}
		
		//Sexual Activity Items
		
		for (index, value) in calendarItem.sexualProtectionSTICounter.enumerated() {
			if value > 0 {
				if let sexualActivity = SexualProtectionSTI(rawValue: index) {
					let selectItem = SelectItem(imageName: ConstansManager.sharedInstance.image(for: sexualActivity), title: ConstansManager.sharedInstance.textList(for: sexualActivity))
					selectItem.count = value
					selectItems.append(selectItem)
				}
			}
		}
		for (index, value) in calendarItem.sexualProtectionPregnancyCounter.enumerated() {
			if value > 0 {
				if let sexualActivity = SexualProtectionPregnancy(rawValue: index) {
					let selectItem = SelectItem(imageName: ConstansManager.sharedInstance.image(for: sexualActivity), title: ConstansManager.sharedInstance.textList(for: sexualActivity))
					selectItem.count = value
					selectItems.append(selectItem)
				}
			}
		}
		for (index, value) in calendarItem.sexualOtherCounter.enumerated() {
			if value > 0 {
				if let sexualActivity = SexualProtectionOther(rawValue: index) {
					let selectItem = SelectItem(imageName: ConstansManager.sharedInstance.image(for: sexualActivity), title: ConstansManager.sharedInstance.text(for: sexualActivity))
					selectItem.count = value
					selectItems.append(selectItem)
				}
			}
		}
		
		//Contraception Items
		
		if let contraception = calendarItem.contraceptionIud {
			selectItems.append(SelectItem(imageName: ConstansManager.sharedInstance.image(for: contraception), title: ConstansManager.sharedInstance.textList(for: contraception)))
		}
		if let contraception = calendarItem.contraceptionPill {
			selectItems.append(SelectItem(imageName: ConstansManager.sharedInstance.image(for: contraception), title: ConstansManager.sharedInstance.textList(for: contraception)))
		}
		if let contraception = calendarItem.contraceptionRing {
			selectItems.append(SelectItem(imageName: ConstansManager.sharedInstance.image(for: contraception), title: ConstansManager.sharedInstance.textList(for: contraception)))
		}

		if let contraception = calendarItem.contraceptionPatch {
			selectItems.append(SelectItem(imageName: ConstansManager.sharedInstance.image(for: contraception), title: ConstansManager.sharedInstance.textList(for: contraception)))
		}
		if let contraception = calendarItem.contraceptionImplant {
			selectItems.append(SelectItem(imageName: ConstansManager.sharedInstance.image(for: contraception), title: ConstansManager.sharedInstance.textList(for: contraception)))
		}
		for contraception in calendarItem.contraceptionDailyOther {
			selectItems.append(SelectItem(imageName: ConstansManager.sharedInstance.image(for: contraception), title: ConstansManager.sharedInstance.text(for: contraception)))
		}
		for contraception in calendarItem.contraceptionLongTermOther {
			selectItems.append(SelectItem(imageName: ConstansManager.sharedInstance.image(for: contraception), title: ConstansManager.sharedInstance.text(for: contraception)))
		}
        
        if let contraception = calendarItem.contraceptionShot {
            selectItems.append(SelectItem(imageName: ConstansManager.sharedInstance.image(for: contraception), title: ConstansManager.sharedInstance.textList(for: contraception)))
        }
        
		//Test Items
		
		if let test = calendarItem.testSTI {
			selectItems.append(SelectItem(imageName: ConstansManager.sharedInstance.image(for: test), title: ConstansManager.sharedInstance.textList(for: test)))
		}
		if let test = calendarItem.testPregnancy {
			selectItems.append(SelectItem(imageName: ConstansManager.sharedInstance.image(for: test), title: ConstansManager.sharedInstance.textList(for: test)))
		}
		
		//Apointment Item
		
		if calendarItem.hasAppointment() {
			selectItems.append(SelectItem(imageName: "IconTrackingAppointment", title: "appointment"))
		}
		
		//Note Item
		
		if calendarItem.hasNote() {
			selectItems.append(SelectItem(imageName: "IconTrackingNote", title: "note"))
		}
		
		return selectItems
	}
	
	func requestCyclePeriodData(responseHandler: @escaping (CyclePeriodData) -> Void) {
		if !LocalDataManager.sharedInstance.trackPeriodEnabled() {
			let emptyData = CyclePeriodData(averageCycleLength: nil, variation: nil, averagePeriodLength: nil, currentDayCycle: nil, maxCycleLength: nil, items: [CyclePeriodItem]())
			self.cyclePeriodData = emptyData
			responseHandler(emptyData)
			return
		}
		
		DispatchQueue.global(qos: .userInitiated).async {
			CalendarManager.sharedInstance.requestDayItems(ascending: true) { calendarItems in
				let data = self.convert(calendarItems: calendarItems)
				DispatchQueue.main.async {
					self.cyclePeriodData = data
					responseHandler(data)
				}
			}
		}
	}
	
	func convert(calendarItems: [CalendarItem]) -> CyclePeriodData {
		let items = calendarItems.filter({ $0.includeCycleSummary })
		var periodItems = [CyclePeriodItem]()
		
		print("📊 Iniciando conversión de ciclos")
		print("- Total de items: \(items.count)")
		print("- Items: \(items.map { $0.date })")
		
		// Encontrar la fecha de inicio del ciclo actual
		var currentStartDate: Date?
		for item in items {
			if item.hasPeriod() {
				currentStartDate = item.date.startDate()
				print("📅 Encontrado ciclo actual:")
				print("  - Fecha del item: \(item.date)")
				print("  - Fecha de inicio: \(currentStartDate!)")
				break
			}
		}
		
		// Si no encontramos un ciclo actual, usar la primera fecha
		if currentStartDate == nil {
			currentStartDate = items.first?.date.startDate() ?? Date().startDate()
			print("⚠️ No se encontró ciclo actual, usando primera fecha: \(currentStartDate!)")
		}
		
		var currentDuration = 0
		
		print("🔍 Analizando ciclo menstrual:")
		print("- Fecha inicial del ciclo actual: \(currentStartDate!)")
		
		for calendarItem in items {
			let daysDiff = currentStartDate!.daysDiff(date: calendarItem.date)
			
			if daysDiff > 14 {
				let endDate = Calendar.current.date(byAdding: .day, value: daysDiff - 1, to: currentStartDate!) ?? Date()
				let periodItem = CyclePeriodItem(initialDate: currentStartDate!, endDate: endDate, duration: currentDuration + 1)
				periodItems.append(periodItem)
				
				print("✓ Ciclo encontrado:")
				print("  - Fecha inicio: \(currentStartDate!)")
				print("  - Fecha fin: \(endDate)")
				print("  - Duración: \(currentDuration + 1) días")
				
				currentStartDate = calendarItem.date
				currentDuration = 0
			} else {
				currentDuration = daysDiff
			}
		}
		
		// Remove hidden periods
		let hiddenPeriods = LocalDataManager.sharedInstance.hiddenCyclePeriods()
		
		periodItems = periodItems.filter { item in
			let itemRange = item.initialDate ... item.endDate
			
			for hiddenPeriod in hiddenPeriods {
				if itemRange.overlaps(hiddenPeriod) {
					return false
				}
			}
			
			return true
		}
		
		// Average Cycle Length calculation
		var averageItems = [CyclePeriodItem]()
		if periodItems.count > 4 {
			for index in periodItems.count - 5 ... periodItems.count - 1 {
				averageItems.append(periodItems[index])
			}
		} else {
			averageItems.append(contentsOf: periodItems)
		}
		
		var averageCycleLength: Double? = nil
		if !averageItems.isEmpty {
			let sum = averageItems.map({ $0.initialDate.daysDiff(date: $0.endDate) }).reduce(0, +)
			let length = averageItems.count
			averageCycleLength = Double(sum)/Double(length)
		}
		
		// Variation calculation
		var variation: Int? = nil
		let periodItemsLength = periodItems.map({ $0.initialDate.daysDiff(date: $0.endDate) })
		if let max = periodItemsLength.max(), let min = periodItemsLength.min() {
			variation = max - min
		}
		
		// Average Period Length calculation
		var averagePeriodLength: Double? = nil
		if !periodItems.isEmpty {
			let sum = averageItems.map({ $0.duration }).reduce(0, +)
			let length = averageItems.count
			averagePeriodLength = Double(sum)/Double(length)
		}
		
		// Max Length calculation
		let maxCycleLength = periodItems.map({ $0.initialDate.daysDiff(date: $0.endDate) + 1 }).max()
		
		// Current Day Cycle calculation
		var currentDayCycle: Int? = nil
		if !items.isEmpty {
			let endDate = Date().startDate()
			let daysDiff = currentStartDate!.daysDiff(date: endDate) + 1
			
			// Agregar el ciclo actual al principio de la lista
			let currentPeriodItem = CyclePeriodItem(initialDate: currentStartDate!, endDate: endDate, duration: currentDuration + 1)
			periodItems.insert(currentPeriodItem, at: 0)
			currentDayCycle = daysDiff
			
			print("📊 Ciclo actual agregado:")
			print("  - Fecha inicio: \(currentStartDate!)")
			print("  - Fecha fin: \(endDate)")
			print("  - Duración: \(daysDiff) días")
			print("  - Items en periodItems: \(periodItems.map { "\($0.initialDate) -> \($0.endDate)" })")
		}
		
		//workaround to have the same dayCicle in both summaries
		if let currentDay = currentDay {
			currentDayCycle = currentDay.dayCycle
		}
		// Invertir el orden de los ciclos pasados, dejando el ciclo actual primero
		if periodItems.count > 1 {
			let current = periodItems.first!
			let past = Array(periodItems.dropFirst()).reversed()
			periodItems = [current] + past
		}
		let data = CyclePeriodData(averageCycleLength: averageCycleLength, variation: variation, averagePeriodLength: averagePeriodLength, currentDayCycle: currentDayCycle, maxCycleLength: maxCycleLength, items: periodItems)
		
		print("📦 Datos finales:")
		print("  - Total de ciclos: \(data.items.count)")
		print("  - Primer ciclo: \(data.items.first?.initialDate ?? Date())")
		print("  - Último ciclo: \(data.items.last?.initialDate ?? Date())")
		
		return data
	}
	
	func deletePeriod(item: CyclePeriodItem, responseHandler: @escaping (Bool) -> Void) {
		var hiddenPeriods = LocalDataManager.sharedInstance.hiddenCyclePeriods()
		hiddenPeriods.append(item.initialDate ... item.endDate)
		LocalDataManager.sharedInstance.saveHiddenCyclePeriods(periods: hiddenPeriods)
		responseHandler(true)
	}
	
	func getMostRecentCycleStartDate(responseHandler: @escaping (Date?) -> Void) {
		print("🔄 Iniciando getMostRecentCycleStartDate")
		print("📞 Llamada a requestCyclePeriodData")
		requestCyclePeriodData { cyclePeriodData in
			print("📦 Datos de ciclo recibidos:")
			print("- Total de ciclos: \(cyclePeriodData.items.count)")
			
			guard let mostRecentCycle = cyclePeriodData.items.first else {
				print("❌ No se encontraron ciclos")
				responseHandler(nil)
				return
			}
			
			let dateFormatter = DateFormatter()
			dateFormatter.dateFormat = "yyyy-MM-dd HH:mm:ss Z"
			dateFormatter.timeZone = TimeZone.current
			
			print("🔍 Debug de fecha:")
			print("- Fecha original: \(mostRecentCycle.initialDate)")
			print("- Fecha formateada: \(dateFormatter.string(from: mostRecentCycle.initialDate))")
			print("- Fecha en timestamp: \(mostRecentCycle.initialDate.timeIntervalSince1970)")
			
			// Log específico para React Native
			print("🚀 Fecha que se envía a React Native: \(mostRecentCycle.initialDate)")
			print("📝 Detalles del ciclo más reciente:")
			print("  - Fecha inicio: \(mostRecentCycle.initialDate)")
			print("  - Fecha fin: \(mostRecentCycle.endDate)")
			print("  - Duración: \(mostRecentCycle.duration) días")
			
			responseHandler(mostRecentCycle.initialDate)
		}
	}

	@objc func getMostRecentCycleStartDate(_ resolve: RCTPromiseResolveBlock, reject: RCTPromiseRejectBlock) {
		print("🌉 Puente React Native -> Swift: getMostRecentCycleStartDate")
		if let cyclePeriodData = self.cyclePeriodData {
			guard let mostRecentCycle = cyclePeriodData.items.first else {
				print("❌ No se encontraron ciclos")
				reject("ERROR", "No se encontraron ciclos", nil)
				return
			}
			
			print("📤 Enviando fecha a React Native: \(mostRecentCycle.initialDate)")
			resolve(mostRecentCycle.initialDate.timeIntervalSince1970)
		} else {
			print("❌ No hay datos de ciclo disponibles")
			reject("ERROR", "No hay datos de ciclo disponibles", nil)
		}
	}

	func getMostRecentCycleStartDateSync() -> Date? {
		print("🔄 Iniciando getMostRecentCycleStartDateSync")
		if let cyclePeriodData = self.cyclePeriodData {
			guard let mostRecentCycle = cyclePeriodData.items.first else {
				print("❌ No se encontraron ciclos")
				return nil
			}
			
			print("📅 Fecha del ciclo más reciente: \(mostRecentCycle.initialDate)")
			return mostRecentCycle.initialDate
		}
		
		// Si no hay datos, intentar obtenerlos
		requestCyclePeriodData { cyclePeriodData in
			self.cyclePeriodData = cyclePeriodData
		}
		
		return nil
	}

	func getCurrentCyclePeriodData() -> CyclePeriod? {
		if let cyclePeriodData = self.cyclePeriodData,
		   let mostRecentCycle = cyclePeriodData.items.first {
			return CyclePeriod(
				initialDate: mostRecentCycle.initialDate,
				endDate: mostRecentCycle.endDate,
				duration: mostRecentCycle.duration
			)
		} else {
			// Si no hay datos en caché, intentar obtenerlos
			requestCyclePeriodData { [weak self] cyclePeriodData in
				self?.cyclePeriodData = cyclePeriodData
			}
			return nil
		}
	}
}
