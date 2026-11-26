/// <reference types="unity-types" />
//
// UI Toolkit element types shared by every OneJS renderer: styles, the event
// data the bridge delivers, the CS aliases used for drawing, element props
// and the JS view of the C# elements. Nothing here knows a renderer.
//
// The CS.* aliases below are an ambient global from unity-types rather than an
// import, so the reference above carries this package's requirement.


/**
 * Length value: can be a number (pixels) or string with unit
 * @example
 * 100        // 100px
 * "100px"    // 100px
 * "50%"      // 50 percent
 * "auto"     // auto keyword
 */
export type StyleLength = number | string;

/**
 * Color value: supports multiple formats
 * @example
 * "#fff"              // Short hex
 * "#ffffff"           // Full hex
 * "#ffffff80"         // Hex with alpha
 * "rgb(255, 0, 0)"    // RGB
 * "rgba(255, 0, 0, 0.5)" // RGBA
 * "red"               // Named color
 */
export type StyleColor = string;

/**
 * Style properties for UI elements (subset of UI Toolkit USS properties)
 *
 * Length values accept:
 * - Numbers: treated as pixels (e.g., `100` = 100px)
 * - Strings: "100px", "50%", "auto"
 *
 * Color values accept:
 * - Hex: "#fff", "#ffffff", "#ffffffff" (with alpha)
 * - RGB: "rgb(255, 0, 0)", "rgba(255, 0, 0, 0.5)"
 * - Named: "red", "blue", "transparent", etc.
 */
/**
 * Something an element can draw: a Texture2D, Sprite, VectorImage or
 * RenderTexture proxy, or the texture an `fx` chain or `useTexture` hands back.
 *
 * Deliberately opaque. Code that holds one passes it to `backgroundImage`,
 * `<Image src>` or a particle emitter and never calls anything on it, so the
 * type says "a texture" without naming which C# class is behind it. That is
 * also why it is not `unknown`: `unknown` made every use a cast, and a cast at
 * every call site is a type that is not doing its job.
 *
 * Structurally the same as the `Texture` onejs-unity's `fx` declares, on
 * purpose, since neither package imports the other.
 */
export type Texture = object & { readonly __textureBrand?: never };

/**
 * A font text can draw with: the font asset a game's font loader hands back
 * (oj's `loadFont` and `useFont`), made from a TrueType or OpenType file.
 * Opaque for the reason `Texture` is: it is passed to `fontFamily`, never
 * called.
 */
export type Font = object & { readonly __fontBrand?: never };

export interface ViewStyle {
  // Layout: dimensions
  /** Width in pixels or percentage. Examples: 100, "100px", "50%", "auto" */
  width?: StyleLength;
  /** Height in pixels or percentage. Examples: 100, "100px", "50%", "auto" */
  height?: StyleLength;
  minWidth?: StyleLength;
  minHeight?: StyleLength;
  maxWidth?: StyleLength;
  maxHeight?: StyleLength;

  // Flexbox
  flexGrow?: number;
  flexShrink?: number;
  flexBasis?: StyleLength;
  flexDirection?: 'row' | 'row-reverse' | 'column' | 'column-reverse';
  flexWrap?: 'nowrap' | 'wrap' | 'wrap-reverse';
  alignItems?: 'flex-start' | 'flex-end' | 'center' | 'stretch';
  alignSelf?: 'auto' | 'flex-start' | 'flex-end' | 'center' | 'stretch';
  alignContent?: 'flex-start' | 'flex-end' | 'center' | 'stretch';
  justifyContent?: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly';

  // Positioning
  position?: 'relative' | 'absolute';
  top?: StyleLength;
  right?: StyleLength;
  bottom?: StyleLength;
  left?: StyleLength;

  // Margin & Padding (shorthand applies to all sides)
  /** Margin for all sides. Examples: 16, "16px", "5%" */
  margin?: StyleLength;
  marginTop?: StyleLength;
  marginRight?: StyleLength;
  marginBottom?: StyleLength;
  marginLeft?: StyleLength;

  /** Padding for all sides. Examples: 16, "16px", "5%" */
  padding?: StyleLength;
  paddingTop?: StyleLength;
  paddingRight?: StyleLength;
  paddingBottom?: StyleLength;
  paddingLeft?: StyleLength;

  // Background
  /** Background color. Examples: "#3498db", "rgba(0,0,0,0.5)", "red" */
  backgroundColor?: StyleColor;
  /**
   * Background image: accepts Texture2D, Sprite, VectorImage, RenderTexture,
   * or a GPU compute RenderTexture handle.
   *
   * @example
   * // Texture2D
   * const tex = loadImage("images/card-bg.png")
   * <View style={{ backgroundImage: tex }} />
   *
   * // Sprite from C#
   * const sprite = getSpriteFromCSharp()
   * <View style={{ backgroundImage: sprite }} />
   *
   * // GPU compute RenderTexture
   * const rt = compute.renderTexture({ width: 100, height: 100 })
   * <View style={{ backgroundImage: rt }} />
   */
  backgroundImage?: Texture | null;

  // Border
  /** Border color for all sides. Examples: "#ccc", "rgba(0,0,0,0.1)" */
  borderColor?: StyleColor;
  borderTopColor?: StyleColor;
  borderRightColor?: StyleColor;
  borderBottomColor?: StyleColor;
  borderLeftColor?: StyleColor;

  /** Border width for all sides (StyleFloat). Examples: 1, 2 */
  borderWidth?: number;
  borderTopWidth?: number;
  borderRightWidth?: number;
  borderBottomWidth?: number;
  borderLeftWidth?: number;

  /** Border radius for all corners. Examples: 8, "8px", "50%" */
  borderRadius?: StyleLength;
  borderTopLeftRadius?: StyleLength;
  borderTopRightRadius?: StyleLength;
  borderBottomLeftRadius?: StyleLength;
  borderBottomRightRadius?: StyleLength;

  // Display
  opacity?: number;
  overflow?: 'visible' | 'hidden';
  display?: 'flex' | 'none';
  visibility?: 'visible' | 'hidden';

  // Text
  /** Text color. Examples: "#333", "white" */
  color?: StyleColor;
  /** Font size in pixels. Examples: 16, "16px" */
  fontSize?: StyleLength;
  /** Text alignment. Note: Use USS class or stylesheet for -unity-font-style (italic/bold) */
  unityTextAlign?: 'upper-left' | 'upper-center' | 'upper-right' | 'middle-left' | 'middle-center' | 'middle-right' | 'lower-left' | 'lower-center' | 'lower-right';
  whiteSpace?: 'normal' | 'nowrap';

  // Typography
  /**
   * The font text draws with: one a game loaded (`loadFont`, `useFont`), not a
   * family's name, since no font is installed by name. Inherited, as on the
   * web, so a font on a container reaches every Text inside it.
   */
  fontFamily?: Font | null;
  /** C# Font object */
  unityFont?: any;
  /** C# FontDefinition object */
  unityFontDefinition?: any;
  /** Font style and weight */
  unityFontStyleAndWeight?: 'normal' | 'bold' | 'italic' | 'bold-and-italic';
  /** Spacing between characters */
  letterSpacing?: StyleLength;
  /** Spacing between words */
  wordSpacing?: StyleLength;
  /** Spacing between paragraphs */
  unityParagraphSpacing?: StyleLength;
  /** Text outline color */
  unityTextOutlineColor?: StyleColor;
  /** Text outline width (StyleFloat) */
  unityTextOutlineWidth?: number;
  /** How overflowing text is handled */
  textOverflow?: 'clip' | 'ellipsis';
  /** Position of text overflow indicator */
  unityTextOverflowPosition?: 'end' | 'start' | 'middle';

  // Background (additional)
  /** Tint color applied to the background image */
  unityBackgroundImageTintColor?: StyleColor;

  /**
   * Override the shader / material used to render the element. Accepts a
   * Unity `Material` (typical) or a `MaterialDefinition`; `null` clears the
   * inline override so the element falls back to the panel default.
   *
   * Typed loosely as `object | null` because the React layer has no reason
   * to pin the caller to a specific C# shape: the style parser constructs
   * a `StyleMaterialDefinition` at assignment time.
   */
  unityMaterial?: object | null;

  // Slicing
  /** 9-slice top inset */
  unitySliceTop?: number;
  /** 9-slice right inset */
  unitySliceRight?: number;
  /** 9-slice bottom inset */
  unitySliceBottom?: number;
  /** 9-slice left inset */
  unitySliceLeft?: number;
  /** Scale applied to 9-slice borders */
  unitySliceScale?: number;

  // Transform
  /**
   * Rotation transform.
   * - number: degrees (e.g., 45)
   * - string: with unit (e.g., "0.5turn", "1.57rad", "45deg", "50grad")
   * - C# Rotate struct: pass-through (auto-wrapped in StyleRotate)
   */
  rotate?: any;
  /**
   * Scale transform.
   * - number: uniform scale (e.g., 1.5)
   * - [x, y]: non-uniform scale (e.g., [1.5, 2])
   * - C# Scale struct: pass-through (auto-wrapped in StyleScale)
   */
  scale?: any;
  /**
   * Translation transform.
   * - [x, y]: numbers are px, strings parsed (e.g., [10, 20] or ["50%", 10])
   * - C# Translate struct: pass-through (auto-wrapped in StyleTranslate)
   */
  translate?: any;
  /**
   * Transform origin point.
   * - [x, y]: numbers are px, strings parsed (e.g., ["50%", "50%"])
   * - C# TransformOrigin struct: pass-through (auto-wrapped in StyleTransformOrigin)
   */
  transformOrigin?: any;

  // Filters, as USS writes them
  /** Unity 6.3+. Filter functions applied to the element: "blur(4px) grayscale(50%)", or "none" */
  filter?: string;
  /** Unity 6.6+. Filter functions applied to what is behind the element: "blur(8px)", or "none" */
  backdropFilter?: string;

  // Transition
  /** Delay before transitions start. Pass a C# StyleList. */
  transitionDelay?: any;
  /** Duration of transitions. Pass a C# StyleList. */
  transitionDuration?: any;
  /** Properties to transition. Pass a C# StyleList. */
  transitionProperty?: any;
  /** Timing functions for transitions. Pass a C# StyleList. */
  transitionTimingFunction?: any;

  // Other
  /** Overflow clipping box */
  unityOverflowClipBox?: 'padding-box' | 'content-box';
  /** Cursor style. Pass a C# Cursor struct. */
  cursor?: any;
}

// Event types

/**
 * What every handler receives, whatever the event: the bootstrap builds one
 * synthetic event per dispatch (`__makeSyntheticEvent` in
 * QuickJSBootstrap.js.txt) and copies the event's own fields onto it.
 *
 * `target` / `currentTarget` are raw C# handles, not `VisualElement` proxies.
 * Compare them against `ref.current?.__csHandle` to check element identity.
 * `preventDefault()` also stops the native UI Toolkit behaviour where the
 * bridge mirrors it (pointer, click, wheel, key and navigation events);
 * `stopPropagation()` stops the JS bubble only.
 */
export interface OneJSEvent {
  type: string;
  /** C# handle of the element the event happened on. */
  target: number;
  /** C# handle of the element whose handler is running. */
  currentTarget: number;
  defaultPrevented: boolean;
  propagationStopped: boolean;
  preventDefault(): void;
  stopPropagation(): void;
}

export interface PointerEventData extends OneJSEvent {
  /** Panel x, measured from the top left of the whole panel. */
  x: number;
  /** Panel y. */
  y: number;
  /**
   * x relative to the element the handler is on (`currentTarget`), so a
   * handler can hit test or normalise against its own box without reading
   * `worldBound` itself. Computed on first read from the element's bounds,
   * which costs one crossing; `x` and `y` are free.
   */
  localX: number;
  /** y relative to the element the handler is on. */
  localY: number;
  button: number;
  pointerId: number;
  /** @deprecated Never sent by the bridge yet: always undefined. */
  modifiers?: number;
}

/**
 * UI Toolkit's mouse events, which it raises from the primary pointer beside
 * the pointer events. onMouseOver, onMouseOut, onMouseDown, onMouseUp and
 * onMouseMove bubble; onMouseEnter and onMouseLeave reach only the element
 * entered or left. Prefer the pointer events, which also cover touch and pen.
 */
export interface MouseEventData extends OneJSEvent {
  /** Panel x. See PointerEventData. */
  x: number;
  y: number;
  /** x relative to the element the handler is on. */
  localX: number;
  localY: number;
  button: number;
  /** @deprecated Never sent by the bridge yet: always undefined. */
  modifiers?: number;
}

export interface WheelEventData extends OneJSEvent {
  deltaX: number;
  deltaY: number;
}

export interface KeyEventData extends OneJSEvent {
  keyCode: number;
  key: string;
  char: string;
  shift: boolean;
  ctrl: boolean;
  alt: boolean;
  meta: boolean;
}

export interface ChangeEventData<T = unknown> extends OneJSEvent {
  value: T;
}

/**
 * Focus and blur add no fields to the base: the C# bridge's `OnFocusIn` /
 * `OnFocusOut` dispatch an empty data object. `relatedTarget` is intentionally
 * absent, because the bridge never sends it.
 */
export type FocusEventData = OneJSEvent;

export interface GeometryEventData extends OneJSEvent {
  oldRect: { x: number; y: number; width: number; height: number };
  newRect: { x: number; y: number; width: number; height: number };
}

/**
 * Direction values dispatched by `NavigationMoveEvent`. Mirrors
 * `UnityEngine.UIElements.NavigationMoveEvent.Direction`, serialized to
 * lowercase strings by the C# bridge (see `QuickJSUIBridge.OnNavigationMove`
 * and `QuickJSBootstrap.__NAV_DIRECTION_NAMES`). `NavigationSubmitEvent` /
 * `NavigationCancelEvent` do not carry a direction: the field is only
 * populated for navigation-move.
 */
export type NavigationDirection =
  | 'none'
  | 'left'
  | 'up'
  | 'right'
  | 'down'
  | 'next'
  | 'previous';

export interface NavigationEventData extends OneJSEvent {
  direction?: NavigationDirection;
  modifiers?: number;
}

/**
 * A TextField's text changing as the user types, before onChange reports the
 * committed value. Bubbles.
 */
export interface InputEventData extends OneJSEvent {
  /** The text now. */
  value: string;
  /** The text before this edit. */
  previousValue: string;
}

/**
 * A USS transition running, starting, ending or being cancelled, one event per
 * property as in the DOM. Bubbles.
 */
export interface TransitionEventData extends OneJSEvent {
  /** The USS property name, such as "background-color". */
  propertyName: string;
  /** Seconds the transition had run, excluding any delay. */
  elapsedTime: number;
}

export type PointerEventHandler = (event: PointerEventData) => void;
export type MouseEventHandler = (event: MouseEventData) => void;
export type WheelEventHandler = (event: WheelEventData) => void;
export type KeyEventHandler = (event: KeyEventData) => void;
export type ChangeEventHandler<T = unknown> = (event: ChangeEventData<T>) => void;
export type FocusEventHandler = (event: FocusEventData) => void;
export type GeometryEventHandler = (event: GeometryEventData) => void;
export type NavigationEventHandler = (event: NavigationEventData) => void;
export type InputEventHandler = (event: InputEventData) => void;
export type TransitionEventHandler = (event: TransitionEventData) => void;

// Vector Drawing Types: Re-export from unity-types (CS.* namespace)
// These types are provided by the unity-types package and represent Unity's actual API

/** Unity Vector2: 2D point/vector. Use CS.UnityEngine.Vector2 at runtime. */
export type Vector2 = CS.UnityEngine.Vector2;

/** Unity Color: RGBA color. Use CS.UnityEngine.Color at runtime. */
export type Color = CS.UnityEngine.Color;

/** Unity Angle: Represents an angle with unit. Use CS.UnityEngine.UIElements.Angle at runtime. */
export type Angle = CS.UnityEngine.UIElements.Angle;

/** Unity ArcDirection: Direction for arc drawing. Use CS.UnityEngine.UIElements.ArcDirection at runtime. */
export type ArcDirection = CS.UnityEngine.UIElements.ArcDirection;

/** Unity Painter2D: Vector drawing API. Accessed via mgc.painter2D in generateVisualContent. */
export type Painter2D = CS.UnityEngine.UIElements.Painter2D;

/**
 * Unity MeshGenerationContext: Provides rendering context within generateVisualContent callback.
 *
 * Access painter2D for vector drawing, or use DrawText/DrawVectorImage for other content.
 *
 * @example
 * <View
 *     style={{ width: 200, height: 200 }}
 *     onGenerateVisualContent={(mgc) => {
 *         const p = mgc.painter2D
 *
 *         p.fillColor = new CS.UnityEngine.Color(0, 0.5, 1, 1)
 *         p.BeginPath()
 *         p.Arc(
 *             new CS.UnityEngine.Vector2(100, 100),
 *             80,
 *             CS.UnityEngine.UIElements.Angle.Degrees(0),
 *             CS.UnityEngine.UIElements.Angle.Degrees(360),
 *             CS.UnityEngine.UIElements.ArcDirection.Clockwise
 *         )
 *         p.Fill()
 *     }}
 * />
 */
export type MeshGenerationContext = CS.UnityEngine.UIElements.MeshGenerationContext;

/**
 * Callback type for generateVisualContent
 */
export type GenerateVisualContentCallback = (context: MeshGenerationContext) => void;

// Props every element takes, whichever renderer passes them. onejs-react's
// BaseProps adds React's key and children.
export interface ElementProps {
  style?: ViewStyle;
  className?: string;

  /**
   * Element name. Maps directly to `VisualElement.name` in Unity UI Toolkit.
   *
   * Useful for:
   * - **USS `#id` selectors**: a rule like `#my-panel { ... }` targets the
   *   element whose `name` is `my-panel` (analogous to a CSS ID selector).
   * - **Debugging**: the UI Toolkit Debugger window shows the name instead of
   *   the bare type (e.g. `VisualElement#my-panel`).
   *
   * Names need not be unique, but since `#` selectors match by name, prefer
   * unique names for elements you intend to select on. Removing the prop resets
   * the name to an empty string (Unity's default).
   */
  name?: string;

  // Click
  onClick?: PointerEventHandler;

  // Pointer events
  onPointerDown?: PointerEventHandler;
  onPointerUp?: PointerEventHandler;
  onPointerMove?: PointerEventHandler;
  onPointerEnter?: PointerEventHandler;
  onPointerLeave?: PointerEventHandler;
  onPointerCancel?: PointerEventHandler;
  onPointerCapture?: PointerEventHandler;
  onPointerCaptureOut?: PointerEventHandler;

  // Mouse events (primary pointer only; see MouseEventData)
  onMouseDown?: MouseEventHandler;
  onMouseUp?: MouseEventHandler;
  onMouseMove?: MouseEventHandler;
  onMouseEnter?: MouseEventHandler;
  onMouseLeave?: MouseEventHandler;
  onMouseOver?: MouseEventHandler;
  onMouseOut?: MouseEventHandler;
  onWheel?: WheelEventHandler;

  // Focus events
  onFocus?: FocusEventHandler;
  onBlur?: FocusEventHandler;
  onFocusIn?: FocusEventHandler;
  onFocusOut?: FocusEventHandler;

  // Keyboard events
  onKeyDown?: KeyEventHandler;
  onKeyUp?: KeyEventHandler;

  // Input events
  onInput?: InputEventHandler;

  // Geometry events
  onGeometryChanged?: GeometryEventHandler;

  // Navigation events
  onNavigationMove?: NavigationEventHandler;
  onNavigationSubmit?: NavigationEventHandler;
  onNavigationCancel?: NavigationEventHandler;

  // Transition events
  onTransitionRun?: TransitionEventHandler;
  onTransitionStart?: TransitionEventHandler;
  onTransitionEnd?: TransitionEventHandler;
  onTransitionCancel?: TransitionEventHandler;

  // Picking mode: controls whether the element receives pointer events
  /**
   * Controls whether this element is pickable by pointer events.
   * - "Position" (default): Element receives pointer events based on its rectangle
   * - "Ignore": Element is transparent to pointer events (clicks pass through)
   */
  pickingMode?: 'Position' | 'Ignore';

  // Focus
  /**
   * Whether this element can receive focus.
   * Maps directly to `VisualElement.focusable` in Unity UI Toolkit.
   *
   * Default is element-specific (e.g. Button is focusable by default, View is not).
   * Setting this to `true` makes the element a focus target for keyboard/gamepad
   * navigation and enables `NavigationMoveEvent`/`NavigationSubmitEvent` routing.
   */
  focusable?: boolean;

  // Enabled state
  /**
   * Whether this element is disabled. When `true`, the reconciler calls
   * `VisualElement.SetEnabled(false)` on the underlying C# element, which
   * applies the `:disabled` USS pseudo-class, blocks pointer events, and
   * prevents the element and its descendants from receiving focus.
   *
   * Removing the prop (or setting it to `false`) restores the element to
   * `SetEnabled(true)`. Every VisualElement starts enabled by default.
   */
  disabled?: boolean;

  // Vector drawing
  /**
   * Callback for custom vector drawing via Unity's generateVisualContent.
   * Called when the element needs to repaint its visual content.
   *
   * Use element.MarkDirtyRepaint() to trigger a repaint when your drawing state changes.
   *
   * @example
   * <View
   *     style={{ width: 200, height: 200 }}
   *     onGenerateVisualContent={(mgc) => {
   *         const p = mgc.painter2D
   *         const Angle = CS.UnityEngine.UIElements.Angle
   *
   *         p.fillColor = new CS.UnityEngine.Color(0, 0.5, 1, 1)
   *         p.BeginPath()
   *         p.Arc(
   *             new CS.UnityEngine.Vector2(100, 100),
   *             80,
   *             Angle.Degrees(0),
   *             Angle.Degrees(360),
   *             CS.UnityEngine.UIElements.ArcDirection.Clockwise
   *         )
   *         p.Fill()
   *     }}
   * />
   */
  onGenerateVisualContent?: GenerateVisualContentCallback;
}

/**
 * Minimal container type for render() function.
 * Accepts any Unity VisualElement (CS.UnityEngine.UIElements.VisualElement)
 * or the detailed VisualElement interface below.
 */
export interface RenderContainer {
  __csHandle: number;
  __csType: string;
}

// VisualElement: base type for all UI Toolkit elements
// This is the C# VisualElement exposed to JS via refs
// Note: This interface represents the JS-side view of Unity's VisualElement
export interface VisualElement extends RenderContainer {
  style: Record<string, unknown>;
  name: string;
  visible: boolean;
  enabledSelf: boolean;
  enabledInHierarchy: boolean;
  SetEnabled: (value: boolean) => void;

  // Text content (for TextElement-derived types)
  text?: string;

  // Label (for labeled controls like Toggle)
  label?: string;

  // Value (for input controls)
  value?: unknown;

  // Hierarchy
  Add: (child: VisualElement) => void;
  Insert: (index: number, child: VisualElement) => void;
  Remove: (child: VisualElement) => void;
  RemoveAt: (index: number) => void;
  RemoveFromHierarchy: () => void;
  Clear: () => void;
  IndexOf: (child: VisualElement) => number;
  ElementAt: (index: number) => VisualElement;
  childCount: number;
  parent: VisualElement | null;

  // Classes
  AddToClassList: (className: string) => void;
  RemoveFromClassList: (className: string) => void;
  ClearClassList: () => void;
  ClassListContains: (className: string) => boolean;

  // Focus
  Focus: () => void;
  Blur: () => void;
  focusable: boolean;

  // Layout
  MarkDirtyRepaint: () => void;
  /** Element bounds in panel space (Unity's VisualElement.worldBound). */
  worldBound: { x: number; y: number; width: number; height: number };
  /** Element bounds in local space (Unity's VisualElement.localBound). */
  localBound: { x: number; y: number; width: number; height: number };

  // Vector drawing
  /**
   * Callback delegate for custom visual content generation.
   * Can be used via ref for raw access to Unity's generateVisualContent.
   *
   * @example
   * useEffect(() => {
   *     const ve = ref.current
   *     const draw = (mgc) => { ... }
   *     ve.generateVisualContent += draw
   *     return () => { ve.generateVisualContent -= draw }
   * }, [])
   */
  generateVisualContent: {
    (callback: GenerateVisualContentCallback): void;
  } & {
    // Delegate operators (C# interop)
    '+='?: (callback: GenerateVisualContentCallback) => void;
    '-='?: (callback: GenerateVisualContentCallback) => void;
  };
}

// Specific element types for better ref typing
export interface TextElement extends VisualElement {
  text: string;
}

export interface LabelElement extends TextElement {}

export interface ButtonElement extends TextElement {}

export interface TextFieldElement extends VisualElement {
  value: string;
  text: string;
  isReadOnly: boolean;
  isPasswordField: boolean;
  maxLength: number;
  SelectAll: () => void;
}

export interface ToggleElement extends VisualElement {
  value: boolean;
  text: string;
}

export interface SliderElement extends VisualElement {
  value: number;
  lowValue: number;
  highValue: number;
}

export interface ScrollViewElement extends VisualElement {
  scrollOffset: { x: number; y: number };
  ScrollTo: (child: VisualElement) => void;
}

export interface ImageElement extends VisualElement {
  image: any;
  sprite: any;
  vectorImage: any;
  scaleMode: number;
  tintColor: any;
  sourceRect: any;
  uv: any;
}

export interface FrostedGlassElement extends VisualElement {
  blurRadius: number;
  tintColor: any;
}

// One node of a TreeView's data. Trees are plain nested objects; the wrapper
// flattens them and keeps the data JS-side (see treeview.ts).
export interface TreeViewItem<T = unknown> {
  // Stable id, unique across the whole tree. Optional: omitted ids are
  // auto-assigned, but provide them when selection or expansion state should
  // survive data updates.
  id?: number;
  data: T;
  children?: TreeViewItem<T>[];
}
