import Foundation
import AVFoundation
import React

@objc(ClipboardModule)
class ClipboardModule: NSObject, RCTBridgeModule{
  static func moduleName() -> String! {
    return "ClipboardModule";
  }
  
  @objc
  func copyToClipboard(_ text: String, resolver resolve: RCTPromiseResolveBlock, rejecter reject: RCTPromiseRejectBlock) {
    UIPasteboard.general.string = text
    resolve("Copied to clipboard.")
  }

  @objc
  func getFromClipboard(_ resolve: RCTPromiseResolveBlock, rejecter reject: RCTPromiseRejectBlock) {
    let text = UIPasteboard.general.string ?? ""
    resolve(text)
  }
  
  @objc
  static func requiresMainQueueSetup() -> Bool {
    return false
  }
}
