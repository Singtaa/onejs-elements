// The element operations work with no renderer around them: what onejs-svelte
// relies on. onejs-react's tests cover the same functions through React.
import { hostConfig, type Instance } from "../host-config"
import type { MockVisualElement } from "../testing"

type Mock = MockVisualElement & Record<string, any>

describe("element operations without a renderer", () => {
    it("creates a label with its text and name", () => {
        const inst = hostConfig.createInstance("ojs-label", { text: "hi", name: "greeting" } as any) as Instance
        const el = inst.element as unknown as Mock
        expect(el.__csType).toBe("UnityEngine.UIElements.Label")
        expect(el.text).toBe("hi")
        expect(el.name).toBe("greeting")
    })

    it("updates classes and styles on commitUpdate", () => {
        const inst = hostConfig.createInstance("ojs-view", { className: "a" } as any) as Instance
        hostConfig.commitUpdate(inst, "ojs-view", inst.props as any, { className: "b", style: { width: 10 } } as any, null)
        const el = inst.element as unknown as Mock
        expect(el.ClassListContains("b")).toBe(true)
        expect(el.ClassListContains("a")).toBe(false)
    })

    it("registers an event handler through __eventAPI", () => {
        const onClick = () => {}
        const inst = hostConfig.createInstance("ojs-button", { onClick } as any) as Instance
        const api = (globalThis as any).__eventAPI
        expect(api.addEventListener).toHaveBeenCalledWith(inst.element, "click", expect.any(Function))
    })

    it("appends, inserts and removes children in order", () => {
        const parent = hostConfig.createInstance("ojs-view", {} as any) as Instance
        const a = hostConfig.createInstance("ojs-view", { name: "a" } as any) as Instance
        const b = hostConfig.createInstance("ojs-view", { name: "b" } as any) as Instance
        const c = hostConfig.createInstance("ojs-view", { name: "c" } as any) as Instance
        hostConfig.appendChild(parent, a)
        hostConfig.appendChild(parent, c)
        hostConfig.insertBefore(parent, b, c)
        const names = () => ((parent.element as unknown as Mock).children as Mock[]).map((x) => x.name)
        expect(names()).toEqual(["a", "b", "c"])
        hostConfig.removeChild(parent, b)
        expect(names()).toEqual(["a", "c"])
    })
})
