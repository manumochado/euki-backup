#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(EukiNavigation, NSObject)

RCT_EXTERN_METHOD(setNavBarVisible:(BOOL)visible)
RCT_EXTERN_METHOD(navigateToAbortion)
RCT_EXTERN_METHOD(dismiss)

@end 