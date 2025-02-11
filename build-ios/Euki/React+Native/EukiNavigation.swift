import Foundation
import React

@objc(EukiNavigation)
class EukiNavigationModule: NSObject {
    
    @objc
    static func requiresMainQueueSetup() -> Bool {
        return true
    }
    
    @objc(setNavBarVisible:)
    func setNavBarVisible(_ visible: Bool) {
        DispatchQueue.main.async {
            if let mainViewController = UIApplication.shared.keyWindow?.rootViewController as? EUKMainViewController {
                mainViewController.setTabBarHidden(!visible)
            }
        }
    }
    
    @objc(navigateToAbortion)
    func navigateToAbortion() {
        DispatchQueue.main.async {
            if let mainViewController = UIApplication.shared.keyWindow?.rootViewController as? EUKMainViewController {
                mainViewController.setTabBarHidden(false)
                // Aquí va la lógica de navegación a la pantalla de aborto
            }
        }
    }
} 