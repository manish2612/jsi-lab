/**
 * #include "jsi-sandbox.h"
 * 
 * What it is: Includes our header file.
 * Why it is here: To link this implementation file with the function declaration in the header.
 */
#include "jsi-sandbox.h"

/**
 * using namespace facebook;
 * 
 * What it is: A namespace directive.
 * Why it is here: Instead of writing `facebook::jsi::Runtime` everywhere, 
 * this tells the compiler that if we write `jsi::Runtime`, it should look inside 
 * the `facebook` namespace to find it. This makes the code much cleaner and easier to read.
 */
using namespace facebook;

/**
 * void installSandboxBindings(jsi::Runtime &runtime)
 * 
 * What it is: The implementation of our function.
 * runtime: This is a reference to the active JS Engine (Hermes or V8) context.
 */
void installSandboxBindings(jsi::Runtime &runtime) {

  /**
   * jsi::PropNameID::forAscii(...)
   * 
   * What it is: An ID representing a property name (or string key) optimized for JSI.
   * Why it is here: Instead of using normal raw strings like "helloJSI", the JS engine 
   * uses a unique, optimized numeric ID for object property lookup. 
   * `forAscii` converts our raw text string into this highly efficient ID.
   */
  auto name = jsi::PropNameID::forAscii(runtime, "helloJSI");

  /**
   * jsi::Function::createFromHostFunction(...)
   * 
   * What it is: Creates a JS function whose implementation is written in C++ (called a HostFunction).
   * Why it is here: This is the bridge. We pass:
   *   1. runtime: The environment we are creating the function in.
   *   2. name: The PropNameID we created above (for stack traces and debugging).
   *   3. 0: The number of arguments the function expects (param count).
   *   4. A Lambda function: The actual C++ code to run when JavaScript calls it.
   */
  auto helloJSCallback = jsi::Function::createFromHostFunction(
      runtime, 
      name, 
      0, // Expects 0 arguments from JS
      
      /**
       * C++ Lambda Function Syntax: [](Runtime &rt, ...) -> Value { ... }
       * 
       * What it is: An anonymous function (exactly like a JS arrow function `(...) => { ... }`).
       * Why it is here: This is the code that is executed when JS calls `global.helloJSI()`.
       * 
       * Break down of the lambda signature:
       * - `[]` (Capture Clause): Tells the compiler what outer variables this function can "capture". 
       *          Empty means it's a pure function with no side dependencies.
       * - `(Runtime &rt, ...)` (Parameters): The JS engine will automatically pass:
       *    a) `rt`: The JS engine runtime reference.
       *    b) `thisValue`: The context object `this` from JavaScript.
       *    c) `*arguments` (PAST MISTAKE FIX): Must be a POINTER `*` to JSI Values, NOT a reference `&`.
       *       A pointer represents a contiguous memory block (an array of JS values passed to the function).
       *    d) `count`: The number of arguments passed (size of the arguments array).
       * - `-> jsi::Value` (Return Type): Specifies that this lambda returns a generic JSI value.
       */
      [](jsi::Runtime &rt, const jsi::Value &thisValue,
         const jsi::Value *arguments, size_t count) -> jsi::Value {
        
        /**
         * jsi::String::createFromUtf8(...)
         * 
         * What it is: A factory method to create a JSI String.
         * PAST MISTAKE FIX: Changed `jsi::string` (lowercase) to `jsi::String` (capital S). 
         * JSI classes are case-sensitive C++ classes.
         * We pass the runtime `rt` and our raw text string to construct a string 
         * that the Hermes JS engine can understand.
         */
        return jsi::String::createFromUtf8(rt, "Hello Manish, JSI here!!");
      });

  /**
   * runtime.global().setProperty(...)
   * 
   * What it is: Attaches the function to the JS global context.
   * 
   * std::move(helloJSCallback)
   * - In C++, objects are copied by default, which can be slow and expensive.
   * - `std::move` is a modern C++ performance optimization. It "transfers ownership" 
   *   of our JSI function from our local C++ scope directly into the JS Engine's global object.
   *   Instead of copying the function in memory, it just changes who owns it (zero overhead!).
   * 
   * PAST MISTAKE FIXES:
   * - Added a missing semicolon `;` at the end of this statement.
   * - Removed the unnecessary trailing semicolon after the function closing brace `}` on the next line.
   */
  runtime.global().setProperty(runtime, "helloJSI", std::move(helloJSCallback));
}
