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

// A runtime whose StyleBridge says TakesPlainTransforms builds transforms in C#,
// so they cross as plain data inside ApplyStyles' one call, not as structs that
// cost three or four calls each, every frame for an animated one.
describe("transforms as plain data", () => {
    const styleOf = (style: Record<string, unknown>) => {
        const inst = hostConfig.createInstance("ojs-view", { style } as any) as Instance
        return (inst.element as unknown as Mock).style as Record<string, any>
    }

    it("sends a uniform scale as its number and a pair as { x, y }", () => {
        expect(styleOf({ scale: 1.3 }).scale).toBe(1.3)
        expect(styleOf({ scale: [2, 0.5] }).scale).toEqual({ x: 2, y: 0.5 })
    })

    it("sends rotate in degrees, whatever unit it was written in", () => {
        expect(styleOf({ rotate: 45 }).rotate).toBe(45)
        expect(styleOf({ rotate: "90deg" }).rotate).toBe(90)
        expect(styleOf({ rotate: "0.5turn" }).rotate).toBe(180)
        expect(styleOf({ rotate: "100grad" }).rotate).toBeCloseTo(90)
        expect(styleOf({ rotate: `${Math.PI}rad` }).rotate).toBeCloseTo(180)
    })

    it("sends translate and transformOrigin as a pair of lengths", () => {
        const t = styleOf({ translate: [10, "50%"], transformOrigin: ["0px", "100%"] })
        expect(t.translate.map((l: any) => [l.value, l.unit])).toEqual([[10, 0], [50, 1]])
        expect(t.transformOrigin.map((l: any) => [l.value, l.unit])).toEqual([[0, 0], [100, 1]])
    })
})
