# Portfolio design concept

This branch adapts the [David Heckhoff reference](https://recent.design/i/gzkgota-david-heckhoff) for a network and OT engineering portfolio. It uses the reference's warm, illustrated introduction, contrasting blue skills panel, and horizontal project browsing. It does not reuse the reference's illustrations, copy, code, audio, or WebGL assets.

- **Hero:** original vector control-room miniature, with pointer tilt on fine-pointer devices. The map is illustrative, not a real network diagram.
- **Skills:** a blue instrumentation panel with native expandable capability descriptions; the light sweep is decorative.
- **Selected work:** four highlights drawn from the existing public engagement summaries, linking back to the corresponding details. Scroll by touch, use the buttons, or focus the rail and press the arrow keys.
- **Compatibility:** plain HTML/CSS/JS, static SVG, and support for reduced motion. The original résumé, gallery, contact form, URLs and deployment workflow are retained.

Preview locally from the repository root:

```sh
python -m http.server 8000
```

Open http://localhost:8000. Pushes to this branch do not trigger the existing production workflow (its push trigger targets `main`). Do not manually dispatch production deployment from this concept branch.
