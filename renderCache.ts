import { drawPlantSprite } from './renderPlants';
import {
  RenderSettings,
  SpriteDrawOpts,
  ZombieDrawOpts,
  darkenHex,
  drawRivetedPlate,
  drawShadedCircle,
  drawShadedRoundRect,
  lightenHex,
  makeLinearShade,
} from './renderTypes';
import { drawZombieSprite } from './renderZombies';
import {
  CANVAS_H,
  CANVAS_W,
  CELL_H,
  CELL_W,
  COLS,
  GRID_ORIGIN_X,
  GRID_ORIGIN_Y,
  ROWS,
} from './rules';
import { getQualityDpr } from './settings';
import type { EnemyId, GameSimulationState, PlantId } from './types';
import { WORLDS_BY_ID } from './worldsData';

type SurfaceCanvas = OffscreenCanvas | HTMLCanvasElement;

function createOffscreenSurface(w: number, h: number): SurfaceCanvas | null {
  if (typeof OffscreenCanvas !== 'undefined') {
    return new OffscreenCanvas(Math.max(1, Math.round(w)), Math.max(1, Math.round(h)));
  }
  if (typeof document !== 'undefined') {
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w));
    c.height = Math.max(1, Math.round(h));
    return c;
  }
  return null;
}

function get2dContext(surface: SurfaceCanvas): CanvasRenderingContext2D | null {
  return surface.getContext('2d') as CanvasRenderingContext2D | null;
}

// ==========================================
// 1. MULTI-LAYER STATIC BACKDROP + GRID CACHE
// ==========================================
interface BgCacheEntry {
  key: string;
  surface: SurfaceCanvas;
  dpr: number;
}

let cachedBg: BgCacheEntry | null = null;

function computeStaticGridSig(sim: GameSimulationState): string {
  let sig = '';
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const cell = sim.grid[r][c];
      sig += cell.hasWater ? 'W' : 'G';
      if (cell.hasBoostTile) sig += 'B';
      if (cell.hasPowerTile || cell.powerTileSymbol) sig += cell.powerTileSymbol ?? 'P';
      if (cell.hasMineCart) sig += 'M';
      sig += '|';
    }
  }
  return sig;
}

export function drawThemedHouse(
  ctx: CanvasRenderingContext2D,
  sim: GameSimulationState,
  pLight: string,
  pMid: string,
  pDark: string,
  accent: string,
  arch: string,
): void {
  const isNight = sim.timeOfDay !== 'day';
  const topY = GRID_ORIGIN_Y - 12; // 123
  const botY = GRID_ORIGIN_Y + ROWS * CELL_H + 10; // 665
  const houseH = botY - topY;
  const doorMidY = GRID_ORIGIN_Y + 2 * CELL_H + CELL_H * 0.5; // row 2 center (~395)

  // Categorize world architecture into rich house archetypes
  const isDesert = arch === 'pyramids' || arch === 'desert';
  const isNautical = arch === 'ships' || arch === 'beach' || arch === 'underwater';
  const isSciFi = arch === 'future' || arch === 'neon' || arch === 'moon';
  const isGothic = arch === 'medieval' || arch === 'dark' || arch === 'fairy' || arch === 'halloween';
  const isFrost = arch === 'frost' || arch === 'snowspring';
  const isIndustrial = arch === 'wild_west' || arch === 'steam' || arch === 'industrial';
  const isEastern = arch === 'jungle' || arch === 'asian' || arch === 'kungfu' || arch === 'heian' || arch === 'market' || arch === 'spring';

  const wallCol = isDesert
    ? '#e6c280'
    : isNautical
    ? '#92400e'
    : isSciFi
    ? '#334155'
    : isGothic
    ? '#475569'
    : isFrost
    ? '#7c4a2d'
    : isIndustrial
    ? '#9a3412'
    : isEastern
    ? '#dc2626'
    : '#f1f5f9';

  const trimCol = isDesert
    ? '#b45309'
    : isNautical
    ? '#fde68a'
    : isSciFi
    ? accent
    : isGothic
    ? '#1e293b'
    : isFrost
    ? '#e0f2fe'
    : isIndustrial
    ? '#d97706'
    : isEastern
    ? '#15803d'
    : '#7c2d12';

  const roofCol = isDesert
    ? '#d97706'
    : isNautical
    ? '#1e3a8a'
    : isSciFi
    ? '#0f172a'
    : isGothic
    ? '#312e81'
    : isFrost
    ? '#bae6fd'
    : isIndustrial
    ? '#475569'
    : isEastern
    ? '#0f766e'
    : '#b91c1c';

  const winGlow = isSciFi
    ? accent
    : isGothic
    ? '#c084fc'
    : isNight
    ? '#fde047'
    : '#bae6fd';

  ctx.save();

  // 1) Porch floor shadow & stone walkway steps connecting house doorway to lawn
  ctx.fillStyle = 'rgba(15,23,42,0.28)';
  ctx.fillRect(0, topY + 14, 152, houseH - 6);

  // Porch steps & welcome mat at row 2 doorway (x: 112..166)
  drawShadedRoundRect(ctx, 118, doorMidY - 58, 48, 116, 4, '#64748b', '#334155', 1.8, false);
  drawShadedRoundRect(ctx, 136, doorMidY - 52, 16, 104, 2, '#94a3b8', '#334155', 1.5, false);
  drawShadedRoundRect(ctx, 150, doorMidY - 46, 14, 92, 2, '#cbd5e1', '#475569', 1.4, false);
  // Welcome mat
  drawShadedRoundRect(
    ctx,
    120,
    doorMidY - 30,
    24,
    60,
    3,
    isDesert ? '#0284c7' : isSciFi ? '#0f172a' : '#b45309',
    '#451a03',
    1.5,
    false,
  );

  // 2) Main House Body Wall (x: 0..128)
  const wallGrad = makeLinearShade(ctx, 0, topY, 128, topY, wallCol);
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, topY, 126, houseH);
  ctx.strokeStyle = darkenHex(wallCol, 0.48);
  ctx.lineWidth = 2.4;
  ctx.strokeRect(-2, topY, 128, houseH);

  // Wall Cladding Details by Archetype
  ctx.lineWidth = 1.4;
  if (isDesert || isGothic) {
    // Chiseled stone/sandstone brick courses
    ctx.strokeStyle = isDesert ? 'rgba(146,64,14,0.35)' : 'rgba(15,23,42,0.42)';
    for (let y = topY + 26; y < botY - 12; y += 26) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(124, y);
      ctx.stroke();
      const offset = ((y / 26) % 2) * 28;
      for (let x = 22 + offset; x < 120; x += 56) {
        ctx.beginPath();
        ctx.moveTo(x, y - 26);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
    }
  } else if (isSciFi) {
    // Titanium hull panels + vertical cyan/neon circuit line
    for (let y = topY + 20; y < botY - 40; y += 68) {
      drawRivetedPlate(ctx, 8, y, 108, 56, 6, '#1e293b', '#0f172a', 1.6, accent);
    }
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(116, topY + 18);
    ctx.lineTo(116, botY - 18);
    ctx.stroke();
  } else if (isIndustrial) {
    // Riveted copper/brick workshop plating + brass gear emblem
    for (let y = topY + 18; y < botY - 36; y += 64) {
      drawRivetedPlate(ctx, 6, y, 110, 52, 4, '#7c2d12', '#431407', 1.6, '#fbbf24');
    }
    drawShadedCircle(ctx, 64, topY + 86, 22, '#d97706', '#78350f', 2);
    drawShadedCircle(ctx, 64, topY + 86, 9, '#451a03', '#78350f', 1.5, false);
  } else {
    // Clapboard horizontal wood/siding planks
    ctx.strokeStyle = darkenHex(wallCol, 0.25);
    for (let y = topY + 16; y < botY - 8; y += 18) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(124, y);
      ctx.stroke();
    }
  }

  // Masonry / Stone Plinth Foundation along bottom and right wall edge
  drawShadedRoundRect(ctx, 0, botY - 24, 130, 24, 3, isDesert ? '#b45309' : '#475569', '#1e293b', 2, false);

  // 3) Roof / Overhang / Eaves (x: 0..146, y: 54..topY+14)
  if (isDesert) {
    // Egyptian Temple Cornice + Sun-Scarab Frieze
    drawShadedRoundRect(ctx, 0, topY - 42, 142, 46, 4, '#eab308', '#854d0e', 2.4, true);
    for (let x = 14; x < 130; x += 24) {
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(x, topY - 34, 12, 26);
    }
    drawShadedCircle(ctx, 72, topY - 20, 14, '#fde047', '#92400e', 2);
  } else if (isSciFi) {
    // Chamfered Sci-Fi Command Roof + Rotating Radar Dish
    ctx.fillStyle = makeLinearShade(ctx, 0, topY - 54, 148, topY + 8, '#1e293b');
    ctx.beginPath();
    ctx.moveTo(0, topY - 54);
    ctx.lineTo(118, topY - 54);
    ctx.lineTo(148, topY + 4);
    ctx.lineTo(0, topY + 4);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = '#0f172a';
    ctx.stroke();
    ctx.fillStyle = accent;
    ctx.fillRect(10, topY - 10, 126, 5);
    // Roof comms spire
    drawShadedRoundRect(ctx, 48, topY - 82, 8, 28, 2, '#94a3b8', '#0f172a', 1.6);
    drawShadedCircle(ctx, 52, topY - 85, 6, accent, '#0f172a', 1.6);
  } else if (isEastern) {
    // Swept Pagoda Eaves with Jade Tiles
    ctx.fillStyle = makeLinearShade(ctx, 0, topY - 64, 152, topY + 10, roofCol);
    ctx.beginPath();
    ctx.moveTo(0, topY - 68);
    ctx.quadraticCurveTo(84, topY - 40, 156, topY - 12);
    ctx.quadraticCurveTo(138, topY + 12, 118, topY + 10);
    ctx.lineTo(0, topY + 10);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = '#042f2e';
    ctx.stroke();
    drawShadedCircle(ctx, 148, topY - 10, 6, '#facc15', '#854d0e', 1.5);
  } else {
    // Classic Pitched Shingle / Gothic / Snow Roof with Chimney
    // Brick Chimney
    drawShadedRoundRect(ctx, 22, topY - 88, 26, 46, 3, isFrost ? '#64748b' : '#991b1b', '#450a0a', 2);
    drawShadedRoundRect(ctx, 18, topY - 93, 34, 8, 2, '#cbd5e1', '#334155', 1.6);
    if (isIndustrial) {
      // Copper boiler smoke stack
      drawShadedRoundRect(ctx, 56, topY - 96, 14, 54, 4, '#b45309', '#451a03', 2);
    }

    ctx.fillStyle = makeLinearShade(ctx, 0, topY - 64, 146, topY + 12, roofCol);
    ctx.beginPath();
    ctx.moveTo(0, topY - 66);
    ctx.lineTo(148, topY + 6);
    ctx.lineTo(136, topY + 16);
    ctx.lineTo(0, topY + 16);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = darkenHex(roofCol, 0.45);
    ctx.stroke();

    // Shingle tier ribs
    ctx.strokeStyle = darkenHex(roofCol, 0.28);
    ctx.lineWidth = 1.4;
    for (let sy = topY - 46; sy <= topY; sy += 16) {
      ctx.beginPath();
      ctx.moveTo(0, sy);
      ctx.lineTo(126, sy + 10);
      ctx.stroke();
    }

    // Gothic battlements or Frost snow drifts + icicles
    if (isFrost) {
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(0, topY - 66);
      ctx.lineTo(148, topY + 6);
      ctx.quadraticCurveTo(116, topY + 16, 86, topY + 6);
      ctx.quadraticCurveTo(44, topY - 12, 0, topY - 44);
      ctx.closePath();
      ctx.fill();
      for (let ix = 16; ix < 134; ix += 24) {
        ctx.fillStyle = '#bae6fd';
        ctx.beginPath();
        ctx.moveTo(ix, topY + 14);
        ctx.lineTo(ix + 5, topY + 29);
        ctx.lineTo(ix + 10, topY + 14);
        ctx.closePath();
        ctx.fill();
      }
    } else if (isGothic) {
      for (let bx = 8; bx < 120; bx += 28) {
        drawShadedRoundRect(ctx, bx, topY - 78, 16, 16, 2, '#334155', '#0f172a', 1.6, false);
      }
    }
  }

  // 4) Bay Windows (Upper & Lower)
  const windowYs = [topY + 95, botY - 128];
  for (const wy of windowYs) {
    if (isNautical) {
      // Brass Porthole Window
      drawShadedCircle(ctx, 64, wy + 26, 28, '#d97706', '#78350f', 2.4);
      drawShadedCircle(ctx, 64, wy + 26, 20, winGlow, '#1e293b', 2);
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(44, wy + 26);
      ctx.lineTo(84, wy + 26);
      ctx.moveTo(64, wy + 6);
      ctx.lineTo(64, wy + 46);
      ctx.stroke();
    } else {
      // Shutters + Window Frame + Mullions
      drawShadedRoundRect(ctx, 18, wy - 2, 16, 62, 3, trimCol, darkenHex(trimCol, 0.4), 1.6);
      drawShadedRoundRect(ctx, 92, wy - 2, 16, 62, 3, trimCol, darkenHex(trimCol, 0.4), 1.6);
      drawShadedRoundRect(ctx, 34, wy, 58, 58, isGothic ? 16 : 5, winGlow, '#1e293b', 2.2);
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(63, wy + 2);
      ctx.lineTo(63, wy + 56);
      ctx.moveTo(36, wy + 29);
      ctx.lineTo(90, wy + 29);
      ctx.stroke();
      // Window Sill / Flowerbox
      drawShadedRoundRect(ctx, 30, wy + 56, 66, 9, 3, trimCol, '#1e293b', 1.6);
    }
  }

  // 5) Front Doorway Threshold at x ~ 112..126, centered on Row 2 (doorMidY)
  // Front Porch Canopy & Pillars
  drawShadedRoundRect(ctx, 118, doorMidY - 62, 22, 124, 5, darkenHex(roofCol, 0.15), '#0f172a', 2);
  // Sculpted Front Door recessed cleanly along patio edge
  drawShadedRoundRect(
    ctx,
    92,
    doorMidY - 46,
    34,
    92,
    isGothic ? 12 : 4,
    isSciFi ? '#0f172a' : isDesert ? '#0369a1' : '#78350f',
    '#1e293b',
    2.4,
  );
  // Door panels & Brass Knob
  drawShadedRoundRect(
    ctx,
    98,
    doorMidY - 36,
    20,
    28,
    3,
    isSciFi ? accent : darkenHex(trimCol, 0.12),
    '#1e293b',
    1.5,
    false,
  );
  drawShadedRoundRect(
    ctx,
    98,
    doorMidY + 6,
    20,
    28,
    3,
    isSciFi ? '#1e293b' : darkenHex(trimCol, 0.2),
    '#1e293b',
    1.5,
    false,
  );
  drawShadedCircle(ctx, 116, doorMidY, 4.2, '#facc15', '#78350f', 1.2);

  // Porch Lantern / Sconce beside door
  drawShadedCircle(ctx, 130, doorMidY - 56, 7.5, isNight ? '#fde047' : '#fef08a', '#78350f', 1.6);
  drawShadedCircle(ctx, 130, doorMidY + 56, 7.5, isNight ? '#fde047' : '#fef08a', '#78350f', 1.6);

  // Porch Guard Rails (top & bottom porch edge)
  drawShadedRoundRect(ctx, 124, topY + 6, 14, doorMidY - topY - 70, 3, '#e2e8f0', '#475569', 1.6, false);
  drawShadedRoundRect(ctx, 124, doorMidY + 64, 14, botY - doorMidY - 72, 3, '#e2e8f0', '#475569', 1.6, false);

  ctx.restore();
}

function drawStaticWorldAndGrid(
  ctx: CanvasRenderingContext2D,
  sim: GameSimulationState,
): void {
  const world = WORLDS_BY_ID[sim.worldId];
  const [pLight, pMid, pDark] = world?.palette ?? ['#4ade80', '#16a34a', '#14532d'];
  const accent = world?.acc ?? '#fde047';
  const arch = world?.arch ?? 'garden';

  ctx.fillStyle = sim.timeOfDay === 'night' ? '#0f172a' : pDark;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Sky gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, GRID_ORIGIN_Y);
  if (sim.timeOfDay === 'night') {
    skyGrad.addColorStop(0, '#070a19');
    skyGrad.addColorStop(1, pDark);
  } else if (sim.timeOfDay === 'twilight') {
    skyGrad.addColorStop(0, '#31105f');
    skyGrad.addColorStop(1, pMid);
  } else {
    skyGrad.addColorStop(0, '#0284c7');
    skyGrad.addColorStop(0.55, '#38bdf8');
    skyGrad.addColorStop(1, '#bae6fd');
  }
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, CANVAS_W, GRID_ORIGIN_Y + 8);

  // Mid-distance static architectural silhouettes
  if (arch === 'pyramids') {
    for (let k = -1; k < 5; k++) {
      const bx = 180 + k * 290;
      const peakX = bx + 115;
      const peakY = 26 + (k % 2) * 14;
      ctx.fillStyle = sim.timeOfDay === 'night' ? '#334155' : '#eab308';
      ctx.beginPath();
      ctx.moveTo(bx, GRID_ORIGIN_Y - 12);
      ctx.lineTo(peakX, peakY);
      ctx.lineTo(peakX + 26, GRID_ORIGIN_Y - 12);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = sim.timeOfDay === 'night' ? '#1e293b' : '#a16207';
      ctx.beginPath();
      ctx.moveTo(peakX, peakY);
      ctx.lineTo(bx + 240, GRID_ORIGIN_Y - 12);
      ctx.lineTo(peakX + 26, GRID_ORIGIN_Y - 12);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = sim.timeOfDay === 'night' ? '#64748b' : '#fef08a';
      ctx.beginPath();
      ctx.moveTo(peakX, peakY);
      ctx.lineTo(peakX - 18, peakY + 18);
      ctx.lineTo(peakX + 5, peakY + 18);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(120,53,15,0.28)';
      ctx.lineWidth = 1.3;
      for (let tier = 1; tier <= 4; tier++) {
        const t = tier / 5;
        const yTier = peakY + (GRID_ORIGIN_Y - 12 - peakY) * t;
        ctx.beginPath();
        ctx.moveTo(peakX - 115 * t, yTier);
        ctx.lineTo(peakX + 125 * t, yTier);
        ctx.stroke();
      }
    }
  } else if (arch === 'neon' || arch === 'future' || arch === 'modern') {
    for (let k = 0; k < 12; k++) {
      const bx = 140 + k * 96;
      const bh = 46 + ((k * 37) % 52);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(bx, GRID_ORIGIN_Y - bh, 66, bh);
      ctx.fillStyle = '#334155';
      ctx.fillRect(bx + 29, GRID_ORIGIN_Y - bh - 12, 4, 12);
      ctx.fillStyle = accent;
      ctx.fillRect(bx + 10, GRID_ORIGIN_Y - bh + 8, 46, 4);
      ctx.fillStyle = 'rgba(224,242,254,0.28)';
      for (let wy = GRID_ORIGIN_Y - bh + 18; wy < GRID_ORIGIN_Y - 14; wy += 12) {
        ctx.fillRect(bx + 12, wy, 14, 5);
        ctx.fillRect(bx + 38, wy, 14, 5);
      }
    }
  } else if (arch === 'ships' || arch === 'beach' || arch === 'underwater') {
    for (let k = 0; k < 4; k++) {
      const mx = 260 + k * 270;
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(mx, 34, 8, GRID_ORIGIN_Y - 34);
      ctx.fillRect(mx - 12, 46, 32, 6);
      ctx.fillStyle = 'rgba(241,245,249,0.52)';
      ctx.beginPath();
      ctx.moveTo(mx + 8, 42);
      ctx.quadraticCurveTo(mx + 68, 68, mx + 8, 98);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(15,23,42,0.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(mx + 4, 34);
      ctx.lineTo(mx - 42, GRID_ORIGIN_Y - 10);
      ctx.stroke();
    }
  } else {
    for (let k = 0; k < 10; k++) {
      const x = 160 + k * 114;
      const h = 48 + (k % 3) * 18;
      ctx.fillStyle = darkenHex(pDark, 0.12);
      ctx.beginPath();
      ctx.arc(x + 36, GRID_ORIGIN_Y - h, 36, Math.PI, 0);
      ctx.lineTo(x + 72, GRID_ORIGIN_Y);
      ctx.lineTo(x, GRID_ORIGIN_Y);
      ctx.closePath();
      ctx.fill();
      if (k % 2 === 0) {
        ctx.fillRect(x + 12, GRID_ORIGIN_Y - h - 22, 16, 22);
        ctx.fillRect(x + 44, GRID_ORIGIN_Y - h - 22, 16, 22);
      }
    }
  }

  // Rolling foreground ridge
  ctx.fillStyle = darkenHex(pDark, 0.2);
  ctx.beginPath();
  ctx.moveTo(0, GRID_ORIGIN_Y);
  for (let x = 0; x <= CANVAS_W + 120; x += 120) {
    ctx.lineTo(x, GRID_ORIGIN_Y - 22 - Math.abs(Math.sin(x * 0.012)) * 18);
  }
  ctx.lineTo(CANVAS_W, GRID_ORIGIN_Y);
  ctx.closePath();
  ctx.fill();

  // Foreground parapet / leafy border
  ctx.fillStyle = makeLinearShade(ctx, 0, GRID_ORIGIN_Y - 16, 0, GRID_ORIGIN_Y, pMid);
  ctx.fillRect(0, GRID_ORIGIN_Y - 16, CANVAS_W, 16);
  ctx.fillStyle = darkenHex(pDark, 0.42);
  ctx.fillRect(0, GRID_ORIGIN_Y - 3, CANVAS_W, 3);
  for (let hx = 140; hx < CANVAS_W; hx += 44) {
    if (arch === 'pyramids') {
      drawRivetedPlate(ctx, hx - 16, GRID_ORIGIN_Y - 20, 34, 14, 3, pLight, darkenHex(pDark, 0.35), 1.4, accent);
    } else {
      ctx.fillStyle = pMid;
      ctx.beginPath();
      ctx.arc(hx, GRID_ORIGIN_Y - 14, 15, Math.PI, 0);
      ctx.fill();
      ctx.strokeStyle = darkenHex(pDark, 0.35);
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
  }

  // Flagstone Patio (left column) & Masonry Curb Border
  ctx.fillStyle = makeLinearShade(ctx, 0, GRID_ORIGIN_Y, GRID_ORIGIN_X, GRID_ORIGIN_Y, '#475569');
  ctx.fillRect(0, GRID_ORIGIN_Y, GRID_ORIGIN_X, ROWS * CELL_H + 65);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1.6;
  for (let rowIdx = 0; rowIdx * 36 < ROWS * CELL_H + 60; rowIdx++) {
    const fy = GRID_ORIGIN_Y + rowIdx * 36;
    ctx.beginPath();
    ctx.moveTo(0, fy);
    ctx.lineTo(GRID_ORIGIN_X - 8, fy);
    ctx.stroke();
    const vx = rowIdx % 2 === 0 ? GRID_ORIGIN_X * 0.48 : GRID_ORIGIN_X * 0.28;
    ctx.beginPath();
    ctx.moveTo(vx, fy);
    ctx.lineTo(vx, fy + 36);
    ctx.stroke();
  }
  drawRivetedPlate(ctx, GRID_ORIGIN_X - 10, GRID_ORIGIN_Y, 10, ROWS * CELL_H, 2, '#94a3b8', '#334155', 1.6);

  // 2D HD Themed Player House on the left edge (doorway right at GAMEOVER_X = 118)
  drawThemedHouse(ctx, sim, pLight, pMid, pDark, accent, arch);

  ctx.fillStyle = sim.timeOfDay === 'night' ? '#0f172a' : darkenHex(pDark, 0.18);
  ctx.fillRect(GRID_ORIGIN_X + COLS * CELL_W, GRID_ORIGIN_Y, CANVAS_W - (GRID_ORIGIN_X + COLS * CELL_W), ROWS * CELL_H + 65);

  // Static 5x9 lawn tiles + tufts + boost/power tiles + mine rails
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const x = GRID_ORIGIN_X + c * CELL_W;
      const y = GRID_ORIGIN_Y + r * CELL_H;
      const cell = sim.grid[r][c];
      const even = (r + c) % 2 === 0;

      if (cell.hasWater) {
        ctx.fillStyle = even ? '#0284c7' : '#0369a1';
        ctx.fillRect(x, y, CELL_W, CELL_H);
      } else {
        const base = sim.timeOfDay === 'night' ? (even ? pMid : pDark) : even ? pLight : pMid;
        ctx.fillStyle = base;
        ctx.fillRect(x, y, CELL_W, CELL_H);
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.lineWidth = 1;
        ctx.strokeRect(x + 0.5, y + 0.5, CELL_W - 1, CELL_H - 1);

        const tuftColor = darkenHex(base, 0.22);
        ctx.strokeStyle = tuftColor;
        ctx.lineWidth = 1.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x + 18, y + CELL_H - 14);
        ctx.lineTo(x + 14, y + CELL_H - 23);
        ctx.moveTo(x + 20, y + CELL_H - 14);
        ctx.lineTo(x + 21, y + CELL_H - 25);
        ctx.moveTo(x + 22, y + CELL_H - 14);
        ctx.lineTo(x + 27, y + CELL_H - 21);
        if ((r * 7 + c * 3) % 2 === 0) {
          ctx.moveTo(x + CELL_W - 22, y + 24);
          ctx.lineTo(x + CELL_W - 25, y + 17);
          ctx.moveTo(x + CELL_W - 19, y + 24);
          ctx.lineTo(x + CELL_W - 16, y + 16);
        }
        ctx.stroke();
      }

      if (cell.hasBoostTile) {
        ctx.strokeStyle = accent;
        ctx.lineWidth = 3;
        ctx.strokeRect(x + 5, y + 5, CELL_W - 10, CELL_H - 10);
      }
      if (cell.hasPowerTile || cell.powerTileSymbol) {
        const sym = cell.powerTileSymbol;
        const borderCol = sym === 'beta' ? '#f472b6' : sym === 'gamma' ? '#facc15' : '#22d3ee';
        const fillCol = sym === 'beta' ? 'rgba(244,114,182,0.22)' : sym === 'gamma' ? 'rgba(250,204,21,0.22)' : 'rgba(34,211,238,0.22)';
        ctx.save();
        ctx.fillStyle = fillCol;
        ctx.fillRect(x + 8, y + 8, CELL_W - 16, CELL_H - 16);
        ctx.strokeStyle = borderCol;
        ctx.lineWidth = 2.6;
        ctx.strokeRect(x + 8, y + 8, CELL_W - 16, CELL_H - 16);
        ctx.beginPath();
        ctx.arc(x + CELL_W / 2, y + CELL_H / 2, 22, 0, Math.PI * 2);
        ctx.stroke();
        if (sym) {
          ctx.fillStyle = borderCol;
          ctx.font = 'bold 16px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(sym === 'alpha' ? 'α' : sym === 'beta' ? 'β' : 'γ', x + 20, y + 20);
        }
        ctx.restore();
      }
      if (cell.hasMineCart) {
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x + 15, y);
        ctx.lineTo(x + 15, y + CELL_H);
        ctx.moveTo(x + CELL_W - 15, y);
        ctx.lineTo(x + CELL_W - 15, y + CELL_H);
        ctx.stroke();
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 3;
        for (let ry = y + 12; ry < y + CELL_H; ry += 18) {
          ctx.beginPath();
          ctx.moveTo(x + 11, ry);
          ctx.lineTo(x + CELL_W - 11, ry);
          ctx.stroke();
        }
      }
    }
  }
}

export function blitStaticBackground(
  ctx: CanvasRenderingContext2D,
  sim: GameSimulationState,
  renderSettings?: RenderSettings,
): boolean {
  const isPerf = renderSettings?.quality === 'performance';
  const dpr = isPerf ? 1 : getQualityDpr(renderSettings?.quality ?? 'standard');
  const key = `${sim.worldId}|${sim.timeOfDay}|${dpr}|${computeStaticGridSig(sim)}`;

  if (!cachedBg || cachedBg.key !== key) {
    const surface = createOffscreenSurface(CANVAS_W * dpr, CANVAS_H * dpr);
    if (!surface) return false;
    const bgCtx = get2dContext(surface);
    if (!bgCtx) return false;
    bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawStaticWorldAndGrid(bgCtx, sim);
    cachedBg = { key, surface, dpr };
  }

  ctx.drawImage(cachedBg.surface as CanvasImageSource, 0, 0, CANVAS_W, CANVAS_H);
  return true;
}

// ==========================================
// 2. BOUNDED LRU SPRITE ATLAS CACHE
// ==========================================
interface AtlasEntry {
  surface: SurfaceCanvas;
  w: number;
  h: number;
  anchorX: number;
  anchorY: number;
}

const MAX_ATLAS_ENTRIES = 420;
const TWO_PI = Math.PI * 2;
const spriteAtlas = new Map<string, AtlasEntry>();

function touchOrInsertAtlas(key: string, entry: AtlasEntry): void {
  if (spriteAtlas.size >= MAX_ATLAS_ENTRIES) {
    // Evict oldest 1/4 entries cleanly in Map insertion order
    let removeCount = Math.floor(MAX_ATLAS_ENTRIES * 0.25);
    for (const k of spriteAtlas.keys()) {
      spriteAtlas.delete(k);
      removeCount--;
      if (removeCount <= 0) break;
    }
  }
  spriteAtlas.set(key, entry);
}

function getOrBakeAtlas(
  key: string,
  w: number,
  h: number,
  anchorX: number,
  anchorY: number,
  dpr: number,
  renderFn: (subCtx: CanvasRenderingContext2D) => void,
): AtlasEntry | null {
  const existing = spriteAtlas.get(key);
  if (existing) {
    spriteAtlas.delete(key);
    spriteAtlas.set(key, existing);
    return existing;
  }

  const surface = createOffscreenSurface(w * dpr, h * dpr);
  if (!surface) return null;
  const subCtx = get2dContext(surface);
  if (!subCtx) return null;
  subCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  renderFn(subCtx);

  const entry: AtlasEntry = { surface, w, h, anchorX, anchorY };
  touchOrInsertAtlas(key, entry);
  return entry;
}

export function drawCachedPlantSprite(
  ctx: CanvasRenderingContext2D,
  id: PlantId,
  x: number,
  y: number,
  scale: number,
  opts: SpriteDrawOpts,
  quality: RenderSettings['quality'] = 'standard',
): void {
  const isTransient =
    Boolean(opts.hitFlash) ||
    Boolean(opts.isPlantFood) ||
    (opts.attackAnim ?? 0) > 0 ||
    Boolean(opts.isDying) ||
    Boolean(opts.imitaterTint) ||
    opts.imitaterTimer !== undefined ||
    Boolean(opts.blinded) ||
    Boolean(opts.sheep) ||
    Boolean(opts.octoBound) ||
    Boolean(opts.netBound) ||
    (opts.cottonShieldRatio ?? 0) > 0;

  if (isTransient) {
    drawPlantSprite(ctx, id, x, y, scale, opts);
    return;
  }

  const dpr = quality === 'performance' ? 1 : 1.5;
  const qt = Math.floor(opts.time * 16) / 16;
  const hpTier =
    opts.hpRatio !== undefined ? (opts.hpRatio > 0.66 ? 3 : opts.hpRatio > 0.33 ? 2 : 1) : 3;
  const pc = opts.plantCol ?? 0;
  const colTier = id === 'red_stinger' ? (pc <= 2 ? 0 : pc <= 5 ? 1 : 2) : 0;

  const key = `P|${id}|${scale.toFixed(2)}|${dpr}|${qt}|${hpTier}|${opts.armed ? 1 : 0}|${opts.hidden ? 1 : 0}|${opts.grown ? 1 : 0}|${opts.folded ? 1 : 0}|${opts.fullSpan ? 1 : 0}|${opts.shadowPowered ? 1 : 0}|${opts.shadowShield ? 1 : 0}|${opts.petalsLit ?? 0}|${opts.avocadoStage ?? 1}|${opts.chomping ? 1 : 0}|${opts.permanentEmpowered ? 1 : 0}|${opts.charges ?? 0}|${opts.spikerockHits ?? 0}|${Math.ceil(opts.cobCooldown ?? 0)}|${opts.eclipsePhase ?? ''}|${colTier}`;

  const w = opts.fullSpan ? 168 : 164;
  const h = opts.fullSpan ? 360 : 172;
  const ax = w * 0.5;
  const ay = opts.fullSpan ? h * 0.5 : h * 0.54;

  const entry = getOrBakeAtlas(key, w, h, ax, ay, dpr, (subCtx) => {
    drawPlantSprite(subCtx, id, ax, ay, scale, { ...opts, time: qt });
  });

  if (!entry) {
    drawPlantSprite(ctx, id, x, y, scale, opts);
    return;
  }

  ctx.drawImage(entry.surface as CanvasImageSource, x - entry.anchorX, y - entry.anchorY, entry.w, entry.h);
}

export function drawCachedZombieSprite(
  ctx: CanvasRenderingContext2D,
  id: EnemyId,
  x: number,
  y: number,
  scale: number,
  opts: ZombieDrawOpts,
  isLarge: boolean,
  quality: RenderSettings['quality'] = 'standard',
): void {
  const isTransient =
    Boolean(opts.hitFlash) ||
    (opts.dyingProgress ?? 0) > 0 ||
    (opts.smashProgress ?? 0) > 0 ||
    Boolean(opts.isSmashingImpact) ||
    Boolean(opts.isBiting) ||
    Boolean(opts.isPunching) ||
    Boolean(opts.staffSpinning) ||
    Boolean(opts.confused) ||
    Boolean(opts.sleeping) ||
    Boolean(opts.flyingHeight) ||
    Boolean(opts.paragliding) ||
    (opts.trappedShellRatio ?? 0) > 0 ||
    Boolean(opts.isFrozenIceBlock) ||
    Boolean(opts.amberEncased) ||
    Boolean(opts.buttered) ||
    Boolean(opts.bubbled) ||
    Boolean(opts.burning);

  if (isTransient) {
    drawZombieSprite(ctx, id, x, y, scale, opts);
    return;
  }

  const dpr = quality === 'performance' ? 1 : 1.5;
  const rawPhase = opts.walkPhase ?? 0;
  const normPhase = ((rawPhase % TWO_PI) + TWO_PI) % TWO_PI;
  const phaseIdx = Math.floor((normPhase / TWO_PI) * 24) % 24;
  const quantWalk = (phaseIdx / 24) * TWO_PI;

  const armorTier = opts.hasArmor
    ? (opts.armorRatio ?? 1) > 0.66
      ? 3
      : (opts.armorRatio ?? 1) > 0.33
      ? 2
      : 1
    : 0;
  const shieldTier = opts.hasShield ? ((opts.shieldRatio ?? 1) > 0.5 ? 2 : 1) : 0;

  const key = `Z|${id}|${scale.toFixed(2)}|${dpr}|${phaseIdx}|${armorTier}|${shieldTier}|${opts.enraged ? 1 : 0}|${opts.hasPole ? 1 : 0}|${(opts.poisonStacks ?? 0) > 0 ? 1 : 0}|${opts.slowed ? 1 : 0}|${opts.frozen ? 1 : 0}|${opts.underground ? 1 : 0}|${opts.submerged ? 1 : 0}|${opts.invisible ? 1 : 0}|${opts.impThrown ? 1 : 0}|${opts.shrunk ? 1 : 0}|${opts.sunInfected ? 1 : 0}|${opts.hypnotized ? 1 : 0}|${opts.camouflaged ? 1 : 0}|${opts.walkingRight ? 1 : 0}|${opts.inked ? 1 : 0}|${opts.sapped ? 1 : 0}|${opts.tearBlinded ? 1 : 0}|${opts.bossPhase ?? 1}`;

  const w = isLarge ? 260 : 172;
  const h = isLarge ? 260 : 184;
  const ax = w * 0.5;
  const ay = isLarge ? h * 0.67 : h * 0.64;

  const entry = getOrBakeAtlas(key, w, h, ax, ay, dpr, (subCtx) => {
    drawZombieSprite(subCtx, id, ax, ay, scale, {
      ...opts,
      walkPhase: quantWalk,
      time: 0,
    });
  });

  if (!entry) {
    drawZombieSprite(ctx, id, x, y, scale, opts);
    return;
  }

  ctx.drawImage(entry.surface as CanvasImageSource, x - entry.anchorX, y - entry.anchorY, entry.w, entry.h);
}

export function drawCachedLawnmower(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  quality: RenderSettings['quality'] = 'standard',
): void {
  const dpr = quality === 'performance' ? 1 : getQualityDpr(quality ?? 'standard');
  const key = `MOWER|${dpr}`;
  const w = 78;
  const h = 68;
  const ax = 40;
  const ay = 38;
  const entry = getOrBakeAtlas(key, w, h, ax, ay, dpr, (subCtx) => {
    subCtx.fillStyle = 'rgba(0,0,0,0.24)';
    subCtx.beginPath();
    subCtx.ellipse(ax, ay + 20, 28, 8, 0, 0, TWO_PI);
    subCtx.fill();

    subCtx.strokeStyle = '#e2e8f0';
    subCtx.lineWidth = 3.2;
    subCtx.lineCap = 'round';
    subCtx.beginPath();
    subCtx.moveTo(ax - 16, ay - 4);
    subCtx.lineTo(ax - 30, ay - 28);
    subCtx.lineTo(ax - 22, ay - 30);
    subCtx.stroke();
    subCtx.strokeStyle = '#1e293b';
    subCtx.lineWidth = 4.2;
    subCtx.beginPath();
    subCtx.moveTo(ax - 27, ay - 29);
    subCtx.lineTo(ax - 21, ay - 30);
    subCtx.stroke();

    subCtx.beginPath();
    subCtx.moveTo(ax - 23, ay + 10);
    subCtx.lineTo(ax - 21, ay - 10);
    subCtx.lineTo(ax + 12, ay - 11);
    subCtx.lineTo(ax + 25, ay + 2);
    subCtx.lineTo(ax + 24, ay + 11);
    subCtx.closePath();
    subCtx.fillStyle = makeLinearShade(subCtx, ax - 22, ay - 11, ax + 24, ay + 11, '#ef4444');
    subCtx.fill();
    subCtx.lineWidth = 2.2;
    subCtx.strokeStyle = '#7f1d1d';
    subCtx.stroke();

    subCtx.fillStyle = '#f8fafc';
    subCtx.fillRect(ax - 14, ay - 4, 24, 4);
    drawShadedRoundRect(subCtx, ax + 20, ay + 2, 7, 10, 3, '#cbd5e1', '#334155', 1.5, false);

    drawShadedRoundRect(subCtx, ax - 12, ay - 21, 23, 12, 4, '#334155', '#0f172a', 1.8);
    subCtx.strokeStyle = '#64748b';
    subCtx.lineWidth = 1.2;
    subCtx.beginPath();
    subCtx.moveTo(ax - 9, ay - 17);
    subCtx.lineTo(ax + 8, ay - 17);
    subCtx.moveTo(ax - 9, ay - 13);
    subCtx.lineTo(ax + 8, ay - 13);
    subCtx.stroke();
    drawShadedCircle(subCtx, ax, ay - 22, 5.5, '#e2e8f0', '#334155', 1.4, false);

    for (const [wx, wr] of [
      [ax - 14, 9],
      [ax + 14, 8],
    ] as const) {
      drawShadedCircle(subCtx, wx, ay + 12, wr, '#1e293b', '#0f172a', 1.6);
      drawShadedCircle(subCtx, wx, ay + 12, wr * 0.46, '#e2e8f0', '#475569', 1.2, false);
    }
  });
  if (entry) {
    ctx.drawImage(entry.surface as CanvasImageSource, x - entry.anchorX, y - entry.anchorY, entry.w, entry.h);
  }
}

export function clearRenderCaches(): void {
  cachedBg = null;
  spriteAtlas.clear();
}
