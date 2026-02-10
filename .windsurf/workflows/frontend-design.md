---
description: Frontend design rules and conventions for Cubo Recap platform
---

# Frontend Design Rules — Cubo Recap

## Color System
- **Dark-first**: The app is always in dark mode. No light mode toggle.
- **Background**: Deep slate-blue (`oklch(0.13 0.01 260)`)
- **Cards**: Slightly lighter (`oklch(0.17 0.01 260)`) with `border-border/50`
- **Primary accent**: Blue-violet (`oklch(0.7 0.18 250)`) — used for links, active states, progress
- **Success**: Green (`oklch(0.7 0.2 155)`) — used for completed states, correct answers
- **Destructive**: Red-orange (`oklch(0.65 0.22 25)`) — errors, wrong answers, blocked states
- **Accent (secondary)**: Teal-green (`oklch(0.55 0.2 160)`) — secondary highlights
- **Amber/Gold**: Use `amber-500` tones ONLY for Bitcoin-specific branding elements (₿ icon, gold coins)
- **Text**: `foreground` for headings, `muted-foreground` for body, `muted-foreground/50` for tertiary

## Typography
- Use Geist Sans (variable `--font-geist-sans`) for all UI text
- Use Geist Mono (variable `--font-geist-mono`) for code blocks and technical values
- Heading sizes: `text-2xl` to `text-3xl` for page titles, `text-xl` for section titles, `text-base` for subsection
- Body text: `text-sm leading-relaxed text-muted-foreground`
- Labels: `text-[10px]` or `text-xs` uppercase tracking-wider

## Component Conventions
- All interactive components are `"use client"` and live in `src/components/recap-kit/`
- Layout components live in `src/components/layout/`
- Every recap-kit component accepts an optional `className?: string` prop
- Use `cn()` from `@/lib/utils` for conditional class merging
- Use Framer Motion for all animations (enter/exit, hover, state changes)
- Use Lucide React for icons — avoid Material Symbols
- Use shadcn/ui primitives (`Badge`, `Separator`, etc.) where appropriate

## Interactive Patterns
- **Simulators**: State-driven with `useState`. Show a "terminal" or status area for feedback.
- **Sliders/Timelines**: Use native `<input type="range">` styled with Tailwind, update visuals reactively.
- **Comparison Cards**: Grid layout, each card with a subtle colored border accent matching its theme.
- **Quizzes**: Block progression until answered. Shake on wrong, confetti on correct.
- **FlashCards**: 3D flip with Framer Motion rotateY.
- **Code Playgrounds**: Inline slot dropdowns within monospace template text.

## Spacing & Layout
- Max content width: `max-w-3xl` for reading layouts, `max-w-5xl` for wider interactive sections
- Section spacing: `space-y-16` or `space-y-24` between major sections
- Card padding: `p-5` to `p-6`
- Border radius: `rounded-xl` for cards, `rounded-lg` for buttons/inputs
- Borders: Always `border-border/50` (subtle) or `border-{color}/30` for themed accents

## Animation Guidelines
- Enter animations: `opacity: 0 → 1`, `y: 20-40 → 0`, duration `0.4-0.6s`
- Use `useInView` with `once: true` for scroll-triggered reveals
- State transitions: `0.2-0.3s` duration
- Hover: Subtle border color shifts and opacity changes, never dramatic transforms
- Confetti: Only on quiz completion, via `VictoryConfetti` component

## File Naming
- Components: PascalCase (e.g., `CrusoeSimulator.tsx`)
- Utilities: camelCase (e.g., `gamification.ts`)
- Pages: `page.tsx` inside route folders
- Masterclass slugs: kebab-case matching `masterclass-docs/` filenames
