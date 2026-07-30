# Design Notes

## Asset hosting

The editor and its binary assets are deployed independently:

- `threejs-scene-editor` contains Vue, Three.js code, scene JSON, and the
  local Draco decoder. GitHub Pages serves its `docs/` directory.
- `threejs-scene-assets` contains selected models, textures, media, and 3D
  Tiles files. Its root directory is served by GitHub Pages.

Scene JSON stores full asset URLs. The asset repository retains the original
path structure under `3d-file-server/`, `three-editor/dist/`, and
`three-cesium-examples/`, which keeps loader behavior and relative 3D Tiles
references intact.

## Privacy and scope

Only the ten scenes listed in `src/config.js` are shipped. Unused scene data,
old site screenshots, and personal avatar references are removed. The project
uses `public/scene-editor-mark.png` as its neutral local visual identity.

## Change history

### 2026-07-30 - Self-hosted interview assets

**Change**: Migrated runtime asset URLs to the companion GitHub Pages site,
removed unused demo scenes and old visual identity assets, and kept Draco
local to the application origin.

**Reason**: The public interview release must not depend on the previous
personal site or display unrelated material.

**Impact**: Model imports, built-in scene examples, component textures, and
skyboxes now depend on the new asset Pages deployment.

**Decision**: Use a dedicated asset repository with a pinned-source checksum
manifest, rather than copying binary assets into the editor bundle.
