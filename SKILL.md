---
name: whiteboard-explainer
description: "Generates synchronized whiteboard explainer videos from SVG and voiceover text using Remotion and Inworld TTS. Use when a user needs to turn a diagram or concept into a cinematic, hand-drawn animation with live narration."
---

# Whiteboard Explainer Skill

This skill automates the creation of high-fidelity, hand-drawn whiteboard explainer videos.

## Prerequisites

- **Inworld API Key**: Must be available in `.env` as `INWORLD_API_KEY`.
- **Packages**: `remotion`, `@remotion/cli`, `@remotion/google-fonts`, `@remotion/transitions`, `axios`, `dotenv`.

## Workflow

1.  **Generate TTS**: Use `scripts/generate_tts.mjs` with the provided voiceover text. This outputs `public/voiceover.mp3` and `public/timestamps.json`.
2.  **Scaffold Remotion**: Copy `assets/template/` files to the project root.
3.  **Generate `FunnelVideo.tsx`**:
    -   Parse the user's SVG for `<path>`, `<text>`, and `<rect>` elements.
    -   Use `SketchyPath` and `HandDrawnText` components from `references/components.tsx`.
    -   Sync animations using the `t(wordIndex)` helper derived from `timestamps.json`.
    -   Implement the cinematic camera (infinite canvas) to navigate between major visual clusters.
4.  **Render**: Run `npm run render`.

## Bundled Resources

- **`scripts/generate_tts.mjs`**: Handles Inworld TTS generation with word-level timestamps.
- **`references/components.tsx`**: Implementation of the "Sketchy" and "Hand-Drawn" React components.
- **`references/camera_logic.md`**: Guide for implementing smooth infinite-canvas navigation.
- **`assets/template/`**: Boilerplate for a Remotion project.

## Camera Navigation Guide

See `references/camera_logic.md` for details on how to map narrative milestones to camera coordinates.
