# Module 2: JSI Primitives & Type Safety

### Objective:
The objective of this module is to master type-safety and primitive data conversion (Numbers, Strings, Booleans) between the JavaScript environment and native C++ code.

### C++ Concepts Covered:
* Inspecting incoming JS types safely (`jsi::Value::isNumber`, `isString`, `isBool`).
* Extracting values into C++ native types (`asNumber`, `asString().utf8`, `getBool`).
* Wrapping C++ native values back into JSI representations.
* Handling type mismatches safely and forwarding JS-catchable C++ exceptions (`jsi::JSError`).
