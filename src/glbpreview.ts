import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const params = new URLSearchParams(location.search);
const file = params.get('m') || 'crew';
const rot = Number(params.get('rot') || 0);
const canvas = document.getElementById('c') as HTMLCanvasElement;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
const scene = new THREE.Scene();
const pm = new THREE.PMREMGenerator(renderer);
scene.environment = pm.fromScene(new RoomEnvironment(), 0.045).texture;
scene.add(new THREE.HemisphereLight(0xffffff, 0x8b8578, 0.6));
const key = new THREE.DirectionalLight(0xfff4e6, 2.2); key.position.set(2.4, 3.6, 3.6); scene.add(key);
const fill = new THREE.DirectionalLight(0xe4e9ff, 0.6); fill.position.set(-3.6, 1.2, 2.4); scene.add(fill);
const rim = new THREE.DirectionalLight(0xffffff, 1.1); rim.position.set(-0.8, 2.0, -4.2); scene.add(rim);
const cam = new THREE.PerspectiveCamera(26, 1, 0.1, 60);
const group = new THREE.Group(); scene.add(group);

new GLTFLoader().load(`/models/${file}.glb`, (g) => {
  const src = g.scene;
  const box = new THREE.Box3().setFromObject(src);
  const size = new THREE.Vector3(); box.getSize(size);
  const c = new THREE.Vector3(); box.getCenter(c);
  const scale = 2.92 / size.y;
  const mesh = src.getObjectByProperty('type', 'Mesh') as THREE.Mesh;
  const geo = (mesh.geometry as THREE.BufferGeometry).clone();
  geo.translate(-c.x, -c.y, -c.z);
  geo.scale(scale, scale, scale);
  const mat = mesh.material as THREE.MeshStandardMaterial;
  mat.side = THREE.DoubleSide;
  mat.color = new THREE.Color('#f2efe8');
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true;
  group.add(m);
  (window as any).__ready = true;
  const b2 = new THREE.Box3().setFromObject(m); const s2 = new THREE.Vector3(); b2.getSize(s2);
  (window as any).__info = { size: s2.toArray(), verts: (geo.attributes.position as THREE.BufferAttribute).count };
}, undefined, (e) => { (window as any).__err = String(e); });

const plane = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), new THREE.ShadowMaterial({ opacity: 0.16 }));
plane.rotation.x = -Math.PI / 2; plane.position.y = -1.46; plane.receiveShadow = true; scene.add(plane);

function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  cam.aspect = w / h; cam.updateProjectionMatrix();
  const d = Math.max(3.45 / 2 / (Math.tan(THREE.MathUtils.degToRad(13)) * cam.aspect), 3.45 / 2 / Math.tan(THREE.MathUtils.degToRad(13))) + 0.6;
  cam.position.set(0, 0.1, d);
  cam.lookAt(0, -0.02, 0);
}
addEventListener('resize', resize); resize();
group.rotation.y = (rot * Math.PI) / 180;
function loop() { renderer.render(scene, cam); requestAnimationFrame(loop); }
loop();
