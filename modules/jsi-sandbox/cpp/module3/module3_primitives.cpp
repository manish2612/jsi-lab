#include "module3_primitives.h"

using namespace facebook;

namespace Module3 {
void install(jsi::Runtime &runtime) {
  auto processObjectName = jsi::PropNameID::forAscii(runtime, "processObject");
  auto processObjectJSCallback = jsi::Function::createFromHostFunction(
      runtime, processObjectName, 2,
      [](jsi::Runtime &rt, const jsi::Value &thisVal,
         const jsi::Value *arguments, size_t count) -> jsi::Value {
        try {
          if (count < 1 || !arguments[0].isObject()) {
            throw jsi::JSError(rt, "JSON input is required");
          }
          jsi::Object obj = arguments[0].asObject(rt);
          // id change
          jsi::Value idVal = obj.getProperty(rt, "id");
          double id = idVal.asNumber();

          // name change
          jsi::Value nameVal = obj.getProperty(rt, "name");
          std::string name = nameVal.asString(rt).utf8(rt);
          name.append(" (Processed in C++)");

          // new prop
          jsi::Object newObj(rt);
          newObj.setProperty(rt, "id", id);
          newObj.setProperty(rt, "name", jsi::String::createFromUtf8(rt, name));
          newObj.setProperty(
              rt, "processedAt",
              jsi::String::createFromUtf8(rt, "Hermes JSI C++ Engine"));

          return newObj;
        } catch (const std::exception &e) {
          throw jsi::JSError(rt, e.what());
        }
      });
  runtime.global().setProperty(runtime, "processObject",
                               std::move(processObjectJSCallback));

  auto arrayProcessorName = jsi::PropNameID::forAscii(runtime, "processArray");
  auto arrayProcessorJSCallback = jsi::Function::createFromHostFunction(
      runtime, arrayProcessorName, 1, []() -> jsi::Value {

      });
}
} // namespace Module3
