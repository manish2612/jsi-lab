#import "JsiSandbox.h"
#import <jsi/jsi.h> // This is the low-level Facebook JSI header!

@implementation JsiSandbox

// 1. This is the standard TurboModule method we defined in our TS Spec.
- (NSNumber *)installSandbox {
  // Just return true to let JS know the native module was successfully loaded.
  // The actual JSI injection is done in the method below.
  return @(YES);
}

// 2. This is the special hook from RCTTurboModuleWithJSIBindings.
// It gives us direct, raw access to the JavaScript `runtime`!
- (void)
    installJSIBindingsWithRuntime:(facebook::jsi::Runtime &)runtime
                      callInvoker:
                          (const std::shared_ptr<facebook::react::CallInvoker>
                               &)jsInvoker {

  // Define a name for our function
  auto name = facebook::jsi::PropNameID::forAscii(runtime, "helloJSI");

  // Create a C++ HostFunction (a C++ function that can be called directly from
  // JS)
  auto helloJSCallback = facebook::jsi::Function::createFromHostFunction(
      runtime, name,
      0, // Number of arguments it accepts
      [](facebook::jsi::Runtime &rt, const facebook::jsi::Value &thisVal,
         const facebook::jsi::Value *args,
         size_t count) -> facebook::jsi::Value {
        // Create and return a JSI String back to Javascript
        return facebook::jsi::String::createFromUtf8(
            rt, "Hello World from raw C++ JSI!");
      });

  // Attach our C++ function directly to the JS global object!
  // This means you can type `global.helloJSI()` anywhere in your JS/TS code!
  runtime.global().setProperty(runtime, "helloJSI", std::move(helloJSCallback));
}

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:
    (const facebook::react::ObjCTurboModule::InitParams &)params {
  return std::make_shared<facebook::react::NativeJsiSandboxSpecJSI>(params);
}

+ (NSString *)moduleName {
  return @"JsiSandbox";
}

@end