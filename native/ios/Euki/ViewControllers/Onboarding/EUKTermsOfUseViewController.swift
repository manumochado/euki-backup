//
//  EUKTermsOfUseViewController.swift
//  Euki
//
//  Created by Víctor Chávez on 1/21/19.
//  Copyright © 2019 Ibis. All rights reserved.
//

import UIKit

class EUKTermsOfUseViewController: EUKBaseOnboardingViewController {

    //MARK: - Lifecycle
    
    override func viewDidLoad() {
        super.viewDidLoad()
        
        // Buscar el TextView en todas las subvistas
        func findTextView(in view: UIView) -> UITextView? {
            if let textView = view as? UITextView {
                return textView
            }
            for subview in view.subviews {
                if let textView = findTextView(in: subview) {
                    return textView
                }
            }
            return nil
        }
        
        if let textView = findTextView(in: self.view) {
            textView.isEditable = false
            textView.isSelectable = true
            
            // Procesar el texto con etiquetas HTML
            if let text = textView.text {
                let fontSize = textView.font?.pointSize ?? 17
                let attributedText = processHTMLTags(in: text, fontSize: fontSize)
                textView.attributedText = attributedText
            }
        }
    }
    
    //MARK: - Private
    
    private func processHTMLTags(in text: String, fontSize: CGFloat) -> NSAttributedString {
        let attributedString = NSMutableAttributedString(string: "")
        var currentIndex = text.startIndex
        
        // Atributos para texto normal
        let normalAttributes: [NSAttributedString.Key: Any] = [
            .font: UIFont.systemFont(ofSize: fontSize)
        ]
        
        // Atributos para texto en negrita
        let boldAttributes: [NSAttributedString.Key: Any] = [
            .font: UIFont.boldSystemFont(ofSize: fontSize)
        ]
        
        while currentIndex < text.endIndex {
            // Buscar la siguiente etiqueta de apertura
            if let openTagRange = text[currentIndex...].range(of: "<b>") {
                // Agregar el texto normal antes de la etiqueta
                let normalText = text[currentIndex..<openTagRange.lowerBound]
                attributedString.append(NSAttributedString(string: String(normalText), attributes: normalAttributes))
                
                // Buscar la etiqueta de cierre
                if let closeTagRange = text[openTagRange.upperBound...].range(of: "</b>") {
                    // Obtener el texto entre las etiquetas
                    let boldText = text[openTagRange.upperBound..<closeTagRange.lowerBound]
                    
                    // Agregar el texto en negrita
                    attributedString.append(NSAttributedString(string: String(boldText), attributes: boldAttributes))
                    
                    // Actualizar el índice actual
                    currentIndex = closeTagRange.upperBound
                } else {
                    // Si no hay etiqueta de cierre, agregar el resto del texto normal
                    let remainingText = text[openTagRange.upperBound...]
                    attributedString.append(NSAttributedString(string: String(remainingText), attributes: normalAttributes))
                    break
                }
            } else {
                // Si no hay más etiquetas, agregar el resto del texto normal
                let remainingText = text[currentIndex...]
                attributedString.append(NSAttributedString(string: String(remainingText), attributes: normalAttributes))
                break
            }
        }
        
        return attributedString
    }

    //MARK: - IBActions
    
    @IBAction override func next() {
        LocalDataManager.sharedInstance.saveOnboardingScreens(show: false)
        super.next()
    }
    
    @IBAction func cancelAction(_ sender: Any) {
        let alertController = self.alertViewController(title: nil, message: "terms_of_use_accept".localized, okHandler: nil)
        self.present(alertController, animated: true, completion: nil)
    }
}