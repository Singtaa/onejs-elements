import { installMockRuntime } from "../testing"

installMockRuntime()
beforeEach(() => installMockRuntime())
afterEach(() => vi.clearAllMocks())
