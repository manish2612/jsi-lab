#import <JsiSandboxSpec/JsiSandboxSpec.h>
#import <ReactCommon/RCTTurboModuleWithJSIBindings.h>

@interface JsiSandbox
    : NSObject <NativeJsiSandboxSpec, RCTTurboModuleWithJSIBindings>
@end
