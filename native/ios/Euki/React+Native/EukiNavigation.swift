//
//  EukiNavigation.swift
//  Euki
//
//  Created by Alfredo Martinez on 17/8/24.
//  Copyright © 2024 Ibis. All rights reserved.
//

import Foundation
import React

@objc(EukiNavigation)
class EukiNavigationModule: NSObject {
    
    override init() {
        super.init()
        print("🚀 EukiNavigationModule initialized!")
    }
    
    @objc
    static func requiresMainQueueSetup() -> Bool {
        print("⚙️ requiresMainQueueSetup called")
        return true
    }
    
    @objc(setNavBarVisible:)
    func setNavBarVisible(_ visible: Bool) {
        print("📞 setNavBarVisible called with:", visible)
        DispatchQueue.main.async {
            if let mainViewController = UIApplication.shared.keyWindow?.rootViewController as? EUKMainViewController {
                print("✅ Found mainViewController, setting tabBar hidden to:", !visible)
                mainViewController.setTabBarHidden(!visible)
            } else {
                print("❌ Could not find mainViewController")
            }
        }
    }
    
    @objc(navigateToAbortion)
    func navigateToAbortion() {
        print("🔄 navigateToAbortion called")
        DispatchQueue.main.async {
            if let mainViewController = UIApplication.shared.keyWindow?.rootViewController as? EUKMainViewController {
                mainViewController.setTabBarHidden(false)
            }
        }
    }
    
    @objc(dismiss)
    func dismiss() {
        print("Are we getting the notification")
        DispatchQueue.main.async {
            NotificationCenter.default.post(
                name: .dismissReactNativeView,
                object: nil
            )
        }
    }
    
//    @objc
//    func openNativeBrowser() {
//        NotificationCenter.default
//                        .post(
//                            name: NSNotification.Name(
//                                "com.did.open.native.browser"
//                            ),
//                            object: nil
//                        )
//    }
}
