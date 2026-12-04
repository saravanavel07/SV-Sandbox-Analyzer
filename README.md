# SV Sandbox Analyzer

<p align="center">
  <img src="assets/readme-hero.svg" alt="SV Sandbox Analyzer — animated version of the original triangle brand mark with a live particle field" width="100%" />
</p>

<p align="center">
  <strong>An AI experimentation workspace for model benchmarking, quantization, and multi-agent workflows.</strong>
</p>

<p align="center">
  <a href="https://www.typescriptlang.org/"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" alt="TypeScript original logo" width="144" height="144" /></a>
</p>

<p align="center">
  <strong>PRIMARY STACK</strong><br />
  <img src="https://img.shields.io/badge/TypeScript-97.8%25-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 97.8 percent" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 6" />
  <img src="https://img.shields.io/badge/Express-4-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express 4" />
</p>

> **About the live motion:** The animated hero artwork is an SVG preview, and the running app has its own live particle canvas and interface animations. GitHub may render SVG animation differently across browsers; the artwork still has a static fallback. To experience the app's full motion, run it locally using the steps below.

## Overview

SV Sandbox Analyzer is a single-page workspace for exploring AI workloads across hardware, model variants, quantization modes, and prompt optimization strategies. It brings experiment tracking, benchmark simulations, agent workflows, analytics, and report generation together in one dashboard.

## Highlights

- **Model benchmarking:** Compare configurations and review simulated throughput, latency, VRAM efficiency, and cost.
- **Quantization exploration:** Inspect trade-offs including FP16, INT8, and INT4 AWQ.
- **Multi-agent orchestration:** Explore a DAG-style workflow for research, synthesis, evaluation, and safety review.
- **Interactive workspace:** Use dashboard, notebook, analytics, and export-ready report views.
- **AI assistant:** Get workflow-aware optimization guidance. Gemini-backed requests require an API key.
- **Live visual effects:** The app includes drifting particles, connected molecular nodes, orbiting details, ambient color glows, and animated interface accents. The decorative canvas does not block dashboard interactions.

## Live Motion & Particle Effects

The dashboard's live animation is implemented in the application, not by Markdown. When the app is running, its particle canvas and interface effects include:

- Floating molecular nodes, twinkling stars, and subtle space dust.
- Softly glowing bonds between nearby moving nodes.
- Orbit rings and small orbiting electron details.
- Pulsing nodes, shifting ambient gradients, and blurred color glows.
- Animated scanline, gradient borders, shimmer accents, and a scrolling telemetry ticker.

The README hero uses the project's original triangle-shaped brand mark as its visual motif, with a lightweight animated particle field. If your Markdown viewer does not animate SVGs, use the local app for the complete live-motion experience.

## Tech Stack

### Languages

<p align="center">
  <a href="https://www.typescriptlang.org/"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" alt="TypeScript original logo" width="112" height="112" /></a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://www.w3.org/Style/CSS/"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" alt="CSS3 original logo" width="80" height="80" /></a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://html.spec.whatwg.org/"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" alt="HTML5 original logo" width="80" height="80" /></a>
</p>

<p align="center">
  <strong>TypeScript 97.8%</strong> &nbsp; · &nbsp; CSS 2.0% &nbsp; · &nbsp; HTML 0.2%
</p>

### Application libraries and tools

- React 19 and TypeScript
- Vite 6 and Tailwind CSS 4
- Express.js
- Recharts
- Google GenAI SDK
- Lucide React icons
- Motion and Canvas Confetti

See [TECH-STACK.md](TECH-STACK.md) for the language logo details.

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm or Bun
- Optional: a Google Gemini API key for assistant-enabled backend requests

### Install dependencies

```bash
npm install
```

Or with Bun:

```bash
bun install
```

### Start in development mode

```bash
npm run dev
```

The Express server runs the app with Vite.

### Build and run

```bash
npm run build
npm start
```

## Environment Configuration

To enable Gemini-backed AI responses, add a `.env` file in the project root:

```env
GEMINI_API_KEY=your_api_key_here
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development environment |
| `npm run build` | Build the frontend and server bundle |
| `npm start` | Run the production build |
| `npm run clean` | Remove generated build artifacts |
| `npm run lint` | Run TypeScript validation |

## Project Structure

```text
.
├── assets/
│   └── readme-hero.svg
├── index.html
├── package.json
├── server.ts
├── TECH-STACK.md
└── src/
    ├── App.tsx
    ├── index.css
    ├── components/
    │   ├── Header.tsx
    │   ├── Sidebar.tsx
    │   ├── LiveTelemetryBar.tsx
    │   ├── SpaceMoleculeCanvas.tsx
    │   └── tabs/
    └── data/
```

## Use Cases

- AI product demonstrations
- Inference optimization workshops
- LLM hardware benchmarking previews
- Enterprise AI experimentation dashboards
- Model performance presentations

## License

This project is provided as-is for experimentation and demo use.

---

Built for exploring how AI systems can be measured, optimized, and presented in a premium sandbox experience.
