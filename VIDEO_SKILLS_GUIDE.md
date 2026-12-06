# Video Skills & Automation Guide

Complete reference for all video-editing, animation, and script-polishing skills configured in `faceless-channel` (`.agents/skills/`).

---

## 1. Core `faceless-channel` Production Tracks (Built-in)

| Skill | Trigger / Use Case | Output Location |
|---|---|---|
| `make-short` | 100% TSX Remotion vertical short (~40s) | `shorts/short-N-<niche>/` |
| `make-vox` | Vox-style layered paper-collage short | `vox-shorts/vox-N-<topic>/` |
| `make-ai-short` | Generative video-model short (locked character) | `ai-shorts/<series>/` |
| `vidtsx-2d-generator` | 2D TSX motion graphics & crash-safe Remotion rules | `remotion/src/shots/` |
| `suggest-sfx` | Library-first SFX plan + ElevenLabs SFX + ducked mix | `sfx-plan.json` |

---

## 2. Reference Analysis & Script Polish

| Skill | Source Repo | What It Does |
|---|---|---|
| `rea-video` | [JuneYaooo/rea-video](https://github.com/JuneYaooo/rea-video) | Breaks any reference video down shot-by-shot (colors, fonts, pacing, transitions) so you can remake it. |
| `reelmimic` | [edenfunf/reelmimic](https://github.com/edenfunf/reelmimic) | Clones a reference reel's editing style, captions, and visual structure (`/video-clone`). |
| `humanizer` | [blader/humanizer](https://github.com/blader/humanizer) | Strips AI writing tells out of narration scripts before voice generation. |

---

## 3. Stylized Code-Made & Generative Animation Engines

| Skill | Source Repo | What It Does |
|---|---|---|
| `lemo-opuscar` | [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 66+ code-made animation styles (blueprint, crayon picture book, 1920s newsreel, stickman, assembly line, micro game frenzy). |
| `anidoodle` | [alexgreensh/anidoodle](https://github.com/alexgreensh/anidoodle) | Hand-drawn, marker comic, cut paper, collage, charcoal, and storybook pencil animations. |
| `huashu-art-motion` | [alchaincyf/huashu-art-motion](https://github.com/alchaincyf/huashu-art-motion) | Character-driven storytelling animations with expressive shadows and motion. |
| `vox-director` | [alisa0808/vox-director](https://github.com/alisa0808/vox-director) | Vox-style documentary & paper-cutout explainer direction. |
| `brag` | [latent-spaces/brag](https://github.com/latent-spaces/brag) | Turns a software project or product into a 20-second launch video. |
| `manim-animations` | [3b1b/manim](https://github.com/3b1b/manim) | 3Blue1Brown-style mathematical, algorithmic, and geometric animations. |
| `remotion-create` | [remotion-dev/skills](https://github.com/remotion-dev/skills) | Official Remotion project scaffolding and starter templates. |
| `remotion-best-practices` | [remotion-dev/skills](https://github.com/remotion-dev/skills) | Official Remotion performance, rendering, and composition best practices. |
| `hyperframes` | `npx hyperframes skills update` | Turns plain HTML/CSS into finished rendered video. |

> [!NOTE]
> **Storytelling Animations (Google Drive):** The 7 storytelling animation styles from [the shared Google Drive folder](https://drive.google.com/drive/folders/1yQGjPJYCUqKh_9SYBAgmNMYtHyyzX2Ws?usp=sharing) require browser login to download manually if you want to drop them into `.agents/skills/`.

---

## 4. System & Optional Heavy Dependencies

Already installed on this machine:
- `ffmpeg` (`/opt/homebrew/bin/ffmpeg`)
- `yt-dlp` (`/opt/homebrew/bin/yt-dlp`)
- `node` / `npx`
- `gh` (GitHub CLI)

Optional heavy dependencies (install only when you use those specific workflows):
- **Whisper** (for transcribing raw footage / reference videos):
  ```bash
  pip install openai-whisper
  ```
- **Manim** (for `manim-animations`):
  ```bash
  brew install cairo pango pkg-config
  pip install manim
  ```
