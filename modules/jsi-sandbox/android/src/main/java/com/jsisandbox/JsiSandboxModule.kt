package com.jsisandbox

import com.facebook.react.bridge.ReactApplicationContext

class JsiSandboxModule(reactContext: ReactApplicationContext) :
  NativeJsiSandboxSpec(reactContext) {

  override fun multiply(a: Double, b: Double): Double {
    return a * b
  }

  companion object {
    const val NAME = NativeJsiSandboxSpec.NAME
  }
}
