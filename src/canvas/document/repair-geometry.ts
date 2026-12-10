import type { ElementKinds } from "../elements/element.kinds";
import type { ElementPatch } from "../elements/element.types";
import type { CanvasDocument } from "./canvas-document";

const FALLBACK_SIZE = 100;
const GAP = 24;
const PER_ROW = 6;

const finite = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value);

/**
 * Fixes elements whose box isn't finite numbers: one of them makes the file's bounds NaN, so the
 * view shows nothing and every element placed afterwards lands at NaN too. A missing size takes the
 * kind's default; a lost position goes in a grid below the rest. Not an undo step.
 */
export function repairGeometry(doc: CanvasDocument, kinds: ElementKinds): void {
  const sized = new Map<string, ElementPatch>();
  const lost: string[] = [];
  let left = Infinity;
  let bottom = -Infinity;
  for (const id of doc.ids()) {
    const [x, y, w, h] = ["x", "y", "w", "h"].map((key) => doc.field(id, key));
    const type = doc.field(id, "type");
    const size = (typeof type === "string" && kinds.get(type)?.defaults.size) || null;
    const patch: ElementPatch = {};
    if (!finite(w) || w < 0) patch.w = size?.w ?? FALLBACK_SIZE;
    if (!finite(h) || h < 0) patch.h = size?.h ?? FALLBACK_SIZE;
    if (Object.keys(patch).length > 0) sized.set(id, patch);
    if (!finite(x) || !finite(y)) {
      lost.push(id);
      continue;
    }
    left = Math.min(left, x);
    bottom = Math.max(bottom, y + (patch.h ?? (h as number)));
  }
  if (sized.size === 0 && lost.length === 0) return;
  const startX = finite(left) ? left : 0;
  let y = finite(bottom) ? bottom + GAP * 4 : 0;
  for (let row = 0; row < lost.length; row += PER_ROW) {
    let x = startX;
    let rowHeight = 0;
    for (const id of lost.slice(row, row + PER_ROW)) {
      const patch = sized.get(id) ?? {};
      const w = patch.w ?? (doc.field(id, "w") as number);
      const h = patch.h ?? (doc.field(id, "h") as number);
      sized.set(id, { ...patch, x, y });
      x += w + GAP;
      rowHeight = Math.max(rowHeight, h);
    }
    y += rowHeight + GAP;
  }
  for (const [id, patch] of sized) doc.updateUntracked(id, patch);
}
