# Acdyon Challenge Decisions (Pavan Portfolio)
**Track**: Part 2 — The Premium Home Page
**Product**: Personal Developer Portfolio (Pavan Kumar M)

## 1. Why this design/tech strategy over the obvious alternative you rejected?
I chose **Vite + React + Tailwind CSS (v4)** over a standard template like a Jekyll theme or an over-engineered Next.js boilerplate.
- **Why rejected Next.js**: A personal developer portfolio is effectively a static business card. SSR and complex routing paradigms just add unnecessary weight. A statically built Vite SPA is blazing fast and deploys instantly anywhere.
- **Why rejected Tailwind defaults**: To perfectly mirror the sleek, dark, neon-hacker aesthetic requested, I discarded default Tailwind blue/gray palettes and implemented a strict `@theme` configuration using CSS variables (`--theme-canvas` as deep `#0a0a0a`, and `--theme-accent` as neon green `#22c55e`). 

## 2. One trade-off you made under the time limit, and what you'd do with a real week.
**The Trade-off**: The glassmorphic floating dock at the bottom is statically positioned and contains hardcoded, non-functional links.
**With a real week**: I would add interactive routing or smooth-scroll anchoring to each icon in the dock. The "Terminal" button would open an interactive `react-terminal` component where recruiters could type commands (e.g., `cat resume.txt` or `ls projects`) to navigate the portfolio interactively.

## 3. Where did you use AI tools, and what did you personally verify or change afterward?
AI was used to:
1. **Analyze the reference screenshot**: Extract the core color palette, grid layout design, and typography metrics to scaffold the `index.css` variables.
2. **Translate the layout**: Build the `Hero.tsx` and `Projects.tsx` structures from visual reference.

**What was verified and changed**:
- I manually built the complex `linear-gradient` background grid in `index.css` to ensure the scale matched the exact proportions of the screenshot.
- I custom-crafted the "Glowing Orb" effect in the bottom right corner using pure CSS (`radial-gradient` and `filter: blur()`) to avoid heavy Canvas or SVG rendering costs.
- I fixed icon-library import mismatches manually, ensuring standard icons like `FileCode` and `MessageSquare` substituted smoothly for any missing brand icons while retaining the minimalist look.
