import Foundation

extension CycleManager {
    func getCurrentCyclePeriodData() -> CyclePeriod? {
        var currentCycle: CyclePeriod?
        let semaphore = DispatchSemaphore(value: 0)
        
        self.requestCyclePeriodData { cyclePeriodData in
            currentCycle = cyclePeriodData.items.first
            semaphore.signal()
        }
        
        _ = semaphore.wait(timeout: .now() + 2.0)
        return currentCycle
    }
} 