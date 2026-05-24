# Chapter 2: JSI Primitives & Type Safety

Welcome to the textbook for **Module 2**! Here, we deconstruct the low-level representation of primitive values—Numbers, Strings, and Booleans—in JSI.

---

## 1. The `jsi::Value` Union Type

JavaScript is dynamically typed, whereas C++ is strictly typed. To handle this, JSI exposes the **`jsi::Value`** class. A `jsi::Value` behaves like a dynamic container. It is a C++ representation of *any* JavaScript value.

---

## 2. Inspecting Types Safely

Before we execute C++ code on a value passed from JavaScript, we must verify its type. Attempting to extract a number from a string, or a boolean from an undefined value, will result in an immediate C++ execution crash.

JSI provides the following boolean verification helpers:
```cpp
bool isNum  = val.isNumber();
bool isStr  = val.isString();
bool isBool = val.isBool();
bool isObj  = val.isObject();
bool isNull = val.isNull();
bool isUnd  = val.isUndefined();
```

---

## 3. Extracting Values

Once the type is verified, we convert the JSI Value container into native C++ variables:

### A. Numbers (Float / Integers)
All JavaScript numbers are treated as double-precision floating-point numbers in C++:
```cpp
double num = val.asNumber();
```

### B. Booleans
```cpp
bool flag = val.getBool();
```

### C. Strings (The Two-Step Translation)
Converting a JS string to a standard C++ STL string (`std::string`) requires transitioning through a JSI object representation:
```cpp
// Step 1: Cast the generic JSI Value into a specific jsi::String object
jsi::String jsiStr = val.asString(runtime);

// Step 2: Convert the jsi::String into a UTF-8 standard C++ string
std::string cppStr = jsiStr.utf8(runtime);
```

---

## 4. Throwing C++ Exceptions to JS (`jsi::JSError`)

If a JavaScript developer passes arguments of the incorrect type, we can prevent a native app crash by throwing a **`jsi::JSError`**. 

JSI intercepts C++ JSErrors and seamlessly translates them into standard JavaScript Errors. You can catch them natively using a try-catch block:

```cpp
if (!arguments[0].isNumber()) {
  // Throws a JS Error with your custom C++ string!
  throw jsi::JSError(runtime, "Argument A must be a number");
}
```

---

## 5. Returning Values Back to JS

We return values from C++ by wrapping them inside a `jsi::Value` container using its overloaded constructors:

```cpp
// Returning Numbers:
return jsi::Value(123.45);

// Returning Booleans:
return jsi::Value(true);

// Returning Strings (Requires createFromUtf8):
return jsi::String::createFromUtf8(runtime, "Greeting Text");

// Returning Null/Undefined:
return jsi::Value::null();
return jsi::Value::undefined();
```

---

## 6. Advanced Learnings: Operations, Math, and Safety checks

As you build arithmetic functions directly inside C++ JSI, you gain two critical enterprise-level insights:

### A. Division by Zero Protection
In C++, dividing a float/double by zero does not crash (it returns `inf` or `nan`), but it will corrupt application logic on the JavaScript side. Handing it via `jsi::JSError` keeps the runtime completely safe:

```cpp
double a = arguments[0].asNumber();
double b = arguments[1].asNumber();

if (b == 0) {
  // Gracefully prevents undefined math errors!
  throw jsi::JSError(rt, "Can not divide by zero");
}

return jsi::Value(a / b);
```

### B. The Performance Value of `std::move`
When attaching JSI callbacks or objects globally using `setProperty`, always pass the callback wrapped in `std::move(...)`:

```cpp
// BEST PRACTICE: Zero-copy resource transfer
runtime.global().setProperty(runtime, "divideNumbers", std::move(divideJSCallback));
```

**Why it matters:** In C++, if you pass `divideJSCallback` by copy, JSI has to copy the underlying reference-counted handle (which locks threads and increments engine resource counts). By wrapping it in `std::move`, C++ executes a **move constructor**—performing a zero-copy transfer of ownership straight into the Hermes JS Engine, completely avoiding any performance overhead!
