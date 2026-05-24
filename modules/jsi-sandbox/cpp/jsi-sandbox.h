/**
 * #pragma once
 * 
 * What it is: A preprocessor directive (header guard).
 * Why it is here: It tells the compiler to compile this header file ONLY ONCE, 
 * no matter how many times it is imported (#include) in other files.
 * This prevents "duplicate definition" compilation errors when multiple files 
 * reference this same header.
 */
#pragma once

/**
 * #include <jsi/jsi.h>
 * 
 * What it is: Includes the JavaScript Interface (JSI) core headers.
 * Why it is here: This file contains all the types like facebook::jsi::Runtime, 
 * facebook::jsi::Value, and facebook::jsi::Object that allow us to talk directly
 * to the Hermes or V8 JavaScript engines.
 */
#include <jsi/jsi.h> 

/**
 * void installSandboxBindings(...)
 * 
 * What it is: A standard C++ function declaration.
 * Why it is here: It acts as the public API of our shared C++ module. 
 * Both iOS (Objective-C++) and Android (JNI) will call this function and pass 
 * their active JavaScript engine instance (jsi::Runtime) into it.
 * 
 * facebook::jsi::Runtime &runtime
 * - "facebook::jsi" is the namespace where Facebook grouped all JSI-related things.
 * - "Runtime" is the class representing the JS execution environment (like a thread/context).
 * - "&" (Ampersand) means we are passing by REFERENCE, not by value. 
 *   In C++, passing by reference is super fast because it avoids copying the entire 
 *   heavy Runtime object; instead, we point directly to the original one in memory.
 */
void installSandboxBindings(facebook::jsi::Runtime &runtime);
