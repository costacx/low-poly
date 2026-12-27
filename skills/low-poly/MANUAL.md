# Mini manual

## 1. Build your first scene

Copy the `assets` folder, and replace `scene.js` with this. It is also in `examples/lighthouse.js`:

```js
import * as T from './three.js';
import { run, ease, ramp, pop, sway, mix, SUNSET, NIGHT } from './stage.js';
import { poly, join, put, group, slab, cone, ball, stick, rock, cloud, rnd, seed } from './low.js';

// 1. the sea: a flat grid of triangles whose corners go up and down
const sea = put(poly(new T.PlaneGeometry(34, 34, 20, 20).rotateX(-Math.PI / 2), ['#3f8fa8', '#4a9db3', '#377f9c'], { shine: 0.4, rough: 0.28 }), 0, 0, 0), P = sea.geometry.attributes.position, REST = P.array.slice();
const wave = (x, z, t) => 0.16 * Math.sin(x * 0.9 + t * 2) + 0.13 * Math.cos(z * 1.1 + t * 1.6);
// 2. the rock and the lighthouse, from the bottom to the top
const house = group(-0.5, 0, -1); [[0, 0, 0, 1.7], [1.2, -0.1, 0.5, 0.9], [-1.1, -0.1, 0.6, 1], [0.2, -0.1, 1.2, 0.8]].forEach(([x, y, z, r]) => put(rock(r), x, y, z, house));
const tower = group(0, 0.9, 0, house); ['#f4f0e6', '#e2574c', '#f4f0e6', '#e2574c', '#f4f0e6'].forEach((c, i) => put(poly(cone(0.86 - i * 0.09, 0.78, 9, 0.77 - i * 0.09), c), 0, i * 0.78, 0, tower)); put(poly(cone(0.62, 0.14, 9, 0.62), '#3b4358'), 0, 3.9, 0, tower);
const lamp = put(poly(stick(0.32, 0.55, 8), '#fff0b0', { glow: 1 }), 0, 4.04, 0, tower); put(poly(cone(0.56, 0.5, 9), '#e2574c'), 0, 4.6, 0, tower); put(poly(slab(0.4, 0.62, 0.1, 0.08), '#7a5540'), 0, 0.32, 0.84, tower);
const beam = group(0, 5.2, 0, house); [1, -1].forEach((s) => { const m = put(poly(new T.CylinderGeometry(0.16, 1.3, 9, 8, 1, true), '#fff0b0', { glow: 1, clear: 0.3 }), s * 4.6, 0, 0, beam); m.rotation.z = s * Math.PI / 2; });
// 3. a boat, two clouds and three gulls
const boat = group(0, 0, 0); put(poly(slab(1.5, 0.42, 0.62, 0.18), '#ef7a3c'), 0, 0.22, 0, boat); put(poly(stick(0.04, 1.7, 5), '#7a5540'), 0, 0.3, 0, boat); const sail = new T.BufferGeometry(); sail.setAttribute('position', new T.Float32BufferAttribute([0.08, 0.6, 0, 0.95, 0.65, 0, 0.08, 1.9, 0, -0.06, 0.6, 0, -0.06, 1.7, 0, -0.62, 0.65, 0], 3)); put(poly(sail, '#fff8ec'), 0, 0, 0, boat);
const sky = [put(cloud(1.3), -2.6, 7.2, -4), put(cloud(1), 2.9, 8.6, -5)]; seed(3); const gulls = [0, 1, 2].map(() => { const g = group(0, 0, 0); [1, -1].forEach((s) => { const w = new T.BufferGeometry(); w.setAttribute('position', new T.Float32BufferAttribute([0, 0, -0.1, 0, 0, 0.12, s * 0.5, 0.05, -0.06], 3)); put(poly(w, '#ffffff', { glow: 1 }), 0, 0, 0, g); }); return g; });

// 4. the story: the sea is there, the lighthouse comes together, the night falls and the boat gets home
function paint(t, studio) {
  for (let i = 0; i < P.count; i++) P.array[i * 3 + 1] = REST[i * 3 + 1] + wave(REST[i * 3], REST[i * 3 + 2], t); P.needsUpdate = true;
  join(tower, ramp(t, 0.1, 1.3)); sky.forEach((c, i) => { c.position.x += 0; join(c, ramp(t, 0.3 + i * 0.3, 1)); });
  const night = ease(ramp(t, 1.8, 1.2)), on = pop(t, 2.8, 0.3); studio.mood(SUNSET, NIGHT, night); beam.visible = on > 0; beam.scale.set(on, on, on); beam.rotation.y = 0.5 + t * 1.3; lamp.material.color.setScalar(on > 0 ? 1 : 0.35);
  const x = mix(6, 1.6, ease(ramp(t, 0.6, 3.6))), z = 3.4; boat.position.set(x, wave(x, z, t) + 0.02, z); boat.rotation.set(0.05 * sway(t, 2), 0.15, 0.1 * sway(t, 1.7));
  gulls.forEach((g, i) => { const a = t * 0.9 + i * 0.5; g.position.set(2.6 * Math.cos(a) - 0.4, 6.4 + i * 0.5, 2 * Math.sin(a)); g.rotation.y = -a; g.children.forEach((w, j) => { w.rotation.z = (j ? -1 : 1) * 0.5 * sway(t, 0.45, i * 0.3); }); });
  const a = mix(-0.35, 0.12, ease(ramp(t, 0, 5))); studio.shot = { at: [Math.sin(a) * 19, 5.5, Math.cos(a) * 19], to: [0.2, 2.9, 0], lens: 34 };
}
run({ paint, dur: 5, sounds: [[0, 'wave', 0.7], [2.2, 'wave', 0.7], [0.2, 'tiles', 0.4, 1.1], [0, 'pad', 0.8, 48], [1.8, 'pad', 0.8, 53], ...[60, 67, 72, 76, 79].map((n, i) => [0.4 + i * 0.3, 'glass', 0.5, n]), [2.8, 'bell', 0.6], ...[72, 79, 84].map((n, i) => [3.4 + i * 0.3, 'glass', 0.5, n])] });
```

Look at it: `python3 scripts/capture.py FOLDER sheet 0.6 1.4 2.4 3.3 4.6`. Render it: `python3 scripts/capture.py FOLDER video`.

**y goes up, x to the right and z comes to the camera.** An island of radius 3.5 fills the width of the picture from 24 units away. Angles are in radians, as in three.js.

## 2. The tools

| Tool | What it does |
|---|---|
| `poly(geometry, color, {rough, tone, glow, lit, shine, clear})` | makes any three.js geometry low poly. `color`: one, a list, or `(x, y, z, up) => color` |
| `put(thing, x, y, z, parent)` `group(x, y, z, parent)` | puts a thing, or an empty group, in its place |
| `join(thing, k)` | 0 is a cloud of triangles, 1 is the finished piece. It works with groups |
| `slab(w, h, d, cut)` | a box with its corners cut |
| `prism([[x, y], …], deep, cut)` | your own flat outline, with thickness |
| `cone(r, h, sides, top)` `ball(r, detail)` `stick(r, h, sides)` | simple shapes. Cones and sticks stand on their base |
| `island(r, {deep, grass, earth, bumps, river})` | a floating island. `.height(x, z)` is its ground |
| `mountain(r, h, {snow})` `pine(h)` `tree(h, colors)` `rock(r)` `cloud(s)` | nature, ready to `put` |
| `stream([[x, y, z], …], width)` | a river. Call its `.wave(t)` in each picture |
| `letters('TEXT', h, colors, {deep, lit})` | faceted capitals and numbers. `.children` are the letters |
| `label('text', h, color)` | small words, flat, with the font |

**Skies:** `studio.mood(DAWN)`, or `studio.mood(DAY, NIGHT, k)` for something between two. `DAWN` `DAY` `SUNSET` `NIGHT`, or your own object with the same fields.

**Camera:** `studio.shot = { at: [x, y, z], to: [x, y, z], lens: 34 }`

**Time:** `sway(t, seconds, late)` swings from -1 to 1 · `ramp(t, start, dur)` and `ease(x)` go from 0 to 1 · `pop(t, start, dur)` goes a little too far · `mix(a, b, k)` goes from one value to another

## 3. Something that comes together

```js
const hut = group(0.8, land.height(0.8, 0.5), 0.5);
put(poly(slab(1, 0.7, 0.8, 0.06), '#a8754f'), 0, 0.35, 0, hut);
put(poly(prism([[-0.65, 0], [0.65, 0], [0, 0.6]], 1, 0.05), '#e2574c'), 0, 0.7, 0, hut);
// in paint(t):
join(hut, ramp(t, 1, 1.2));
```

`join` uses the same triangles that you see at the end, so nothing is lost and nothing appears from nowhere. To break something, go from 1 to 0.

## 4. A character

Make a group in each joint, and put the pieces under it:

```js
const arm = group(0.3, 0.8, 0, body);                    // the shoulder
put(poly(slab(0.12, 0.4, 0.12, 0.03), '#8a94a5'), 0, -0.2, 0, arm);
arm.rotation.x = 0.6 * Math.sin(t * 10);                 // it walks
```

Big head, small body, two bright eyes. With `glow: 1` the eyes are seen in the dark too.

## 5. The sounds

Each sound is `[second, type, volume, more]`: `glass` with its note is the music, `pad` with its note a long chord behind, `tiles` with its seconds the triangles that come together, and `tile`, `pop`, `tick`, `drum`, `whoosh`, `wave`, `bell`, `chime`. Note 72 is a C.

## Prompts to copy

**A product**
> Use the low-poly skill. Vertical 10-second low-poly video for a travel agency: triangles fly in and become a tropical island with palm trees, a small plane lands on it, and the sun goes down. End with the name of the agency.

**A mountain hut**
> Use the low-poly skill. A low-poly mountain in autumn. Snow falls, a light goes on in the hut, smoke comes out of the chimney, and the camera goes round it slowly.

**A teacher**
> Use the low-poly skill. The water cycle on a floating island: sun, vapour, cloud, rain and river, one after another, each with a small label.

**A game studio**
> Use the low-poly skill. A turntable of a low-poly fox that sits, moves its ears and breathes, on a round base, with a plain background.

**A still**
> Use the low-poly skill. One vertical low-poly picture of a lighthouse at sunset, with a boat and three gulls. No words.

To correct a result, name the piece and the change: "fewer faces on the mountain", "sunset, not night", "the camera nearer", "the trees in autumn".

## If it does not look right

| You see | Do this |
|---|---|
| It looks like plastic|`shine: 0.95`, and less `tone` |
| Everything has the same light|Move the sun to one side: `from: [-9, 6, 8]` in your mood |
| A piece has dark triangles|Your triangles turn the wrong way. Give their corners the other way round |
| Things float over the grass|Use `land.height(x, z)` for their y |
| The letters are lost at night|`lit: 0.6`, or a cloud behind them |
| The video takes long to render|`--size 720x1280` for tests, and `poses: 12` |
