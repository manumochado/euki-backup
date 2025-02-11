//
//  EUKAbortionViewController.swift
//  Euki
//
//  Created by Víctor Chávez on 3/25/18.
//  Copyright © 2018 Ibis. All rights reserved.
//

import UIKit

class EUKAbortionViewController: EUKCommonTopLevelViewController {
    var reactNativeHostController: ReactNativeHostController? = nil

    //MARK: - Lifecycle
    deinit {
        NotificationCenter.default.removeObserver(
            self,
            name: .dismissReactNativeView,
            object: nil
        )
    }
    
    override func viewDidLoad() {
        super.viewDidLoad()
        
        NotificationCenter.default.addObserver(
            self,
            selector: #selector(didDismissReactNativeView),
            name: .dismissReactNativeView,
            object: nil
        )
    }
    
    @objc
    func didDismissReactNativeView(_ notification: NSNotification) {
        DispatchQueue.main.async {
            self.reactNativeHostController?.dismiss(animated: true)
            self.reactNativeHostController = nil
        }
    }
    
    //MARK: - Private
    
    override func createContent() {
        let contentItem = ContentItem()
        contentItem.title = "abortion"
        
        var items = [ContentItem]()
        items.append(ContentItem(id: "find_care", imageIcon: "IconWalkThrough"))
        items.append(ContentItem(id: "get_the_facts", imageIcon: "IconKnowledgeBase"))
        contentItem.selectableItems = items
        
        self.contentItem = contentItem
    }
    
    override func showContentItem(item: ContentItem) {
        switch item.id {
        case "get_the_facts":
            ContentManager.sharedInstance.requestAbortionKnowledge { [unowned self] (contentItem) in
                if let contentItem = contentItem {
                    if let viewController = EUKAutoContentViewController.initViewController() {
                        viewController.contentItem = contentItem
                        self.navigationController?.pushViewController(viewController, animated: true)
                    }
                }
            }
        case "find_care":
            self.reactNativeHostController = ReactNativeHostController()
            if let reactController = self.reactNativeHostController {
                reactController.modalPresentationStyle = .overCurrentContext
                reactController.modalTransitionStyle = .crossDissolve
                self.navigationController?.present(reactController, animated: true)
            }
        default:
            print("Not supported option")
        }
    }
    
    //MARK: - Public
    
    class func initViewController() -> EUKAbortionViewController? {
        if let abortionViewController = super.initViewController(anyClass: EUKAbortionViewController.self) as? EUKAbortionViewController {
            return abortionViewController
        }
        return nil
    }
}
