//
//  EUKAbortionViewController.swift
//  Euki
//
//  Created by Víctor Chávez on 3/25/18.
//  Copyright © 2018 Ibis. All rights reserved.
//

import UIKit

class EUKAbortionViewController: EUKCommonTopLevelViewController {

    // MARK: - Properties
    var reactNativeHostController: ReactNativeHostController? = nil

    // MARK: - Lifecycle

    override func viewDidLoad() {
        super.viewDidLoad()
        print("[EUKAbortionViewController] viewDidLoad - Adding observer for dismissReactNativeView")
        NotificationCenter.default.addObserver(
            self,
            selector: #selector(didDismissReactNativeView),
            name: .dismissReactNativeView,
            object: nil
        )
    }

    deinit {
        print("[EUKAbortionViewController] deinit - Removing observer for dismissReactNativeView")
        NotificationCenter.default.removeObserver(
            self,
            name: .dismissReactNativeView,
            object: nil
        )
    }

    // MARK: - Notification Handler

    @objc
    func didDismissReactNativeView(_ notification: NSNotification) {
        print("[EUKAbortionViewController] didDismissReactNativeView called")
        print("[EUKAbortionViewController] presentedViewController: \(String(describing: self.presentedViewController))")
        DispatchQueue.main.async {
            if let presented = self.presentedViewController {
                print("[EUKAbortionViewController] Dismissing presentedViewController: \(presented)")
                presented.dismiss(animated: true) {
                    print("[EUKAbortionViewController] Dismiss de ReactNativeHostController completado")
                }
            } else {
                print("[EUKAbortionViewController] No presentedViewController to dismiss")
            }
        }
    }

    // MARK: - Private

    override func createContent() {
        let contentItem = ContentItem()
        contentItem.title = "abortion"

        var items = [ContentItem]()
        items.append(ContentItem(id: "walk_me_through_the_process", imageIcon: "IconWalkThrough"))
        items.append(ContentItem(id: "knowledge_base", imageIcon: "IconKnowledgeBase"))
        contentItem.selectableItems = items

        self.contentItem = contentItem
    }

    override func showContentItem(item: ContentItem) {
        switch item.id {
        case "knowledge_base":
            ContentManager.sharedInstance.requestAbortionKnowledge { [unowned self] (contentItem) in
                if let contentItem = contentItem {
                    if let viewController = EUKAutoContentViewController.initViewController() {
                        viewController.contentItem = contentItem
                        self.navigationController?.pushViewController(viewController, animated: true)
                    }
                }
            }

        case "walk_me_through_the_process":
            self.reactNativeHostController = ReactNativeHostController()
            if let reactController = self.reactNativeHostController {
                reactController.modalPresentationStyle = .fullScreen
                reactController.modalTransitionStyle = .crossDissolve
                self.navigationController?.present(reactController, animated: true)
            }

        default:
            print("Not supported option")
        }
    }

    // MARK: - Public

    class func initViewController() -> EUKAbortionViewController? {
        if let abortionViewController = super.initViewController(anyClass: EUKAbortionViewController.self) as? EUKAbortionViewController {
            return abortionViewController
        }
        return nil
    }
}
