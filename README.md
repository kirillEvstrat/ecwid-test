# React + TypeScript + SCSS Modules + Vite. Educational E-commerce application

## Runbook

- npm install & npm run dev - run dev server
- npm run build & npm run preview - production build

## Technical implementation notes & covered topics

- Cart related state is stored globally and implemented with Flux-like approached based on React Context and Reducer. It's syncronized with local storage for retaining data for further sessions
- Category/Product slugs are part of URLs for readability and SEO optomization
- Route based bandle splitting and component lazy loading. Definetely extensive for this app, but a good foundation for further development
- Ally and Semantic layout are considered
- Styling implemented with SCCS modules and powered by AI =)

## Further steps

- Optimaze asset (img) usage and add lazy loading
- Connect Cart with persistent data store and API
- Add Unit tests

