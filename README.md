# VESPERA — The Seven Sins Archive

A Persian-first, RTL gothic editorial experience exploring the Seven Deadly Sins through mythology, literature, reflection, and lightweight interaction.

## Product architecture

- **Threshold / Home:** brand introduction, visual seal, and routes into the seven chambers.
- **Seven Chambers:** seven individual sin cards. Each opens an accessible dialog with a short interpretation, cultural/literary context, and a reflection prompt.
- **Interpretive Essay:** explains the site's non-judgmental editorial position and distinguishes historical concepts from clinical claims.
- **Shadow Reflection Quiz:** seven situational questions, local in-memory scoring, and a non-diagnostic reflection result. No answers are transmitted or stored.
- **Archive Notes:** short editorial principles that frame the experience.

## Visual system

- Gothic editorial direction: ink-black surfaces, muted wine red, aged gold, stone-like borders, arch geometry, serif display typography, and restrained motion.
- Persian content is RTL; Latin labels remain LTR.
- Responsive layouts prioritize mobile.
- Reduced-motion preferences are respected.

## Technical constraints

- Single self-contained `index.html`; no framework, build step, external font, image CDN, database, analytics, or third-party runtime dependency.
- Compatible with the repository's existing Render Static Site configuration (`staticPublishPath: .`, empty build command).
- Quiz state is transient in the browser. No personal data is collected.
- The quiz is explicitly reflective/entertainment content, not a validated personality test or psychological diagnosis.

## Deploy

The branch is intended for review first. Merge into `main` only after visual and interaction checks; Render deploys from `main`.
