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
