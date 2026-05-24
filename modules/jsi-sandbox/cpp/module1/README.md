# Module 1: JSI Sandbox Setup & Engine Verification

### Objective:
The objective of this module is to establish a secure, low-level bridge into the JavaScript C++ Engine (Hermes/V8) and verify direct execution of native code without using React Native's automatic Codegen.

### C++ Concepts Covered:
* Low-level JSI header imports (`<jsi/jsi.h>`).
* Executing code within the JS runtime thread context (`jsi::Runtime`).
* Constructing optimized stack-traceable property names (`jsi::PropNameID`).
* Injecting basic C++ callbacks directly into the global JavaScript object (`jsi::Function::createFromHostFunction`).
* Transferring variable memory ownership via zero-copy semantics (`std::move`).
