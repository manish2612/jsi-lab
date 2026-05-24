#include "module2_primitives.h"

using namespace facebook;

namespace Module2 {
void install(jsi::Runtime &runtime) {

  // ---------------------------------------------------------------------
  // multiplyNumbers (C++ float addition)
  // ---------------------------------------------------------------------

  auto multiplyName = jsi::PropNameID::forAscii(runtime, "multiplyNumbers");
  auto multiplyJSCallback = jsi::Function::createFromHostFunction(
      runtime, multiplyName, 2,
      [](jsi::Runtime &rt, const jsi::Value &thisValue,
         const jsi::Value *arguments, size_t count) -> jsi::Value {
        if (count < 2 || !arguments[0].isNumber() || !arguments[1].isNumber()) {
          throw jsi::JSError(rt, "multiply needs exactly 2 numbers");
        }

        double a = arguments[0].asNumber();
        double b = arguments[1].asNumber();

        return jsi::Value(a * b);
      });

  runtime.global().setProperty(runtime, "multiplyNumbers",
                               std::move(multiplyJSCallback));

  // ---------------------------------------------------------------------
  // Divide Numbers (C++ float addition)
  // ---------------------------------------------------------------------

  auto divideName = jsi::PropNameID::forAscii(runtime, "divideNumbers");
  auto divideJSCallback = jsi::Function::createFromHostFunction(
      runtime, divideName, 2,
      [](jsi::Runtime &rt, const jsi::Value &thisVal,
         const jsi::Value *arguments, size_t count) -> jsi::Value {
        if (count < 2 || !arguments[0].isNumber() || !arguments[1].isNumber()) {
          throw jsi::JSError(rt, "Division need exact 2 numbers");
        }

        double a = arguments[0].asNumber();
        double b = arguments[1].asNumber();

        if (b == 0) {
          throw jsi::JSError(rt, "Can not divide by zero");
        }

        return jsi::Value(a / b);
      });
  runtime.global().setProperty(runtime, "divideNumbers",
                               std::move(divideJSCallback));

  // ---------------------------------------------------------------------
  // addNumbers (C++ float addition)
  // ---------------------------------------------------------------------

  auto addName = jsi::PropNameID::forAscii(runtime, "addNumbers");
  auto addJSCallback = jsi::Function::createFromHostFunction(
      runtime, addName,
      2, // Expects 2 arguments from JS
      [](jsi::Runtime &rt, const jsi::Value &thisValue,
         const jsi::Value *arguments, size_t count) -> jsi::Value {
        /**
         * SAFETY FIRST: Checking types in JSI.
         * JavaScript is dynamically typed, so JS developers might pass
         * anything! In C++, we must validate that the arguments are of the
         * expected types, otherwise the C++ runtime will throw an exception and
         * crash the app.
         *
         * arguments[i] represents a jsi::Value.
         * jsi::Value has helper methods to inspect its JS type:
         * - .isNumber()
         * - .isString()
         * - .isBool()
         */
        if (count < 2 || !arguments[0].isNumber() || !arguments[1].isNumber()) {
          // In C++, we throw a jsi::JSError which will be caught as a normal
          // JS error inside our try-catch block in React Native!
          // This keeps the app safe and prevents native crashes.
          throw jsi::JSError(rt,
                             "addNumbers expects exactly two number arguments");
        }

        /**
         * EXTRACTING VALUES:
         * Once validated, we convert JSI Values back to native C++ primitive
         * types:
         * - .asNumber(): Converts a JSI Value into a C++ `double`.
         */
        double a = arguments[0].asNumber();
        double b = arguments[1].asNumber();

        /**
         * RETURNING PRIMITIVES:
         * We wrap our native C++ `double` inside a JS-compatible `jsi::Value`.
         * The `jsi::Value` class has overloaded constructors:
         * - jsi::Value(double) -> returns JS number
         */
        return jsi::Value(a + b);
      });
  runtime.global().setProperty(runtime, "addNumbers", std::move(addJSCallback));

  // ---------------------------------------------------------------------
  // 2. greetUser (String concatenation & Boolean evaluation)
  // ---------------------------------------------------------------------
  auto greetName = jsi::PropNameID::forAscii(runtime, "greetUser");
  auto greetJSCallback = jsi::Function::createFromHostFunction(
      runtime, greetName,
      2, // Expects 2 arguments: (name: string, isAdmin: boolean)
      [](jsi::Runtime &rt, const jsi::Value &thisValue,
         const jsi::Value *arguments, size_t count) -> jsi::Value {
        // 1. Validation
        if (count < 2 || !arguments[0].isString() || !arguments[1].isBool()) {
          throw jsi::JSError(
              rt, "greetUser expects a string name and a boolean isAdmin");
        }

        /**
         * CONVERTING STRINGS:
         * String translation is a two-step process in JSI:
         * Step A: arguments[0].asString(rt) -> Gets a C++ `jsi::String` object
         * representing the JS String. Step B: .utf8(rt) -> Converts the
         * `jsi::String` into a standard C++ string (`std::string`).
         */
        std::string name = arguments[0].asString(rt).utf8(rt);

        // Converting Boolean:
        bool isAdmin = arguments[1].getBool();

        // 2. Pure C++ logic and string building
        std::string role = isAdmin ? "Administrator" : "Standard User";
        std::string greeting =
            "Welcome back, " + name + "! You are logged in as a " + role + ".";

        /**
         * RETURNING STRINGS:
         * We cannot pass std::string directly into jsi::Value constructor.
         * We must first convert `std::string` into a `jsi::String` via the
         * `createFromUtf8` factory, and then return it (or wrap in jsi::Value).
         */
        return jsi::String::createFromUtf8(rt, greeting);
      });
  runtime.global().setProperty(runtime, "greetUser",
                               std::move(greetJSCallback));
}
} // namespace Module2
