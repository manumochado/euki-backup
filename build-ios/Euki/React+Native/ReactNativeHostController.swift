//
//  ReactNativeHostController.swift
//  Euki
//
//  Created by Alfredo Martinez on 19/8/24.
//  Copyright © 2024 Ibis. All rights reserved.
//

import UIKit
import React

class ReactNativeHostController: UIViewController {
    
    override func viewDidLoad() {
        super.viewDidLoad()
        
        let latestBleedingTracking = LocalDataManager.sharedInstance.latestBleedingTracking()
        let jsCodeLocation = Bundle.main.url(forResource: "main", withExtension: "jsbundle")!
        let properties:NSDictionary = [
            "latestBleedingTracking": Int64(((latestBleedingTracking?.timeIntervalSince1970 ?? 0) * 1000.0).rounded())
        ]
        
        let rootView = RCTRootView(
            bundleURL: jsCodeLocation,
            moduleName: "Euki",
            initialProperties: properties as [NSObject : AnyObject],
            launchOptions: nil
        )
        
        view = rootView
        
        // Quitar safe area
        if #available(iOS 11.0, *) {
            self.additionalSafeAreaInsets = .zero
        }
        
        // Ocultar la barra por defecto
        if let mainViewController = UIApplication.shared.keyWindow?.rootViewController as? EUKMainViewController {
            mainViewController.setTabBarHidden(true)
        }
    }
    
    override func viewWillAppear(_ animated: Bool) {
        super.viewWillAppear(animated)
        navigationController?.setNavigationBarHidden(true, animated: false)
    }
    
    override func viewWillDisappear(_ animated: Bool) {
        super.viewWillDisappear(animated)
        if let mainViewController = UIApplication.shared.keyWindow?.rootViewController as? EUKMainViewController {
            mainViewController.setTabBarHidden(false)
        }
    }
}
