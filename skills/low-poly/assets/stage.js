// stage.js: the clock, the light, the camera and the capture hook.
import * as T from './three.js';
import { world } from './low.js';
export const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
export const ramp = (t, start, dur) => Math.min(1, Math.max(0, (t - start) / dur));
/** 0 -> 1 with a small overshoot */
export const pop = (t, start, dur = 0.45) => { const k = ramp(t, start, dur), u = k - 1; return k <= 0 ? 0 : 1 + 2.4 * u * u * u + 1.4 * u * u; };
export const mix = (a, b, k) => Array.isArray(a) ? a.map((v, i) => mix(v, b[i], k)) : a + (b - a) * k;
/** 0, going up and down for ever. every: seconds of each swing */
export const sway = (t, every = 2, late = 0) => Math.sin((t / every + late) * Math.PI * 2);
/** Four moods of the sky. Each one: colours above and below, sun, its power and place, light of the air */
export const DAWN = { up: '#8fb8c9', down: '#f6d9b8', sun: '#ffd0a0', power: 2.6, from: [-9, 7, 8], air: 1.5, floor: '#c79a78' }, DAY = { up: '#8fbfb4', down: '#dfe8cf', sun: '#fff0d2', power: 3, from: [7, 12, 8], air: 1.6, floor: '#a9b48a' }, SUNSET = { up: '#5d5b94', down: '#f79a6b', sun: '#ff9a56', power: 3, from: [-10, 4.5, 6], air: 1.1, floor: '#b0607a' }, NIGHT = { up: '#101a3c', down: '#3f5688', sun: '#a9c4ff', power: 1.5, from: [4, 12, 7], air: 0.8, floor: '#28345c' };

/** paint(t, studio) moves the pieces. studio.shot = {at, to, lens} is the camera. studio.mood(A, B, k) mixes two skies. poses: pictures per second */
export async function run({ paint, dur = 8, poses = 24, sounds = [] }) {
  const Q = new URLSearchParams(location.search), [w, h] = (Q.get('size') || (Q.has('capture') ? '1080x1920' : '540x960')).split('x').map(Number), r = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setPixelRatio(1); r.setSize(w, h, false); document.body.appendChild(r.domElement); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.toneMapping = T.NoToneMapping;
  const cam = new T.PerspectiveCamera(34, w / h, 0.5, 120), air = new T.HemisphereLight('#fff', '#888', 1.5), sun = new T.DirectionalLight('#fff', 3); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 9, bottom: -8, near: 1, far: 50 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; sun.shadow.radius = 5; world.add(air, sun, sun.target);
  const back = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { a: { value: new T.Color() }, b: { value: new T.Color() } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,1.,1.);}', fragmentShader: 'varying vec2 u;uniform vec3 a,b;void main(){float d=length((u-vec2(.5,.52))*vec2(.8,1.));vec3 c=mix(b,a,smoothstep(.1,.95,u.y));c=mix(c,vec3(1.),.10*smoothstep(.55,.0,d));c*=1.-.22*smoothstep(.35,.8,d);c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)-.5)*.012;gl_FragColor=vec4(c,1.);}' })); back.renderOrder = -10; back.frustumCulled = false; world.add(back);
  const C = (x) => new T.Color(x), raw = (x) => C(x).convertLinearToSRGB(), studio = { shot: { at: [0, 5, 24], to: [0, 0.5, 0], lens: 34 }, mood: (A, B = A, k = 0) => { back.material.uniforms.a.value.copy(raw(A.up).lerp(raw(B.up), k)); back.material.uniforms.b.value.copy(raw(A.down).lerp(raw(B.down), k)); sun.color.copy(C(A.sun).lerp(C(B.sun), k)); sun.intensity = mix(A.power, B.power, k); sun.position.set(...mix(A.from, B.from, k)).multiplyScalar(1.5); air.color.copy(C(A.up).lerp(C(B.up), k).lerp(C('#ffffff'), 0.45)); air.groundColor.copy(C(A.floor).lerp(C(B.floor), k)); air.intensity = mix(A.air, B.air, k); } }; studio.mood(DAY);
  let t = 0, pose = -1, drawn = -2; const step = () => { const n = Math.floor(t * poses + 1e-4); if (n === pose) return 0; pose = n; return 1; };
  const draw = () => { if (drawn === pose) return; drawn = pose; paint(pose / poses, studio); const s = studio.shot; cam.fov = s.lens; cam.position.set(...s.at); cam.lookAt(...s.to); cam.updateProjectionMatrix(); r.render(world, cam); };
  const restart = () => { t = 0; pose = -1; drawn = -2; step(); }; restart(); draw(); window.__stage = { dur, poses, sounds, restart, advance: (x) => { t += x; return step(); }, paint: draw }; window.__ready = 1;
  if (!Q.has('capture')) { let p = 0; const loop = (now) => { t += Math.min(0.1, (now - (p || now)) / 1000); p = now; if (t > dur) restart(); step(); draw(); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
}
