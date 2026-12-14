import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { printCanvas } from './prints';

/* ------------------------------------------------------------------ *
 * A t-shirt built from its silhouette: a real tee outline (shoulders,
 * angled sleeves, cuffs, armpits, side seams, hem) with a neck hole,
 * extruded with a rounded bevel so it reads as soft fabric.
 * ------------------------------------------------------------------ */

function teeShape(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(0, -1.3);
  s.lineTo(0.86, -1.3);
  s.quadraticCurveTo(0.925, -0.8, 0.925, 0.06);
  s.quadraticCurveTo(0.93, 0.24, 0.98, 0.3);
  s.lineTo(1.33, 0.49);
  s.quadraticCurveTo(1.42, 0.55, 1.4, 0.65);
  s.lineTo(1.24, 0.9);
  s.quadraticCurveTo(1.1, 1.2, 0.84, 1.26);
  s.quadraticCurveTo(0.5, 1.3, 0.3, 1.18);
  s.quadraticCurveTo(0.14, 1.08, 0, 1.04);
  s.quadraticCurveTo(-0.14, 1.08, -0.3, 1.18);
  s.quadraticCurveTo(-0.5, 1.3, -0.84, 1.26);
  s.quadraticCurveTo(-1.1, 1.2, -1.24, 0.9);
  s.lineTo(-1.4, 0.65);
  s.quadraticCurveTo(-1.42, 0.55, -1.33, 0.49);
  s.lineTo(-0.98, 0.3);
  s.quadraticCurveTo(-0.93, 0.24, -0.925, 0.06);
  s.quadraticCurveTo(-0.925, -0.8, -0.86, -1.3);
  s.closePath();
  return s;
}

function polygonMax(poly: THREE.Vector2[], cx: number, cy: number, dx: number, dy: number): number {
  let best = 0;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const ex = b.x - a.x;
    const ey = b.y - a.y;
    const den = dx * ey - dy * ex;
    if (Math.abs(den) < 1e-9) continue;
    const t = ((a.x - cx) * ey - (a.y - cy) * ex) / den;
    const u = ((a.x - cx) * dy - (a.y - cy) * dx) / den;
    if (t > 0 && u >= -0.01 && u <= 1.01) best = Math.max(best, t);
  }
  return best;
}

function buildShirtMesh(): THREE.BufferGeometry {
  const shape = teeShape();
  const hole = new THREE.Path();
  hole.absellipse(0, 0.98, 0.31, 0.155, 0, Math.PI * 2, false, 0);
  shape.holes.push(hole);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.035,
    bevelEnabled: true,
    bevelThickness: 0.105,
    bevelSize: 0.055,
    bevelSegments: 5,
    curveSegments: 22,
    steps: 1,
  });
  geo.translate(0, 0, -0.018);
  geo.computeVertexNormals();
  return geo;
}

function fabricNormalTexture(): THREE.Texture {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const v = 128 + (Math.random() - 0.5) * 80;
    img.data[i * 4] = v;
    img.data[i * 4 + 1] = v;
    img.data[i * 4 + 2] = v;
    img.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const s2 = document.createElement('canvas');
  s2.width = s2.height = size;
  const ctx2 = s2.getContext('2d')!;
  ctx2.imageSmoothingEnabled = true;
  ctx2.drawImage(c, 0, 0, size / 3, size / 3);
  ctx2.drawImage(s2, 0, 0, size / 3, size / 3, 0, 0, size, size);
  const src = ctx2.getImageData(0, 0, size, size).data;
  const out = ctx.createImageData(size, size);
  const h = (x: number, y: number) => src[(((y + size) % size) * size + ((x + size) % size)) * 4] / 255;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (h(x + 1, y) - h(x - 1, y)) * 2.2;
      const dy = (h(x, y + 1) - h(x, y - 1)) * 2.2;
      const nx = -dx;
      const ny = -dy;
      const nz = 1;
      const l = Math.hypot(nx, ny, nz);
      const i = (y * size + x) * 4;
      out.data[i] = ((nx / l) * 0.5 + 0.5) * 255;
      out.data[i + 1] = ((ny / l) * 0.5 + 0.5) * 255;
      out.data[i + 2] = ((nz / l) * 0.5 + 0.5) * 255;
      out.data[i + 3] = 255;
    }
  }
  ctx.putImageData(out, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(9, 9);
  return tex;
}

function blobTexture(): THREE.Texture {
  const s = 256;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, 'rgba(20,18,14,0.5)');
  g.addColorStop(0.55, 'rgba(20,18,14,0.2)');
  g.addColorStop(1, 'rgba(20,18,14,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  return new THREE.CanvasTexture(c);
}

export type ViewerOpts = {
  color: string;
  design: string;
  dark: boolean;
  back?: boolean;
  onRotate?: (deg: number, facing: 'front' | 'back') => void;
  onReady?: () => void;
};

const PRINT_RECT = new THREE.Vector4(0, 0.22, 0.98, 1.02);
const BACK_RECT = new THREE.Vector4(0, 0.55, 0.42, 0.44);

export class ShirtViewer {
  private canvas: HTMLCanvasElement;
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private group = new THREE.Group();
  private material: THREE.MeshStandardMaterial;
  private uniforms: Record<string, THREE.IUniform>;
  private texA: THREE.Texture;
  private texB: THREE.Texture;
  private texBack: THREE.Texture;
  private mix = 0;
  private mixTarget = 0;
  private targetColor: THREE.Color;
  private rotY = -0.42;
  private rotX = 0.02;
  private velY = 0;
  private dragging = false;
  private lastX = 0;
  private lastY = 0;
  private lastInteract = 0;
  private raf = 0;
  private clock = new THREE.Clock();
  private ro: ResizeObserver;
  private io: IntersectionObserver;
  private running = true;
  private disposed = false;
  private opts: ViewerOpts;
  private readyFired = false;
  private freeze = false;
  private interacted = false;

  constructor(canvas: HTMLCanvasElement, opts: ViewerOpts) {
    this.canvas = canvas;
    this.opts = opts;
    const mobile = window.matchMedia('(max-width: 820px)').matches;
    

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60);

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.045).texture;
    this.scene.environment = env;
    pmrem.dispose();

    this.scene.add(new THREE.HemisphereLight(0xffffff, 0x8b8578, 0.5));
    const key = new THREE.DirectionalLight(0xfff4e6, 2.0);
    key.position.set(2.4, 3.6, 3.6);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 14;
    key.shadow.camera.left = -3.5;
    key.shadow.camera.right = 3.5;
    key.shadow.camera.top = 3.5;
    key.shadow.camera.bottom = -3.5;
    key.shadow.bias = -0.0012;
    this.scene.add(key);
    const fill = new THREE.DirectionalLight(0xe4e9ff, 0.5);
    fill.position.set(-3.6, 1.2, 2.4);
    this.scene.add(fill);
    const rim = new THREE.DirectionalLight(0xffffff, 1.0);
    rim.position.set(-0.8, 2.0, -4.2);
    this.scene.add(rim);

    this.targetColor = new THREE.Color(opts.color);
    this.texA = this.makeTex(opts.design, opts.dark);
    this.texB = this.texA;
    this.texBack = this.makeTex(opts.design, opts.dark);

    this.uniforms = {
      uFrontA: { value: this.texA },
      uFrontB: { value: this.texB },
      uMix: { value: 0 },
      uBackT: { value: this.texBack },
      uFrontOn: { value: 1 },
      uBackOn: { value: opts.back ? 1 : 0 },
      uRect: { value: PRINT_RECT },
      uBackRect: { value: BACK_RECT },
    };

    this.material = new THREE.MeshStandardMaterial({
      color: this.targetColor.clone(),
      roughness: 0.94,
      metalness: 0,
      side: THREE.DoubleSide,
      normalMap: fabricNormalTexture(),
      normalScale: new THREE.Vector2(0.16, 0.16),
      envMapIntensity: 0.5,
    });

    this.applyPrint(this.material);

    const fallback = new THREE.Mesh(buildShirtMesh(), this.material);
    fallback.castShadow = true;
    fallback.receiveShadow = true;
    fallback.visible = false;
    this.group.add(fallback);
    this.scene.add(this.group);
    this.loadGarment(fallback);

    const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), new THREE.ShadowMaterial({ opacity: 0.14 }));
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.46;
    shadowPlane.receiveShadow = true;
    this.scene.add(shadowPlane);

    const blob = new THREE.Mesh(
      new THREE.PlaneGeometry(3.1, 1.1),
      new THREE.MeshBasicMaterial({ map: blobTexture(), transparent: true, depthWrite: false })
    );
    blob.rotation.x = -Math.PI / 2;
    blob.position.y = -1.45;
    this.scene.add(blob);

    const rotParam = new URLSearchParams(location.search).get('rot');
    if (rotParam) {
      this.rotY = (Number(rotParam) * Math.PI) / 180;
      this.freeze = true;
    }

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(canvas);
    this.resize();

    canvas.addEventListener('pointerdown', this.onDown);
    canvas.addEventListener('pointermove', this.onMove);
    canvas.addEventListener('pointerup', this.onUp);
    canvas.addEventListener('pointercancel', this.onUp);
    canvas.addEventListener('pointerleave', this.onUp);

    this.io = new IntersectionObserver(
      (entries) => {
        this.running = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.02 }
    );
    this.io.observe(canvas);

    this.loop();
  }

  private applyPrint(mat: THREE.MeshStandardMaterial) {
    mat.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, this.uniforms);
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vObjP;\nvarying vec3 vObjN;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\n  vObjP = position;\n  vObjN = normal;');
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
          varying vec3 vObjP;
          varying vec3 vObjN;
          uniform sampler2D uFrontA;
          uniform sampler2D uFrontB;
          uniform float uMix;
          uniform sampler2D uBackT;
          uniform float uFrontOn;
          uniform float uBackOn;
          uniform vec4 uRect;
          uniform vec4 uBackRect;`
        )
        .replace(
          '#include <map_fragment>',
          `#include <map_fragment>
          float inkAmt = 0.0;
          {
            float faceF = smoothstep(-0.02, 0.3, vObjN.z);
            float faceB = smoothstep(-0.02, 0.3, -vObjN.z);
            vec2 uvF = (vObjP.xy - uRect.xy) / uRect.zw + 0.5;
            vec2 uvB = (vec2(-vObjP.x, vObjP.y) - uBackRect.xy) / uBackRect.zw + 0.5;
            float fadeF = smoothstep(0.0, 0.07, uvF.x) * smoothstep(0.0, 0.07, 1.0 - uvF.x)
                        * smoothstep(0.0, 0.07, uvF.y) * smoothstep(0.0, 0.07, 1.0 - uvF.y);
            float fadeB = smoothstep(0.0, 0.07, uvB.x) * smoothstep(0.0, 0.07, 1.0 - uvB.x)
                        * smoothstep(0.0, 0.07, uvB.y) * smoothstep(0.0, 0.07, 1.0 - uvB.y);
            float inF = fadeF;
            float inB = fadeB;
            vec4 inkF = mix(texture2D(uFrontA, uvF), texture2D(uFrontB, uvF), uMix);
            vec4 inkB = texture2D(uBackT, uvB);
            float af = inkF.a * faceF * inF * uFrontOn;
            float ab = inkB.a * faceB * inB * uBackOn;
            diffuseColor.rgb = mix(diffuseColor.rgb, inkF.rgb, af);
            diffuseColor.rgb = mix(diffuseColor.rgb, inkB.rgb, ab);
            inkAmt = max(af, ab);
          }`
        )
        .replace(
          '#include <roughnessmap_fragment>',
          `#include <roughnessmap_fragment>
          roughnessFactor = mix(roughnessFactor, 0.99, inkAmt);`
        );
        };
  }

  private loadGarment(fallback: THREE.Mesh) {
    new GLTFLoader().load(
      new URL('models/crew.glb', document.baseURI).href,
      (gltf) => {
        if (this.disposed) return;
        const src = gltf.scene;
        const box = new THREE.Box3().setFromObject(src);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);
        let found: THREE.Mesh | null = null;
        src.traverse((o) => {
          const m = o as THREE.Mesh;
          if (!found && m.isMesh) found = m;
        });
        const mesh = found as THREE.Mesh | null;
        if (!mesh) return;
        const k = 2.92 / size.y;
        const geo = (mesh.geometry as THREE.BufferGeometry).clone();
        geo.translate(-center.x, -center.y, -center.z);
        geo.scale(k, k, k);
        geo.computeBoundingBox();
        const srcMat = mesh.material as THREE.MeshStandardMaterial;
        const mat = new THREE.MeshStandardMaterial({
          color: this.targetColor.clone(),
          map: srcMat.map,
          normalMap: srcMat.normalMap,
          roughnessMap: srcMat.roughnessMap ?? null,
          roughness: 0.92,
          metalness: 0,
          side: THREE.DoubleSide,
          normalScale: new THREE.Vector2(1, 1),
          envMapIntensity: 0.55,
        });
        this.applyPrint(mat);
        const garment = new THREE.Mesh(geo, mat);
        garment.castShadow = true;
        garment.receiveShadow = true;
        const prev = this.material;
        this.material = mat;
        this.group.remove(fallback);
        fallback.geometry.dispose();
        prev.dispose();
        this.group.add(garment);
        this.readyFired = false;
      },
      undefined,
      () => {
        fallback.visible = true;
        this.readyFired = false;
      }
    );
  }

  private makeTex(design: string, dark: boolean): THREE.Texture {
    const tex = new THREE.CanvasTexture(printCanvas(design, dark));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
    tex.needsUpdate = true;
    return tex;
  }

  private onDown = (e: PointerEvent) => {
    this.dragging = true;
    this.interacted = true;
    this.lastX = e.clientX;
    this.lastY = e.clientY;
    this.velY = 0;
    this.lastInteract = performance.now();
    this.canvas.setPointerCapture(e.pointerId);
    this.canvas.classList.add('is-dragging');
  };

  private onMove = (e: PointerEvent) => {
    if (!this.dragging) return;
    const dx = e.clientX - this.lastX;
    const dy = e.clientY - this.lastY;
    this.lastX = e.clientX;
    this.lastY = e.clientY;
    this.rotY += dx * 0.0105;
    this.rotX = Math.max(-0.3, Math.min(0.3, this.rotX + dy * 0.004));
    this.velY = dx * 0.0105;
    this.lastInteract = performance.now();
  };

  private onUp = () => {
    this.dragging = false;
    this.lastInteract = performance.now();
    this.canvas.classList.remove('is-dragging');
  };

  private resize = () => {
    const rect = this.canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    const fov = (this.camera.fov * Math.PI) / 180;
    const needH = 3.45;
    const needW = 3.5;
    const distH = needH / 2 / Math.tan(fov / 2);
    const distW = needW / 2 / (Math.tan(fov / 2) * this.camera.aspect);
    const dist = Math.max(distH, distW) * 1.02;
    this.camera.position.set(0, 0.85, dist);
    this.camera.lookAt(0, -0.02, 0);
    this.camera.updateProjectionMatrix();
  };

  private loop = () => {
    if (this.disposed) return;
    this.raf = requestAnimationFrame(this.loop);
    const dt = Math.min(0.05, this.clock.getDelta());
    if (this.running) {
      const now = performance.now();
      if (!this.dragging) {
        this.rotY += this.velY;
        this.velY *= 0.93;
        if (!this.freeze && !this.interacted && now - this.lastInteract > 1400) {
          const target = -0.42 + 0.34 * Math.sin(now * 0.00055);
          this.rotY += (target - this.rotY) * 0.035;
        }
        this.rotX += (0.02 - this.rotX) * 0.04;
      }
      this.group.rotation.y = this.rotY;
      this.group.rotation.x = this.rotX;

      this.material.color.lerp(this.targetColor, 0.09);
      this.mix += (this.mixTarget - this.mix) * 0.12;
      this.uniforms.uMix.value = this.mix;
      if (this.mixTarget === 1 && this.mix > 0.995) {
        this.texA = this.texB;
        this.uniforms.uFrontA.value = this.texA;
        this.mix = 0;
        this.mixTarget = 0;
      }
      this.renderer.render(this.scene, this.camera);
      if (!this.readyFired) {
        this.readyFired = true;
        this.opts.onReady?.();
      }
      if (this.opts.onRotate) {
        const deg = ((-this.rotY * 180) / Math.PI) % 360;
        const norm = (deg + 360) % 360;
        const facing: 'front' | 'back' = Math.cos(this.rotY) >= 0 ? 'front' : 'back';
        this.opts.onRotate(Math.round(norm), facing);
      }
    }
  };

  setColor(hex: string) {
    this.targetColor.set(hex);
  }

  setDesign(design: string, dark: boolean) {
    this.texB = this.makeTex(design, dark);
    this.uniforms.uFrontB.value = this.texB;
    this.uniforms.uBackT.value = this.texB;
    this.mix = 0;
    this.mixTarget = 1;
  }

  setBack(on: boolean) {
    this.uniforms.uBackOn.value = on ? 1 : 0;
  }

  flip() {
    this.interacted = true;
    const target = Math.cos(this.rotY) >= 0 ? Math.PI : 0;
    this.animateTo(this.rotY + (target - this.rotY));
  }

  private animateTo(target: number) {
    const start = this.rotY;
    const t0 = performance.now();
    const dur = 900;
    const step = () => {
      const k = Math.min(1, (performance.now() - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      this.rotY = start + (target - start) * e;
      this.lastInteract = performance.now();
      if (k < 1 && !this.disposed) requestAnimationFrame(step);
    };
    step();
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    this.ro.disconnect();
    this.io.disconnect();
    this.canvas.removeEventListener('pointerdown', this.onDown);
    this.canvas.removeEventListener('pointermove', this.onMove);
    this.canvas.removeEventListener('pointerup', this.onUp);
    this.canvas.removeEventListener('pointercancel', this.onUp);
    this.canvas.removeEventListener('pointerleave', this.onUp);
    this.renderer.dispose();
    this.material.dispose();
    this.texA.dispose();
    this.texBack.dispose();
  }
}
