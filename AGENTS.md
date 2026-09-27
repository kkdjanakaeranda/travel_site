# Travel Platform Engineering & Agent Guide

This repository contains a production-quality modern travel and tourism website built with React, Vite, TypeScript, Tailwind CSS, Lucide React, and Framer Motion.

## Available Subagents
- `travel-ui-specialist`: Expert frontend UI/UX engineer for responsive layouts, Tailwind tokens, animations, and accessibility.
- `travel-data-architect`: Domain architect for TypeScript interfaces, mock services, filtering engines, and backend decoupling.
- `travel-qa-verifier`: Specialized QA engineer for typecheck, linting, route auditing, responsiveness, and booking math verification.

## Architecture Rules
1. Never import mock data directly into UI components; always query via `src/services/` (e.g. `tourService.ts`).
2. Adhere strictly to the color palette tokens: Primary Deep Emerald (`#0F766E`), Secondary Ocean Blue (`#0284C7`), Accent Warm Amber (`#F59E0B`), Background (`#F8FAFC`), Text (`#334155`).
3. All interactive elements must support keyboard focus and mobile touch target standards (>= 44px).
4. All images must provide graceful fallback placeholders on network failure.
5. All forms must use React Hook Form with Zod schemas.
