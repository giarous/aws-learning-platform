# Cloudfield

An independent cloud learning platform. The 23-module roadmap starts with orientation, sandbox preparation, and Cloud Foundations. Learners can read lessons, practice in browser-based simulations, answer knowledge checks, and track progress on their device.

## Development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
npm test
npm run build
```

The production build is static and can be served from `dist/`. Hash-based lesson links work on static hosting without a server-side rewrite.

## Adding a module

1. Confirm its place in `content/roadmap.json`. Roadmap entries can exist before lessons are available.
2. Keep the supplied course materials outside the repository. Record public references and verification notes in `research/`.
3. Author original lesson sections, examples, and formative questions using the TypeScript lesson contract in `content/lessons.ts`.
4. Add the lessons to the module mapping in `src/course.ts` when they are ready to publish. Reuse an existing activity pattern or extend the activity registry when the subject needs a new one.
5. Check the content tests, production build, keyboard controls, and the complete lesson flow.

Completions, the last open lesson, and the theme are stored locally in the browser. Clearing site data removes those preferences and completion records. The AWS simulations run entirely in the browser and do not provision resources.
