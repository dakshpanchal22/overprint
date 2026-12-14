export type InkSet = { ink: string; accent: string; blue: string; paper: string };

const S = 1024;

const inkFor = (dark: boolean): InkSet =>
  dark
    ? { ink: '#EFE9DC', accent: '#FF6A3D', blue: '#7C8BFF', paper: '#1A1A1B' }
    : { ink: '#141413', accent: '#FF3D1F', blue: '#1B2BFF', paper: '#EDE7DA' };

const cache = new Map<string, HTMLCanvasElement>();

function canvas(): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = S;
  c.height = S;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, S, S);
  return [c, ctx];
}

function mono(ctx: CanvasRenderingContext2D, size: number, weight = 700) {
  ctx.font = `${weight} ${size}px 'Space Mono', ui-monospace, monospace`;
}

function display(ctx: CanvasRenderingContext2D, size: number) {
  ctx.font = `400 ${size}px 'Archivo Black', 'Arial Black', sans-serif`;
}

/* 1 — halftone sun */
function halftoneSun(ctx: CanvasRenderingContext2D, ink: InkSet) {
  const grid = 34;
  const cell = S / grid;
  ctx.fillStyle = ink.accent;
  ctx.beginPath();
  ctx.arc(S / 2 + 26, S / 2 + 26, S * 0.34, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = ink.ink;
  for (let y = 0; y < grid; y++) {
    for (let x = 0; x < grid; x++) {
      const cx = (x + 0.5) / grid;
      const cy = (y + 0.5) / grid;
      const d = Math.hypot(cx - 0.5, cy - 0.5) * 2;
      const r = Math.pow(Math.max(0, 1 - d), 1.35) * 0.96;
      if (r < 0.04) continue;
      ctx.beginPath();
      ctx.arc(cx * S, cy * S, r * cell * 0.66, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.fillStyle = ink.paper;
  ctx.beginPath();
  ctx.arc(S / 2 + 26, S / 2 + 26, S * 0.155, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = ink.ink;
  ctx.textAlign = 'center';
  display(ctx, 64);
  ctx.fillText('HALFTONE SUN', S / 2, S * 0.955);
  mono(ctx, 26);
  ctx.fillText('OVERPRINT · 01', S / 2, S * 0.04);
}

/* 2 — misregister */
function misregister(ctx: CanvasRenderingContext2D, ink: InkSet) {
  const cx = S / 2;
  const cy = S * 0.44;
  const r = S * 0.29;
  const ring = (dx: number, dy: number, color: string, lw: number) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.arc(cx + dx, cy + dy, r, 0, Math.PI * 2);
    ctx.stroke();
  };
  ring(14, 12, ink.accent, 46);
  ring(-11, -9, ink.blue, 40);
  ring(0, 0, ink.ink, 34);

  ctx.fillStyle = ink.ink;
  ctx.beginPath();
  ctx.arc(cx, cy, S * 0.085, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = ink.paper;
  ctx.beginPath();
  ctx.arc(cx + 8, cy - 6, S * 0.028, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = ink.ink;
  ctx.textAlign = 'center';
  display(ctx, 92);
  ctx.fillText('MISREGISTER', S / 2, S * 0.87);
  mono(ctx, 24);
  ctx.fillText('OFF-REGISTER BY DESIGN', S / 2, S * 0.925);

  // registration cross, top left
  ctx.strokeStyle = ink.ink;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(S * 0.1, S * 0.06);
  ctx.lineTo(S * 0.1, S * 0.13);
  ctx.moveTo(S * 0.065, S * 0.095);
  ctx.lineTo(S * 0.135, S * 0.095);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(S * 0.1, S * 0.095, 22, 0, Math.PI * 2);
  ctx.stroke();
}

/* 3 — static grid */
function staticGrid(ctx: CanvasRenderingContext2D, ink: InkSet) {
  const n = 16;
  const cell = S / n;
  let seed = 7;
  const rnd = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  ctx.fillStyle = ink.accent;
  ctx.fillRect(0, S * 0.5 - cell * 0.16, S, cell * 0.32);

  ctx.fillStyle = ink.ink;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const grow = 1 - Math.abs(y / n - 0.34) * 1.5;
      const s = Math.max(0.06, grow * (0.3 + rnd() * 0.7));
      const w = cell * s;
      ctx.fillRect(x * cell + (cell - w) / 2, y * cell + (cell - w) / 2, w, w);
    }
  }
  ctx.fillStyle = ink.ink;
  ctx.textAlign = 'left';
  mono(ctx, 26);
  ctx.fillText('STATIC GRID / 16×16', cell * 0.6, S * 0.965);
}

/* 4 — torn proof sheet */
function tearSheet(ctx: CanvasRenderingContext2D, ink: InkSet) {
  ctx.save();
  ctx.translate(S / 2, S / 2);
  ctx.rotate(-0.045);
  ctx.translate(-S / 2, -S / 2);

  ctx.beginPath();
  ctx.moveTo(S * 0.17, S * 0.12);
  ctx.lineTo(S * 0.83, S * 0.09);
  ctx.lineTo(S * 0.84, S * 0.83);
  // torn bottom edge
  let x = S * 0.84;
  let y = S * 0.83;
  ctx.lineTo(x, y);
  while (x > S * 0.17) {
    x -= S * 0.035;
    y = S * 0.83 + (Math.sin(x * 0.05) * 0.5 + Math.random() * 0.5) * S * 0.035;
    ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = ink.paper;
  ctx.fill();
  ctx.lineWidth = 10;
  ctx.strokeStyle = ink.ink;
  ctx.stroke();

  ctx.fillStyle = ink.ink;
  ctx.textAlign = 'center';
  display(ctx, 150);
  ctx.fillText('TORN', S / 2, S * 0.44);
  display(ctx, 150);
  ctx.fillText('PROOF', S / 2, S * 0.63);
  mono(ctx, 26);
  ctx.fillText('EXPOSED AS TORN', S / 2, S * 0.72);
  ctx.restore();
}

/* 5 — ink bleed */
function inkBleed(ctx: CanvasRenderingContext2D, ink: InkSet) {
  const blobs: [number, number, number, number][] = [
    [0.42, 0.4, 0.34, 0.95],
    [0.6, 0.52, 0.26, 0.8],
    [0.5, 0.62, 0.3, 0.7],
    [0.36, 0.56, 0.2, 0.6],
    [0.66, 0.36, 0.18, 0.5],
  ];
  for (const [bx, by, br, a] of blobs) {
    const g = ctx.createRadialGradient(bx * S, by * S, 0, bx * S, by * S, br * S);
    g.addColorStop(0, ink.ink);
    g.addColorStop(0.62, ink.ink);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = a;
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(bx * S, by * S, br * S, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  const g2 = ctx.createRadialGradient(S * 0.58, S * 0.58, 0, S * 0.58, S * 0.58, S * 0.2);
  g2.addColorStop(0, ink.accent);
  g2.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g2;
  ctx.beginPath();
  ctx.arc(S * 0.58, S * 0.58, S * 0.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = ink.paper;
  ctx.textAlign = 'center';
  display(ctx, 74);
  ctx.fillText('INK BLEED', S / 2, S * 0.87);
  ctx.fillStyle = ink.ink;
  mono(ctx, 22);
  ctx.fillText('NO TWO THE SAME', S / 2, S * 0.925);
}

/* 6 — press proof */
function pressProof(ctx: CanvasRenderingContext2D, ink: InkSet) {
  const m = S * 0.12;
  ctx.strokeStyle = ink.ink;
  ctx.lineWidth = 5;
  // crop marks
  const crop = (x: number, y: number, sx: number, sy: number) => {
    ctx.beginPath();
    ctx.moveTo(x + sx * 60, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + sy * 60);
    ctx.stroke();
  };
  crop(m, m, 1, 1);
  crop(S - m, m, -1, 1);
  crop(m, S - m, 1, -1);
  crop(S - m, S - m, -1, -1);

  // registration target
  const cx = S / 2;
  const cy = S * 0.42;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(cx, cy, S * 0.15, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, S * 0.07, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx - S * 0.21, cy);
  ctx.lineTo(cx + S * 0.21, cy);
  ctx.moveTo(cx, cy - S * 0.21);
  ctx.lineTo(cx, cy + S * 0.21);
  ctx.stroke();

  // colour bar
  const bw = S * 0.5 / 4;
  const by = S * 0.72;
  const cols = [ink.ink, ink.accent, ink.blue, ink.ink];
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = cols[i];
    ctx.globalAlpha = i === 3 ? 0.55 : 1;
    ctx.fillRect(S * 0.25 + i * bw, by, bw, S * 0.07);
  }
  ctx.globalAlpha = 1;

  ctx.fillStyle = ink.ink;
  ctx.textAlign = 'center';
  display(ctx, 86);
  ctx.fillText('PRESS PROOF', S / 2, S * 0.9);
  mono(ctx, 24);
  ctx.fillText('CROP · REGISTER · PULL', S / 2, S * 0.945);
}

const DRAW: Record<string, (ctx: CanvasRenderingContext2D, ink: InkSet) => void> = {
  'halftone-sun': halftoneSun,
  misregister,
  'static-grid': staticGrid,
  'tear-sheet': tearSheet,
  'ink-bleed': inkBleed,
  'press-proof': pressProof,
};

export function printCanvas(id: string, dark = false): HTMLCanvasElement {
  const key = `${id}:${dark ? 'd' : 'l'}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const [c, ctx] = canvas();
  const fn = DRAW[id] ?? halftoneSun;
  fn(ctx, inkFor(dark));
  cache.set(key, c);
  return c;
}

export function printDataURL(id: string, dark = false): string {
  return printCanvas(id, dark).toDataURL('image/png');
}
