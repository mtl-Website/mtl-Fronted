# MTL website architecture

- `index.html`: intro and main navigation markup.
- `src/intro/animation.js`: intro timing, morphs and background playback.
- `src/styles/site.css`: existing shared and intro styles.
- `src/styles/intro-responsive.css`: desktop intro caption sizing.
- `src/styles/home.css`: main menu and flower background.
- `src/layouts/`: device profiles.
- `sections/`: independent content pages.
- `scripts/build-intro.sh`, `build-flower.sh`, `build-icons.sh`: independent media generation.
- `.github/workflows/pages.yml`: content-keyed caches, validation and deployment.

Preserve stylesheet order. Edit only the relevant module. Media caches invalidate when corresponding inputs or scripts change. First build and cache eviction require regeneration. Historical files are retained in git; only active sources are published. Follow docs/RESPONSIVE.md for all changes.
