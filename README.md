<div align="center">

# Aarambhi Reel Engine

**Programmatic, AI-assisted vertical video generation pipeline for `@the_aarambhi`'s 15-Day Backend Development Series.**

[![Remotion](https://img.shields.io/badge/Remotion-v4-0B84F3?style=for-the-badge&logo=react&logoColor=white)](https://www.remotion.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Claude Code](https://img.shields.io/badge/Claude_Code-CLI-D97757?style=for-the-badge&logo=anthropic&logoColor=white)](https://docs.anthropic.com/)
[![Instagram](https://img.shields.io/badge/Series-@the__aarambhi-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/the_aarambhi)
[![License: MIT](https://img.shields.io/badge/License-MIT-success?style=for-the-badge)](LICENSE)

<br />

[Architecture](#architecture) • [Quick Start](#quick-start) • [15-Day Series Tracker](#15-day-series-tracker) • [Reusable Config](#how-to-add-day-2--day-15) • [Author](#author)

</div>

---

> [!TIP]
> **Why build this instead of using Canva/CapCut?**  
> Editing 15 technical reels manually takes hours. This engine separates **content (`src/data.ts`)** from **motion design (`src/BackendSeries/`)**—letting you generate crisp `1080×1920` (30fps) MP4 reels with zero watermarks and lightweight CPU-friendly rendering.

---

## Architecture

GitHub natively renders the Mermaid flowchart below—showing how a prompt turns into a production-ready Instagram Reel:

```mermaid
flowchart LR
    A[Prompt / Script] --> B[Claude Code CLI]
    B --> C[src/data.ts<br/>Content & Timings]
    C --> D[Remotion Engine<br/>6 Modular Scenes]
    D --> E[1080×1920 MP4<br/>out/dayX.mp4]

    style A fill:#0B0F19,stroke:#00F0FF,stroke-width:2px,color:#fff
    style B fill:#0B0F19,stroke:#8B5CF6,stroke-width:2px,color:#fff
    style C fill:#0B0F19,stroke:#00F0FF,stroke-width:2px,color:#fff
    style D fill:#0B0F19,stroke:#8B5CF6,stroke-width:2px,color:#fff
    style E fill:#0B0F19,stroke:#00F0FF,stroke-width:2px,color:#fff
