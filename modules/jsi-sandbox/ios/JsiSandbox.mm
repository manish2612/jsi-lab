#import "JsiSandbox.h"
#import <jsi/jsi.h>
#import "jsi-sandbox.h" // Import our shared C++ layer header!

@implementation JsiSandbox

/**
 * installSandbox
 * 
 * Standard TurboModule method exposed to JS. We call this once in App.tsx 
 * to load and initialize this TurboModule.
 */
- (NSNumber *)installSandbox {
  return @(YES);
}

/**
 * installJSIBindingsWithRuntime:callInvoker:
 * 
 * Hook from RCTTurboModuleWithJSIBindings. It gives us raw access to the 
 * C++ `jsi::Runtime` when the module is initialized.
 * 
 * Instead of writing C++ inside our ObjC++ file, we simply delegate 
 * to our shared C++ function `installSandboxBindings(runtime)` in the `cpp/` folder!
 */
- (void)installJSIBindingsWithRuntime:(facebook::jsi::Runtime &)runtime
                          callInvoker:(const std::shared_ptr<facebook::react::CallInvoker> &)jsInvoker {
  
  // Call our pure, shared C++ library!
  installSandboxBindings(runtime);
}

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:
    (const facebook::react::ObjCTurboModule::InitParams &)params
{
  return std::make_shared<facebook::react::NativeJsiSandboxSpecJSI>(params);
}

+ (NSString *)moduleName
{
  return @"JsiSandbox";
}

@end