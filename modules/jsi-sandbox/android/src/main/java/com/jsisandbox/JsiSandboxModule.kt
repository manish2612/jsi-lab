package com.jsisandbox

import com.facebook.react.bridge.ReactApplicationContext

class JsiSandboxModule(reactContext: ReactApplicationContext) :
  NativeJsiSandboxSpec(reactContext) {

  override fun installSandbox(): Boolean {
    return true
  }

  companion object {
    const val NAME = NativeJsiSandboxSpec.NAME
  }
}