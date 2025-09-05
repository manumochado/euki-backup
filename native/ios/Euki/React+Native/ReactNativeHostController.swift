//
//  ReactNativeHostController.swift
//  Euki
//
//  Created by Alfredo Martinez on 19/8/24.
//  Copyright © 2024 Ibis. All rights reserved.
//

import UIKit
import React

class ReactNativeHostController: EUKBasePinCheckViewController {
    
    private var currentLanguage: String?
    private var rootView: RCTRootView?

    init() {
        super.init(nibName: nil, bundle: nil)
    }
    
    required init?(coder: NSCoder) {
        super.init(coder: coder)
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        print("[ReactNativeHostController] viewDidLoad")
        
        // Obtener idioma actual
        currentLanguage = Locale.current.languageCode
        print("[ReactNativeHostController] Idioma inicial: \(currentLanguage ?? "nil")")
        
        setupReactNativeView()
        
        NotificationCenter.default.addObserver(
            self,
            selector: #selector(dismissSelf),
            name: .dismissReactNativeView,
            object: nil
        )
        
        // Observar cambios de idioma del sistema
        NotificationCenter.default.addObserver(
            self,
            selector: #selector(languageDidChange),
            name: NSNotification.Name("NSLocaleDidChangeNotification"),
            object: nil
        )
        print("[ReactNativeHostController] Observador de cambios de idioma configurado")
    }
    
    private func setupReactNativeView() {
        print("[ReactNativeHostController] Configurando React Native View...")
        let jsCodeLocation = Bundle.main.url(forResource: "main", withExtension: "jsbundle")!
        
        // Obtener timestamp del último ciclo
        let timestamp = CycleManager.sharedInstance.getMostRecentCycleStartDateSync()?.timeIntervalSince1970 ?? Date().timeIntervalSince1970
        let properties: NSDictionary = ["latestBleedingTracking": Int64(timestamp * 1000.0)]
        
        print("[ReactNativeHostController] Creando RCTRootView con timestamp: \(timestamp)")
        
        rootView = RCTRootView(
            bundleURL: jsCodeLocation,
            moduleName: "Euki",
            initialProperties: properties as? [NSObject: AnyObject],
            launchOptions: nil
        )
        
        rootView?.backgroundColor = .white
        view = rootView
        
        if #available(iOS 11.0, *) {
            additionalSafeAreaInsets = .zero
        }
        
        navigationController?.setNavigationBarHidden(true, animated: false)
        
        if let mainViewController = UIApplication.shared.keyWindow?.rootViewController as? EUKMainViewController {
            mainViewController.setTabBarHidden(false)
        }
        
        print("[ReactNativeHostController] React Native View configurado exitosamente")
    }
    
    @objc private func languageDidChange() {
        let newLanguage = Locale.current.languageCode
        print("[ReactNativeHostController] 🔄 NOTIFICACIÓN: Idioma del sistema cambió")
        print("[ReactNativeHostController] Idioma anterior: \(currentLanguage ?? "nil")")
        print("[ReactNativeHostController] Idioma nuevo: \(newLanguage ?? "nil")")
        
        if let newLanguage = newLanguage, newLanguage != currentLanguage {
            print("[ReactNativeHostController] ✅ Cambio de idioma detectado, recargando React Native...")
            currentLanguage = newLanguage
            
            // Recargar React Native con el nuevo idioma
            DispatchQueue.main.async { [weak self] in
                self?.reloadReactNativeView()
            }
        } else {
            print("[ReactNativeHostController] ⚠️ No se detectó cambio de idioma o idioma no válido")
        }
    }
    
    @objc func reloadReactNative() {
        print("[ReactNativeHostController] 🔄 Recarga solicitada manualmente desde React Native")
        reloadReactNativeView()
    }
    
    private func reloadReactNativeView() {
        print("[ReactNativeHostController] 🚀 Iniciando recarga de React Native...")
        
        // Crear nueva vista de React Native
        setupReactNativeView()
        
        // Forzar re-renderizado
        view.setNeedsLayout()
        view.layoutIfNeeded()
        
        print("[ReactNativeHostController] ✅ React Native recargado exitosamente")
        print("[ReactNativeHostController] Idioma actual después de recarga: \(Locale.current.languageCode ?? "nil")")
    }

    override func viewWillAppear(_ animated: Bool) {
        super.viewWillAppear(animated)
        navigationController?.setNavigationBarHidden(true, animated: false)
    }

    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
    }

    override func viewWillDisappear(_ animated: Bool) {
        super.viewWillDisappear(animated)
        if let mainViewController = UIApplication.shared.keyWindow?.rootViewController as? EUKMainViewController {
            mainViewController.setTabBarHidden(false)
        }
    }

    deinit {
        NotificationCenter.default.removeObserver(
            self,
            name: .dismissReactNativeView,
            object: nil
        )
        NotificationCenter.default.removeObserver(
            self,
            name: NSNotification.Name("NSLocaleDidChangeNotification"),
            object: nil
        )
    }

    @objc func dismissSelf() {
        print("[ReactNativeHostController] dismissSelf called")
        print("[ReactNativeHostController] self: \(self)")
        print("[ReactNativeHostController] presentedViewController: \(String(describing: self.presentedViewController))")
        print("[ReactNativeHostController] presentingViewController: \(String(describing: self.presentingViewController))")
        if let presenting = self.presentingViewController {
            print("[ReactNativeHostController] Dismissing from presentingViewController: \(presenting)")
            presenting.dismiss(animated: true) {
                print("[ReactNativeHostController] Dismiss desde presentingViewController completado")
            }
        } else {
            print("[ReactNativeHostController] Dismissing self")
            self.dismiss(animated: true) {
                print("[ReactNativeHostController] Dismiss self completado")
            }
        }
    }
}
