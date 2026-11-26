# onejs-elements

UI Toolkit elements for OneJS renderers. It creates elements, applies props,
styles, classes and events, and keeps children in order. Nothing in it knows a
renderer: [onejs-react](https://github.com/Singtaa/onejs-react) hands its
operations to React's reconciler, and
[onejs-svelte](https://github.com/Singtaa/onejs-svelte) drives the same
operations from Svelte. App code does not import it.

## Files

| File | Purpose |
|------|---------|
| `src/host-config.ts` | The element operations in react-reconciler's host config shape (`createInstance`, `commitUpdate`, `appendChild`, `insertBefore`, `removeChild`, ...), the event prop table, `registerElement`, the portal layer |
| `src/types.ts` | Element types: styles (`ViewStyle`), event data, `ElementProps`, the JS view of the C# elements, the CS drawing aliases, `TreeViewItem` |
| `src/style-parser.ts` | Converts style values (`"100px"`, `"#ff0000"`, enums) to the plain data `StyleBridge` reads |
| `src/shader-props.ts` | The shader elements' props (program, uniforms, textures, resolution, `pixelated`, `pixelRatio`), shared by the elements and by passes; lent textures |
| `src/class-names.ts` | `escapeClassName`: a Tailwind class name as USS can hold it, matching onejs-unity's generator |
| `src/treeview.ts` | TreeView data flattening |
| `src/color.ts` | `toRGBA` and the colour names OneJS takes |
| `src/testing/` | Mock UI Toolkit classes and `installMockRuntime()`, for testing a renderer in Node with vitest (`globals: true`) |

Each file is its own entry point (`onejs-elements/host-config`, ...); the
exports map in `package.json` is the contract.

These files moved here from onejs-react 0.4.6 unchanged in behaviour: built
against either, a React app's unmangled bundle is byte for byte the same.

## Testing

```bash
npm test          # vitest: the element operations with no renderer around them
npm run typecheck
npm run lint
```

onejs-react's suite covers the same operations through React.

## Releasing

Bump `package.json`, push `main`, wait for CI, then push a tag `v<version>`:
`.github/workflows/publish.yml` runs CI on Ubuntu, Windows and macOS for the
tagged commit and publishes only when all three pass, through npm trusted
publishing, so no token exists anywhere. 0.1.0 was published by hand, because
npm attaches a trusted publisher only to a package that already exists.
