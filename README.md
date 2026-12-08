# Roy Velich

Personal academic website at **https://royvelich.github.io/**.

A static, responsive website built with HTML, CSS, and a small amount of JavaScript. There are no build dependencies, external font requests, analytics, or tracking scripts. All page content and links work without JavaScript.

## Edit and preview

- `index.html`: biography and publications.
- `styles.css`: layout, colors, responsive styles, and print styles.
- `script.js`: active navigation and the optional, motion-aware GTM video preview.
- `assets/`: portrait, publication illustrations, and CV.

From this directory, run `python -m http.server 8000 --bind 127.0.0.1`, then open `http://127.0.0.1:8000/`.

Push changes to `main` to publish with GitHub Pages. Pages serves the repository root. `.nojekyll` disables Jekyll processing.

## Content and media

The biography is based on Roy's CV as updated on December 8, 2026. Publication links point to the original sources. The visual layout was inspired by [Gal Fiebelman's academic website](https://galfiebelman.github.io/) and implemented independently.

- Portrait: Roy's public Google Scholar profile.
- GTM preview: [Generate, Track, Match project page](https://generate-track-match.github.io/).
- Eigenstructures, SingLoRA, Neural Descriptors, and Differential Invariants illustrations: figures from the respective papers linked on the website.
- Frame2Frame illustration: [project page](https://rotsteinnoam.github.io/Frame2Frame/).
- Quadrangulation illustration: the authors' SIGGRAPH 2020 poster paper.
- CV: Roy's current `cv2.tex` PDF export.
- Profile logos: Simple Icons and Font Awesome; see [icon sources and licenses](assets/icons/README.md).

Research figures and the portrait retain their respective authors' rights.
