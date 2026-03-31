# NeuroFlow AI ✨

**Ship faster. Automate smarter.** A futuristic SaaS landing experience for developers—AI workflows, documentation, and a polished product story in one high-impact page.

---

## 🛠 Tech Stack

<p align="left">
  <a href="https://nextjs.org/" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" /></a>
  <a href="https://www.typescriptlang.org/" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" /></a>
  <a href="https://tailwindcss.com/" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" /></a>
  <a href="https://www.framer.com/motion/" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" /></a>
</p>

Also in use: **React 19**, **shadcn/ui** (Radix), **Lucide** icons, and **Vercel Analytics**.

---

## ✨ Key Features

| Feature | Description |
|--------|-------------|
| 📱 **Responsive design** | Mobile-first layout with a collapsible navigation and touch-friendly controls |
| 🌑 **Dark, futuristic UI** | Deep navy palette, neon accents, and glass-style surfaces aligned to a single design system |
| 🎬 **Smooth animations** | Framer Motion for scroll-aware and entrance animations without sacrificing clarity |
| ⚡ **Performance-minded** | Lazy-loaded sections, prioritized hero imagery, and static generation where it fits |
| ♿ **Accessible patterns** | Semantic landmarks, keyboard-friendly mobile menu behavior, and focus management |
| 🧩 **Modular components** | Reusable landing sections and UI primitives for easy iteration |

---

## 📊 Performance

Production builds are tuned for real-world speed and user experience. On optimized deployments, this project targets **Lighthouse scores of 70+**, with attention to **Core Web Vitals**—including **LCP** (largest contentful paint), **INP** (interaction to next paint), and **CLS** (cumulative layout shift). Run `npm run build && npm run start` and audit with Chrome DevTools or Lighthouse for your environment.

---

## 🚀 Installation

### Prerequisites

- **Node.js** 18+ (20+ recommended)
- **npm** (or **pnpm** / **yarn** if you prefer)

### Steps

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd "NeuroFlow AI"
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open the app** in your browser at [http://localhost:3000](http://localhost:3000).

### Other scripts

| Command | Purpose |
|--------|---------|
| `npm run build` | Production build |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint |

---

## 🏗 Architecture

This project uses the **Next.js App Router** (`app/`) with **React Server Components** by default and **client components** where interactivity is required (e.g. motion, menus).

| Path | Role |
|------|------|
| `app/` | Routes, `layout.tsx`, global styles (`globals.css`), and the home page (`page.tsx`) |
| `app/layout.tsx` | Root layout, fonts, metadata, analytics |
| `app/page.tsx` | Landing composition: header, hero, lazy-loaded sections, footer |
| `components/landing/` | Page sections: hero, features, dashboard preview, pricing, footer, header |
| `components/ui/` | shadcn-style primitives (buttons, dialogs, sidebar, etc.) |
| `components/theme-provider.tsx` | Theme wiring (e.g. next-themes) when used |
| `lib/` | Shared utilities (e.g. `cn` for class names) |
| `hooks/` | Reusable React hooks |
| `public/` | Static assets (icons, images, placeholders) |

Data and UI are kept **modular**: each landing block can evolve independently while sharing tokens and utilities from `globals.css` and Tailwind.

---

## 📬 Contact

Questions, collaborations, or feedback? Reach out on LinkedIn:

- **LinkedIn:** [Beshoy Mokhtar]()

---

<p align="center">
  Built with 💚 for developers who move fast and ship with confidence.
</p>
