export type Colorway = { id: string; name: string; hex: string; dark: boolean };

export type Product = {
  id: string;
  name: string;
  design: string;
  price: number;
  side: 'front' | 'front-back';
  badge?: string;
  blurb: string;
  story: string;
  colors: string[];
};

export const COLORWAYS: Colorway[] = [
  { id: 'bone', name: 'Bone', hex: '#EDE7DA', dark: false },
  { id: 'ink', name: 'Ink', hex: '#1A1A1B', dark: true },
  { id: 'ash', name: 'Ash', hex: '#B4ADA0', dark: false },
  { id: 'signal', name: 'Signal', hex: '#D8412A', dark: true },
];

export const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

export const PRODUCTS: Product[] = [
  {
    id: 'halftone-sun',
    name: 'Halftone Sun',
    design: 'halftone-sun',
    price: 1499,
    side: 'front',
    badge: 'Drop 01',
    blurb: 'A dot-built sun that breaks into paper at the edges. Two passes, one ink.',
    story:
      'Drawn as a 34 by 34 dot grid and pulled through a 110T screen, so the sun dissolves into the cotton instead of ending on a hard line. The bigger the shirt, the more of the grid you can count.',
    colors: ['bone', 'ink', 'ash'],
  },
  {
    id: 'misregister',
    name: 'Misregister',
    design: 'misregister',
    price: 1499,
    side: 'front-back',
    badge: 'Back print',
    blurb: 'Three rings, deliberately off-register. Red, blue, black, none of them aligned.',
    story:
      'The press was set up wrong on purpose: each ring is pulled a few millimetres off the last, the way a rushed two-colour job comes out. Small registration mark printed on the back yoke.',
    colors: ['bone', 'ink', 'signal'],
  },
  {
    id: 'static-grid',
    name: 'Static Grid',
    design: 'static-grid',
    price: 1399,
    side: 'front',
    blurb: 'A grid that loses its nerve halfway down. Squares growing, then collapsing.',
    story:
      'Built from a single 16 by 16 grid where every cell was allowed to grow or shrink on its own. Printed in one pass, so the collapse is ink, not gradient.',
    colors: ['bone', 'ash', 'ink'],
  },
  {
    id: 'torn-proof',
    name: 'Torn Proof',
    design: 'tear-sheet',
    price: 1599,
    side: 'front',
    badge: 'New',
    blurb: 'A proof sheet torn out of the pad, printed exactly as it tore.',
    story:
      'We tore a proof sheet off the pad, taped it to the screen and exposed it as-is, ragged edge and all. The type is the note our printer wrote on it.',
    colors: ['bone', 'ink'],
  },
  {
    id: 'ink-bleed',
    name: 'Ink Bleed',
    design: 'ink-bleed',
    price: 1499,
    side: 'front',
    blurb: 'What ink does when the squeegee hesitates. Soft edges, no clean up.',
    story:
      'A flood pull left to sit too long on the screen, then printed before it dried. Every shirt catches the bleed at a different point, so no two are identical.',
    colors: ['bone', 'ash', 'signal'],
  },
  {
    id: 'press-proof',
    name: 'Press Proof',
    design: 'press-proof',
    price: 1699,
    side: 'front-back',
    badge: 'Limited 60',
    blurb: 'The sheet we print before we print anything. Crop marks, colour bar, all of it.',
    story:
      'The proof sheet every run starts with: crop marks, a registration target and a four-up colour bar. Printed once, in a run of sixty, then the screen was reclaimed.',
    colors: ['bone', 'ink'],
  },
];

export const colorById = (id: string): Colorway =>
  COLORWAYS.find((c) => c.id === id) ?? COLORWAYS[0];

export const productById = (id: string): Product | undefined =>
  PRODUCTS.find((p) => p.id === id);

export const formatINR = (n: number): string => '₹' + n.toLocaleString('en-IN');
