<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Agent Guide

## Project context

This repository is a personal portfolio built with Next.js, React, CSS, and a focus on polished, responsive presentation. Use the existing project structure and conventions; inspect relevant files before making changes.

The current `package.json` defines Next.js, React, and React DOM. Before using Motion, GSAP, or Bootstrap APIs, check `package.json` and the lockfile to confirm the package is installed and identify its version. Do not assume a library is available just because it is part of the intended stack; do not add or upgrade dependencies unless the task calls for it.

## Before making changes

- Read the applicable Next.js documentation under `node_modules/next/dist/docs/` before writing or changing Next.js code. The repository's generated Next.js rules above are authoritative and must be preserved verbatim.
- Inspect nearby components, styles, assets, and configuration first. Follow the established App Router structure and local patterns instead of introducing a parallel architecture.
- Keep changes focused. Avoid unrelated formatting, dependency, configuration, and generated-file changes.
- Use the existing JavaScript conventions unless the repository has since adopted another language or style.

## Next.js and React

- Follow the installed Next.js version's documentation for routing, rendering, caching, metadata, image handling, and server/client boundaries. Do not rely on conventions from older Next.js releases.
- Prefer Server Components by default. Add `'use client'` only where browser APIs, event handlers, state, or client-side animation require it, and keep the client boundary as small as practical.
- Do not access browser globals during server rendering. Keep server-only logic out of client modules and never expose secrets in client-side code.
- Use semantic HTML, accessible names, and the project's existing component and asset patterns.

## Motion and GSAP

- Check the installed versions and consult their current documentation before using APIs; do not invent APIs or copy examples for a different version.
- Use Motion for declarative React-oriented transitions and interaction where it fits the component. Use GSAP for timelines or coordinated, imperative sequences where it adds clear value. Avoid implementing the same animation with both libraries.
- Keep browser-driven animation in client components. Scope GSAP selectors and effects to the owning component, and clean up timelines, ScrollTriggers, observers, and event listeners when the component unmounts or dependencies change.
- Make animations responsive and purposeful. Respect `prefers-reduced-motion`, provide a non-motion equivalent, and avoid making essential content or navigation dependent on animation.
- Avoid animating layout-heavy properties when transform or opacity can achieve the same result. Do not add scroll hijacking or disruptive autoplay effects.

## CSS design tokens and Bootstrap layout

- Treat CSS custom properties/design tokens as the source of truth for shared color, typography, spacing, sizing, borders, shadows, and motion values. Reuse existing tokens; when a new shared value is needed, define it in the established token location rather than scattering literals.
- Keep component-specific styles close to their component according to existing project conventions. Prefer clear, maintainable selectors and avoid unintended global overrides.
- Use Bootstrap for its grid and layout utilities where the project already includes it. Do not use Bootstrap utility classes as a substitute for the design-token system or layer in a second competing layout framework.
- Check the installed Bootstrap version and current project stylesheet import order before using classes or Sass features. Avoid overriding Bootstrap globally when a scoped project style or token is more appropriate.
- Test layouts at narrow, medium, and wide viewport sizes. Prevent horizontal overflow and preserve readable line lengths and usable spacing.

## Accessibility and quality

- Preserve keyboard operation, visible focus states, adequate contrast, and meaningful heading order. Use buttons for actions and links for navigation.
- Ensure interactive controls have accessible names and touch-friendly targets. Do not convey important state by color or animation alone.
- Keep performance in mind: avoid unnecessary client components, oversized animation work, layout shifts, and needless dependencies.
- Do not modify the generated Next.js rules block above. It is maintained by `next dev`.

## Validation

- Run `npm run lint` after code changes.
- Run `npm run build` for changes that affect routing, rendering, configuration, dependencies, or production behavior, when the environment permits.
- Review the final diff for accidental generated files, unrelated edits, missing cleanup in animations, responsive issues, and accessibility regressions. Report any validation command that could not be run.
