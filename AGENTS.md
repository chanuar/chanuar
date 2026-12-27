# GitHub profile

`README.md` is what visitors see at github.com/chanuar, so every push to `main` publishes.

- `assets/*.svg` are generated. Edit `assets/build.mjs` or the 1440 x 960 screenshots in `assets/shots/`, then run `node assets/build.mjs`. Never edit the SVG files by hand.
- Each text exists more than once. Card text is in `build.mjs` and in the `alt` of `README.md`. The typing lines are in two image URLs, light and dark, and in their `alt`.
- Check both color schemes after a change: every image has a light and a dark version.
- Descriptions, screenshots and current work should match the portfolio at chanuar.com and the project they describe.
- `.github/workflows/snake.yml` writes the contribution snake to the `output` branch. Do not add those files to `main`.
