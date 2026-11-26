import { createMockCS, resetAllMocks } from "./mocks"

/**
 * Puts the globals a OneJS renderer reads on globalThis: CS, __eventAPI and
 * useExtensions, fresh each call. Call it in a beforeEach.
 */
export function installMockRuntime(): void {
    resetAllMocks()
    const g = globalThis as Record<string, unknown>
    g.CS = createMockCS()
    g.useExtensions = () => {}
    g.__eventAPI = {
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        removeAllEventListeners: vi.fn(),
        setParent: vi.fn(),
        removeParent: vi.fn(),
    }
}
