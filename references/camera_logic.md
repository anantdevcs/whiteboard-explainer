# Infinite Canvas Camera Logic

To simulate a live-sketched whiteboard, use a central `cameraX`, `cameraY`, and `cameraScale` to transform the entire drawing group.

## Implementation Pattern

```tsx
const cameraX = interpolate(
  frame,
  [t(startWord), t(midWord), t(endWord)],
  [coordX1, coordX2, coordX3],
  { easing: Easing.inOut(Easing.quad), extrapolateRight: "clamp" }
);

const cameraScale = interpolate(
  frame,
  [t(startWord), t(midWord), t(endWord)],
  [1.8, 1.8, 1],
  { easing: Easing.inOut(Easing.quad), extrapolateRight: "clamp" }
);

// Wrapper for the SVG content
<div
  style={{
    width: "100%",
    height: "100%",
    transform: `scale(${cameraScale}) translate(${width / 2 / cameraScale - cameraX}px, ${height / 2 / cameraScale - cameraY}px)`,
    transformOrigin: "0 0",
  }}
>
  <svg viewBox="0 0 800 400">...</svg>
</div>
```

## Best Practices

1.  **Sync with Audio**: Always use `t(wordIndex)` from the generated timestamps to trigger camera moves.
2.  **Smoothing**: Use `Easing.inOut(Easing.quad)` for natural, cinematic motion.
3.  **Center Focus**: Calculate `cameraX` and `cameraY` based on the center of the visual cluster currently being discussed.
