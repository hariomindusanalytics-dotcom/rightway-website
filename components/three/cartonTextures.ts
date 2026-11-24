import * as THREE from "three";

const NAVY = "#003058";
const LEAF = "#7AB800";
const BOARD = "#fbfbf8";
const PX = 512; // texture pixels per world unit

type Face = "front" | "back" | "side" | "top";
export type CartonVariant = "classic" | "leaf";

const displayFont = () => {
  if (typeof window === "undefined") return "sans-serif";
  const v = getComputedStyle(document.documentElement).getPropertyValue("--font-poppins").trim();
  return v || "sans-serif";
};

function canvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = Math.round(w * PX);
  c.height = Math.round(h * PX);
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = BOARD;
  ctx.fillRect(0, 0, c.width, c.height);
  return { c, ctx, W: c.width, H: c.height };
}

function tri(ctx: CanvasRenderingContext2D, pts: [number, number][], color: string) {
  ctx.beginPath();
  ctx.moveTo(...pts[0]);
  pts.slice(1).forEach((p) => ctx.lineTo(...p));
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function dots(ctx: CanvasRenderingContext2D, x: number, y: number, cols: number, rows: number, gap: number) {
  ctx.fillStyle = "rgba(0,48,88,0.18)";
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    ctx.beginPath();
    ctx.arc(x + i * gap, y + j * gap, gap * 0.14, 0, Math.PI * 2);
    ctx.fill();
  }
}

function corners(ctx: CanvasRenderingContext2D, W: number, H: number, variant: CartonVariant, scale = 1) {
  const big = Math.min(W, H) * 0.46 * scale;
  const small = big * 0.5;
  const [a, b] = variant === "classic" ? [NAVY, LEAF] : [LEAF, NAVY];
  // top-right
  tri(ctx, [[W, 0], [W - big, 0], [W, big]], a);
  tri(ctx, [[W, 0], [W - small, 0], [W, small]], b);
  // bottom-left
  tri(ctx, [[0, H], [big, H], [0, H - big]], b);
  tri(ctx, [[0, H], [small, H], [0, H - small]], a);
}

function drawFace(face: Face, w: number, h: number, logo: HTMLImageElement, variant: CartonVariant) {
  const { c, ctx, W, H } = canvas(w, h);
  const font = displayFont();

  if (face === "front" || face === "back") {
    corners(ctx, W, H, variant);
    dots(ctx, W * 0.1, H * 0.08, 6, 4, W * 0.05);
    const lw = W * 0.74;
    const lh = (lw * logo.height) / logo.width;
    ctx.drawImage(logo, (W - lw) / 2, H * 0.36 - lh / 2, lw, lh);
    ctx.fillStyle = LEAF;
    ctx.fillRect(W / 2 - W * 0.06, H * 0.36 + lh / 2 + H * 0.04, W * 0.12, H * 0.008);
    ctx.textAlign = "center";
    ctx.fillStyle = NAVY;
    ctx.font = `600 ${Math.round(W * 0.085)}px ${font}`;
    ctx.fillText(face === "front" ? "PREMIUM" : "PRECISION", W / 2, H * 0.56);
    ctx.fillText(face === "front" ? "PACKAGING" : "PRINTING", W / 2, H * 0.56 + W * 0.1);
    ctx.font = `500 ${Math.round(W * 0.038)}px ${font}`;
    ctx.fillStyle = "rgba(0,48,88,0.65)";
    ctx.fillText("Pharma  ·  Cosmetics  ·  FMCG", W / 2, H * 0.56 + W * 0.19);
  } else if (face === "side") {
    corners(ctx, W, H, variant, 0.9);
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `700 ${Math.round(W * 0.2)}px ${font}`;
    ctx.fillStyle = NAVY;
    ctx.fillText("RIGHT", -W * 0.29, 0);
    ctx.fillStyle = LEAF;
    ctx.fillText("WAY", W * 0.42, 0);
    ctx.restore();
  } else {
    ctx.strokeStyle = "rgba(0,48,88,0.12)";
    ctx.lineWidth = Math.max(2, W * 0.006);
    ctx.setLineDash([W * 0.03, W * 0.02]);
    ctx.strokeRect(W * 0.08, H * 0.12, W * 0.84, H * 0.76);
    ctx.setLineDash([]);
    tri(ctx, [[0, 0], [W * 0.18, 0], [0, H * 0.4]], variant === "classic" ? LEAF : NAVY);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Materials in BoxGeometry face order: +x, -x, +y, -y, +z, -z */
export function cartonMaterials(size: [number, number, number], logo: HTMLImageElement, variant: CartonVariant) {
  const [w, h, d] = size;
  const mat = (map: THREE.Texture) => new THREE.MeshStandardMaterial({ map, roughness: 0.42, metalness: 0.02 });
  const side = drawFace("side", d, h, logo, variant);
  const top = drawFace("top", w, d, logo, variant);
  return [
    mat(side),
    mat(side),
    mat(top),
    mat(top),
    mat(drawFace("front", w, h, logo, variant)),
    mat(drawFace("back", w, h, logo, variant)),
  ];
}
