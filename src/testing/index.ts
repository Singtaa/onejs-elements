// Mocks of the UI Toolkit classes the QuickJS CS proxy exposes, for testing a
// OneJS renderer in Node. They call vitest's `vi`, so run them with vitest's
// `globals: true`.
export * from "./mocks"
export { installMockRuntime } from "./runtime"
