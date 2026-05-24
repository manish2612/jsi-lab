# Chapter 1: JSI Sandbox Engine & Architecture

Welcome to the textbook for **Module 1**! This document contains everything you need to know about the architecture and setup of JSI (JavaScript Interface) in React Native.

---

## 1. What is JSI?

Historically, React Native relied on **The Bridge** to communicate between JavaScript and Native Code (Objective-C/Swift/Java/Kotlin):
* **The Bridge was Asynchronous:** All arguments were JSON-serialized on JS, sent across a thread-queue, and JSON-deserialized on the native side.
* **The overhead was massive:** Fast operations (like 60fps animations or database reads) suffered from serialization latency.

**JSI (JavaScript Interface)** replaces the bridge entirely. JSI is a lightweight, raw C++ abstraction layer that allows the C++ engine (Hermes or V8) to talk **directly** to native C++ code:
* **Synchronous Execution:** JavaScript can call native functions directly in C++ on the same thread, instantly receiving the return value.
* **Direct Object References:** JavaScript can hold direct references to C++ native memory objects, and vice versa. There is **zero serialization overhead**.

---

## 2. Step-by-Step Native Scaffolding

We created our JSI Sandbox using the React Native Library CLI:

```bash
npx create-react-native-library@latest jsi-sandbox
```
We selected:
1. **Type:** `Turbo module` (the New Architecture method for exposing native APIs to JS).
2. **Location:** `modules/jsi-sandbox` (to keep it organized inside our app root).

---

## 3. Bypassing Codegen: `RCTTurboModuleWithJSIBindings`

In standard TurboModules, the React Native **Codegen** analyzes TypeScript files and automatically generates the JSI conversion wrappers for you. While convenient, this hides JSI completely. 

To learn raw JSI, we used a special **escape hatch** protocol provided by React Native: **`RCTTurboModuleWithJSIBindings`**.

### The iOS Header Configuration (`JsiSandbox.h`)
```objc
#import <JsiSandboxSpec/JsiSandboxSpec.h>
#import <ReactCommon/RCTTurboModuleWithJSIBindings.h>

@interface JsiSandbox : NSObject <NativeJsiSandboxSpec, RCTTurboModuleWithJSIBindings>
@end
```
By declaring conformance to `<RCTTurboModuleWithJSIBindings>`, React Native intercepts module loading and calls a special initialization method.

### The Objective-C++ Routing implementation (`JsiSandbox.mm`)
```objc
#import "JsiSandbox.h"
#import <jsi/jsi.h>
#import "jsi-sandbox.h" // Shared C++ header

@implementation JsiSandbox

// Standard TurboModule method to trigger initialization
- (NSNumber *)installSandbox {
  return @(YES);
}

// React Native automatically triggers this hook during module load, 
// giving us raw, low-level access to the C++ jsi::Runtime!
- (void)installJSIBindingsWithRuntime:(facebook::jsi::Runtime &)runtime
                          callInvoker:(const std::shared_ptr<facebook::react::CallInvoker> &)jsInvoker {
  
  // Forward the runtime context directly into our shared C++ layer
  installSandboxBindings(runtime);
}

@end
```

---

## 4. The Shared C++ Interface

By shifting our C++ code out of the platform-specific iOS folder (`/ios`) and into `/cpp`, we created a **write-once-run-anywhere** cross-platform codebase.

### Header File (`cpp/jsi-sandbox.h`)
```cpp
#pragma once  // Header guard: prevents compile errors if included multiple times
#include <jsi/jsi.h> // Includes Facebook core JSI APIs

// Declares the entry point function
void installSandboxBindings(facebook::jsi::Runtime &runtime);
```

### Keyword & Concept Dictionary:
* **`jsi::Runtime &runtime`**: The representation of the JS context. The `&` denotes **Pass-by-Reference**. This avoids making a duplicate of the heavy runtime context in memory; we operate directly on the original instance.
* **`jsi::PropNameID::forAscii(...)`**: The JSI engine optimizes lookups by mapping strings to unique numeric IDs. `forAscii` converts our raw function name (`"helloJSI"`) into an optimized lookup key.
* **`jsi::Function::createFromHostFunction(...)`**: Factory that returns a C++ function callable from JS.
* **C++ Lambdas `[](Runtime &rt, ...) -> Value { ... }`**: An anonymous callback. The `[]` is the capture block, `(...)` are arguments, and `-> jsi::Value` dictates what type of JSI object it returns.
* **`std::move()`**: Rather than executing a slow copy of the function object in memory, `std::move` transfers ownership directly to the engine's global namespace, resulting in **zero performance overhead**.
