export type CartLine = { productId: string; design: string; color: string; size: string; qty: number };

const KEY = 'overprint.bag.v1';

export function loadCart(): CartLine[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((l) => l && typeof l.productId === 'string');
  } catch {
    return [];
  }
}

export function saveCart(lines: CartLine[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(lines));
  } catch {
    /* storage may be blocked; the bag just won't persist */
  }
}

export function addLine(line: CartLine): CartLine[] {
  const lines = loadCart();
  const hit = lines.find(
    (l) => l.productId === line.productId && l.color === line.color && l.size === line.size && l.design === line.design
  );
  if (hit) hit.qty = Math.min(9, hit.qty + line.qty);
  else lines.push(line);
  saveCart(lines);
  return lines;
}

export function setQty(index: number, qty: number): CartLine[] {
  const lines = loadCart();
  if (!lines[index]) return lines;
  if (qty <= 0) lines.splice(index, 1);
  else lines[index].qty = Math.min(9, qty);
  saveCart(lines);
  return lines;
}

export const cartCount = (lines: CartLine[]): number => lines.reduce((n, l) => n + l.qty, 0);
