---
name: manim-animations
description: Create 3Blue1Brown-style mathematical, algorithmic, and technical explainer animations using Manim (Python). Use when the user asks for math visualizations, equations, geometric proofs, or Manim scenes.
---

# Manim Animations (3b1b/manim)

Create programmatic mathematical and technical animations using Manim Community Edition.

## Prerequisites
Manim is an optional heavy dependency. If not installed:
```bash
pip install manim
```
(Requires `ffmpeg` and `cairo`/`pango` — on macOS: `brew install cairo pango pkg-config`).

## Workflow
1. Write a Python scene subclassing `Scene` (or `MovingCameraScene` / `ThreeDScene`).
2. For 9:16 vertical shorts, configure resolution: `-r 1080,1920` or `config.pixel_width = 1080; config.pixel_height = 1920`.
3. Render preview: `manim -pql scene.py SceneName` (low quality) or `-pqh` (high quality).
4. Composite into Remotion or mix with `tools/gen_voice.py` and `tools/mix_sfx.py`.
