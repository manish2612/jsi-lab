#include "jsi-sandbox.h"

// Include our structured subfolder C++ module headers!
#include "module1/module1_setup.h"
#include "module2/module2_primitives.h"
#include "module3/module3_primitives.h"

using namespace facebook;

void installSandboxBindings(jsi::Runtime &runtime) {
  // 1. Initialize Module 1 bindings (Hello World JSI)
  Module1::install(runtime);

  // 2. Initialize Module 2 bindings (JSI Primitives)
  Module2::install(runtime);

  // 3. Initialize Module 3 bindings (JSI Primitives)
  Module3::install(runtime);

  // As we add Module 3, 4, etc. we will simply include their headers
  // and call their install methods here!
}
