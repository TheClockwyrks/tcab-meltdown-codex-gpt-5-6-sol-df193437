# Meltdown

Meltdown is a complete open-field tower-defense game for the browser. Build the path itself with emitter towers, then manage their heat: hotter guns hit harder, but reaching 100 trips them offline for five dangerous seconds. Forge and Sink structures sculpt the thermal field, while Rime rewards staying cold.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints. For a static production build:

```bash
npm ci
npm run build
```

The deployable site is written to `dist/`; serve that directory at the root of any static file server.

## Controls

- Mouse/touch: choose a shop tower, move over the floor, and click/tap to place. Click towers to inspect, upgrade, or sell. Every action also has a panel button.
- `1`–`8`: arm Arc, Stutter, Rime, Flak, Bloom, Lance, Forge, or Sink
- `R`: rotate the held tower's radiator faces
- `Esc`: cancel, deselect, go back, or pause; `P`: pause
- `U` / `S`: upgrade / sell the selected tower
- `Space`: start or send the wave; `F`: toggle 1×/2× speed
- `M`: mute; backtick: diagnostic overlay
- Arrow keys and `Enter`: navigate and confirm menus

The game includes a deterministic 60 Hz simulation and the documented `window.__meltdown` automation API for testing and scenario capture.
