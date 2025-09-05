//
//  ReactContainerViewController.swift
//  Euki
//

import UIKit

class ReactContainerViewController: UIViewController {
    
    private var reactController: ReactNativeHostController
    private var originalTabBar: UITabBar?
    private var customTabBar: UITabBar?
    
    init(reactController: ReactNativeHostController) {
        self.reactController = reactController
        super.init(nibName: nil, bundle: nil)
    }
    
    required init?(coder: NSCoder) {
        fatalError("init(coder:) has not been implemented")
    }
    
    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .white
        
        // Agregar el controlador de React Native
        addChildViewController(reactController)
        view.addSubview(reactController.view)
        reactController.didMove(toParentViewController: self)
        
        // Configurar la TabBar
        if let sourceTabBar = UIApplication.shared.keyWindow?.rootViewController?.tabBarController?.tabBar {
            originalTabBar = sourceTabBar
            
            let newTabBar = UITabBar(frame: sourceTabBar.frame)
            newTabBar.items = sourceTabBar.items
            newTabBar.selectedItem = sourceTabBar.selectedItem
            newTabBar.tintColor = sourceTabBar.tintColor
            newTabBar.barTintColor = sourceTabBar.barTintColor
            newTabBar.backgroundColor = sourceTabBar.backgroundColor
            newTabBar.delegate = self
            
            view.addSubview(newTabBar)
            customTabBar = newTabBar
        }
    }
    
    override func viewWillAppear(_ animated: Bool) {
        super.viewWillAppear(animated)
        originalTabBar?.isHidden = true
    }
    
    override func viewWillDisappear(_ animated: Bool) {
        super.viewWillDisappear(animated)
        originalTabBar?.isHidden = false
    }
    
    override func viewDidLayoutSubviews() {
        super.viewDidLayoutSubviews()
        
        if let tabBar = customTabBar {
            let tabBarHeight = tabBar.frame.height
            let safeAreaBottom = view.safeAreaInsets.bottom
            
            // Ajustar el frame de la vista de React Native
            reactController.view.frame = CGRect(
                x: 0,
                y: 0,
                width: view.bounds.width,
                height: view.bounds.height - tabBarHeight - safeAreaBottom
            )
            
            // Ajustar el frame de la TabBar
            tabBar.frame = CGRect(
                x: 0,
                y: view.bounds.height - tabBarHeight - safeAreaBottom,
                width: view.bounds.width,
                height: tabBarHeight + safeAreaBottom
            )
        }
    }
}

extension ReactContainerViewController: UITabBarDelegate {
    func tabBar(_ tabBar: UITabBar, didSelect item: UITabBarItem) {
        if let index = tabBar.items?.firstIndex(of: item),
           let tabBarController = UIApplication.shared.keyWindow?.rootViewController?.tabBarController {
            tabBarController.selectedIndex = index
            dismiss(animated: true, completion: nil)
        }
    }
} 