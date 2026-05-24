import JsiSandbox from './NativeJsiSandbox';

export function multiply(a: number, b: number): number {
  return JsiSandbox.multiply(a, b);
}
