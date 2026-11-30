# Repository guidance

- Use strict TypeScript and preserve the separation between curriculum content, rendering, and activities.
- Keep stable module and lesson IDs. Track publication through the module mapping and learner progress through the browser store.
- Write original explanations, visuals, assessments, and lab instructions. Use supplied AWS re/Start material to determine coverage. Keep the original artifacts outside the repository.
- Prefer authoritative public documentation. Record URLs, claims, and verification dates in research notes. Check pricing, AWS console guidance, and service behavior before publishing updates.
- Target WCAG 2.2 AA. Use semantic markup, accessible names, visible focus, keyboard controls, and text equivalents for meaningful visuals. Check mobile layouts and reduced motion.
- Run the content tests and production build. Exercise the normal lesson and navigation flow when browser access is available.
- Keep credentials, private URLs, and learner data out of source, client bundles, logs, and public assets. Keep simulations browser-local. Real cloud labs require explicit provisioning authorization, isolated short-lived access, and cleanup.
