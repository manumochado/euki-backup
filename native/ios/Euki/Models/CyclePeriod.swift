import Foundation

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