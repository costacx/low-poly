---
name: low-poly
description: >-
  Builds low-poly 3D animations, videos and scenes in code with three.js: faceted islands, mountains, trees, rivers,
  characters and letters made of flat triangles, clean light from dawn to night, pieces that assemble from a cloud of
  triangles, and a moving camera, exported as MP4 (vertical 9:16 or any size). Use when something should look low poly,
  polygonal, faceted or like a minimal 3D game world. Not for realistic 3D, voxels or cubes, clay, or flat 2D
  geometric posters.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.0.0"
---

# Low Poly

Low poly is **few faces, well chosen, and very good light**. What you take away is as important as what you leave. `assets/low.js` has the pieces, `assets/stage.js` the light and the camera, and `assets/scene.js` a finished example.

Answer, and write the lettering, in the user's language.

## The seven rules

1. **Flat faces, always.** No smooth shading, and no textures.
2. **Few faces.** A tree has 60, not 600. If you do not see the triangles, take some away.
3. **One colour, many tones.** Each piece has one hue, and each face a little more or less light.
4. **The light does the work:** one sun with shadows, from one side, and a sky of two colours.
5. **A small world with an edge.** An island, a base, a hill: the emptiness round it is part of the picture.
6. **Round things are not round.** Eight sides are enough.
7. **One surprise of scale** or of place: a moon on a fishing line, a whale in the sky.

## Steps

1. **Write the story in one sentence,** and choose the hour of the day where it starts and ends.
2. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's subject: it is a CostaCX example, so change the character, the words and the signature.
3. **Build the ground,** and use `land.height(x, z)` to put things on it.
4. **Make the hero** from `slab`, `cone`, `ball` and `stick`, in groups that turn where its joints are.
5. **Write `paint(t, studio)`:** it moves the pieces, the light and the camera.
6. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5`. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
7. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with sound. Watch it before delivering it.

`MANUAL.md` has every tool, a worked example and ready-made prompts. `examples/lighthouse.js` is that example, ready to copy over `assets/scene.js`.

## How it moves

- **Things come together** in about one second, from the bottom to the top.
- **Trees and stones pop,** one after another, with a tenth of a second between them.
- **The camera never stops,** and never hurries.
- **The light changes** while something else is happening.
- **It runs at 24 pictures per second.** Smooth, as a game. Use `poses: 12` for a toy.

## Before rendering

- [ ] You can count the faces of the nearest tree.
- [ ] The hero is clear against what is behind it.
- [ ] No piece floats over the ground or goes through another.
- [ ] At night the letters can be read: `lit: 0.6`.
- [ ] For vertical social video: the words are in the upper half, and the island is under them.

## Do not

- Copy a landscape, a logo or a character that somebody else has modelled.
- Use more than five hues in one scene.
- Fill the picture. Half of it is sky.
- Leave "COSTACX", its robot or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium, and ffmpeg. The font is included, so it works offline. It has the letters of the western European languages.
