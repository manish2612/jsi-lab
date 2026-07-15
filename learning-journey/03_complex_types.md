# Chapter 3: Complex Data Types (Objects & Arrays)

Welcome to the textbook for **Module 3**! In this chapter, we master how to read, modify, construct, and return JavaScript Objects and Arrays directly inside C++ JSI.

---

## 1. Working with `jsi::Object`

In JSI, a JavaScript Object is represented by the **`jsi::Object`** class, which inherits from `jsi::Pointer`.

### A. Checking and Converting
When a `jsi::Value` is passed from JS to C++, we must inspect it before performing object operations:
```cpp
if (val.isObject()) {
  // Convert generic jsi::Value to a jsi::Object
  jsi::Object obj = val.asObject(runtime);
}
```

### B. Reading Properties
To read a property from a JSI Object in C++:
```cpp
// Returns a jsi::Value representing the property
jsi::Value nameVal = obj.getProperty(runtime, "name");

// Extract the native type
std::string name = nameVal.asString(runtime).utf8(runtime);
```

### C. Writing / Setting Properties
To write or update a property:
```cpp
// Setting a primitive
obj.setProperty(runtime, "id", 101.0); 

// Setting a JSI String
obj.setProperty(runtime, "status", jsi::String::createFromUtf8(runtime, "Active"));
```

### D. Creating a Brand New Object
You can construct a completely new JS Object inside C++ and return it back to JS:
```cpp
jsi::Object newObj(runtime);
newObj.setProperty(runtime, "success", true);
newObj.setProperty(runtime, "code", 200.0);

return newObj; // Implicitly converts to jsi::Value
```

---

## 2. Working with `jsi::Array`

JavaScript arrays are specialized objects. In C++, they are represented by **`jsi::Array`**.

### A. Checking and Converting
```cpp
if (obj.isArray(runtime)) {
  // Convert jsi::Object to a jsi::Array
  jsi::Array arr = obj.asArray(runtime);
}
```

### B. Reading Array Elements & Length
* **Length:** `size_t len = arr.size(runtime);`
* **Elements:**
  ```cpp
  for (size_t i = 0; i < arr.size(runtime); i++) {
    // getValueAtIndex returns a jsi::Value
    jsi::Value element = arr.getValueAtIndex(runtime, i);
  }
  ```

### C. Creating a Brand New Array
To create a new array, you must specify its initial length:
```cpp
size_t size = 3;
jsi::Array newArr(runtime, size);

// Populate elements
newArr.setValueAtIndex(runtime, 0, 10.0);
newArr.setValueAtIndex(runtime, 1, 20.0);
newArr.setValueAtIndex(runtime, 2, 30.0);

return newArr;
```

---

## 3. High-Performance Iteration: Object Keys

To iterate over all keys inside a JSI Object:
```cpp
// Returns a jsi::Array containing PropNameID strings of all keys
jsi::Array keys = obj.getPropertyNames(runtime);

for (size_t i = 0; i < keys.size(runtime); i++) {
  // Extract key name
  jsi::String keyName = keys.getValueAtIndex(runtime, i).asString(runtime);
  std::string cppKey = keyName.utf8(runtime);
  
  // Read value associated with key
  jsi::Value val = obj.getProperty(runtime, keyName);
}
```
This is extremely powerful for building dynamic JSON serializers, validators, or database mappers inside your native JSI code.
