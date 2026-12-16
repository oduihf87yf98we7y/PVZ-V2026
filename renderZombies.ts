import { WORLDS_BY_ID } from './worldsData';
import { ALL_ENEMIES_DB } from './zombiesData';
import {
  ZombieDrawOpts,
  darkenHex,
  drawArticulatedEyes,
  drawBruiseCracks,
  drawContactShadow,
  drawFlameTongue,
  drawHydraulicPiston,
  drawPointedPetal,
  drawRibbedFruitBody,
  drawRivetedPlate,
  drawShadedCircle,
  drawShadedRoundRect,
  drawTaperedLimb,
  lightenHex,
  makeLinearShade,
  makeRadialShade,
} from './renderTypes';
import type { EnemyId, ZombieDef } from './types';

export function drawArmorPieceGeometry(
  ctx: CanvasRenderingContext2D,
  kind: NonNullable<ZombieDef['armorType']> | 'generic',
  s: number,
  ratio = 1,
): void {
  if (kind === 'cone') {
    // Sculpted road cone seated cleanly on skull crown with flanged square base & reflective band
    drawShadedRoundRect(ctx, -s * 0.34, -s * 0.56, s * 0.62, s * 0.09, 3, '#ea580c', '#7c2d12', 2);
    ctx.beginPath();
    ctx.moveTo(-s * 0.27, -s * 0.54);
    ctx.lineTo(s * 0.2, -s * 0.54);
    ctx.lineTo(s * 0.04, -s * 1.08);
    ctx.lineTo(-s * 0.11, -s * 1.08);
    ctx.closePath();
    ctx.fillStyle = makeLinearShade(ctx, -s * 0.22, -s, s * 0.22, -s * 0.5, '#f97316');
    ctx.fill();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#7c2d12';
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.beginPath();
    ctx.moveTo(-s * 0.14, -s * 0.87);
    ctx.lineTo(s * 0.07, -s * 0.87);
    ctx.lineTo(s * 0.11, -s * 0.73);
    ctx.lineTo(-s * 0.18, -s * 0.73);
    ctx.closePath();
    ctx.fill();
    drawBruiseCracks(ctx, ratio, s * 0.22, s * 0.24, '#7c2d12');
  } else if (kind === 'bucket') {
    // Dented galvanized steel bucket seated down onto brow with paint rim & dangling wire handle
    ctx.beginPath();
    ctx.moveTo(-s * 0.28, -s * 0.5);
    ctx.lineTo(-s * 0.33, -s * 0.9);
    ctx.lineTo(s * 0.25, -s * 0.9);
    ctx.lineTo(s * 0.2, -s * 0.5);
    ctx.closePath();
    ctx.fillStyle = makeLinearShade(ctx, -s * 0.32, -s * 0.9, s * 0.26, -s * 0.5, '#94a3b8');
    ctx.fill();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#334155';
    ctx.stroke();
    // Vertical steel seam & top beaded rim
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-s * 0.04, -s * 0.86);
    ctx.lineTo(-s * 0.04, -s * 0.53);
    ctx.stroke();
    drawShadedRoundRect(ctx, -s * 0.35, -s * 0.92, s * 0.62, s * 0.08, 3, '#cbd5e1', '#334155', 1.8);
    // Curved wire bail handle hanging over face
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(-s * 0.04, -s * 0.52, s * 0.25, 0.12, Math.PI - 0.12);
    ctx.stroke();
    ctx.save();
    ctx.translate(-s * 0.04, -s * 0.68);
    drawBruiseCracks(ctx, ratio, s * 0.24, s * 0.18, '#1e293b');
    ctx.restore();
  } else if (kind === 'helmet') {
    // Sculpted football/combat helmet with ear-pad badge, racing stripe & steel wire faceguard cage
    ctx.beginPath();
    ctx.arc(-s * 0.04, -s * 0.52, s * 0.31, Math.PI * 0.88, Math.PI * 2.08);
    ctx.lineTo(s * 0.24, -s * 0.32);
    ctx.quadraticCurveTo(s * 0.14, -s * 0.3, s * 0.1, -s * 0.42);
    ctx.lineTo(-s * 0.28, -s * 0.44);
    ctx.closePath();
    ctx.fillStyle = makeRadialShade(ctx, -s * 0.06, -s * 0.62, s * 0.34, '#dc2626');
    ctx.fill();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#7f1d1d';
    ctx.stroke();
    // Top center white racing stripe & side star badge
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(-s * 0.04, -s * 0.52, s * 0.26, Math.PI * 1.28, Math.PI * 1.72);
    ctx.stroke();
    drawShadedCircle(ctx, s * 0.08, -s * 0.49, s * 0.06, '#f8fafc', '#7f1d1d', 1.3, false);
    // Steel faceguard bars in front of snout
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2.1;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-s * 0.18, -s * 0.48);
    ctx.lineTo(-s * 0.35, -s * 0.42);
    ctx.lineTo(-s * 0.33, -s * 0.3);
    ctx.lineTo(-s * 0.12, -s * 0.34);
    ctx.moveTo(-s * 0.34, -s * 0.36);
    ctx.lineTo(-s * 0.14, -s * 0.4);
    ctx.stroke();
    ctx.save();
    ctx.translate(-s * 0.04, -s * 0.64);
    drawBruiseCracks(ctx, ratio, s * 0.2, s * 0.16, '#450a0a');
    ctx.restore();
  } else if (kind === 'plate' || kind === 'sphere') {
    const isSphere = kind === 'sphere';
    if (isSphere) {
      ctx.beginPath();
      ctx.arc(-s * 0.04, -s * 0.48, s * 0.33, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(125,211,252,0.36)';
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = '#bae6fd';
      ctx.stroke();
      drawShadedRoundRect(ctx, -s * 0.26, -s * 0.24, s * 0.44, s * 0.08, 3, '#94a3b8', '#334155', 1.6);
    } else {
      drawRivetedPlate(ctx, -s * 0.3, -s * 0.78, s * 0.54, s * 0.38, 8, '#64748b', '#1e293b', 2.2, '#e2e8f0');
      drawShadedRoundRect(ctx, -s * 0.26, -s * 0.56, s * 0.24, s * 0.09, 2, '#0f172a', '#475569', 1.3, false);
    }
  } else if (kind === 'brick') {
    // Stacked 3-brick masonry helmet with recessed mortar seams
    drawShadedRoundRect(ctx, -s * 0.32, -s * 0.68, s * 0.28, s * 0.18, 2, '#dc2626', '#450a0a', 1.9);
    drawShadedRoundRect(ctx, -s * 0.02, -s * 0.68, s * 0.26, s * 0.18, 2, '#b91c1c', '#450a0a', 1.9);
    drawShadedRoundRect(ctx, -s * 0.2, -s * 0.87, s * 0.34, s * 0.19, 2, '#ef4444', '#450a0a', 2.0);
    ctx.save();
    ctx.translate(-s * 0.04, -s * 0.68);
    drawBruiseCracks(ctx, ratio, s * 0.26, s * 0.18, '#450a0a');
    ctx.restore();
  } else if (kind === 'crystal') {
    for (const [dx, rot, h] of [
      [-s * 0.14, -0.38, s * 0.34],
      [s * 0.06, 0.34, s * 0.34],
      [-s * 0.04, 0, s * 0.45],
    ] as const) {
      drawPointedPetal(ctx, dx, -s * 0.5, rot, h, s * 0.13, '#38bdf8', '#0284c7', '#e0f2fe', 1.8);
    }
  } else if (kind === 'hive') {
    drawRibbedFruitBody(ctx, -s * 0.04, -s * 0.72, s * 0.26, s * 0.24, '#facc15', '#854d0e', 5, '#b45309');
    drawShadedCircle(ctx, -s * 0.04, -s * 0.68, s * 0.075, '#451a03', '#854d0e', 1.2, false);
  } else if (kind === 'newspaper') {
    // Open folded broadsheet with banner headline, grayscale photo & news columns
    ctx.save();
    ctx.rotate(-0.08);
    drawShadedRoundRect(ctx, -s * 0.58, -s * 0.32, s * 0.4, s * 0.58, 3, '#f8fafc', '#334155', 2);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(-s * 0.53, -s * 0.26, s * 0.3, s * 0.08);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(-s * 0.53, -s * 0.14, s * 0.15, s * 0.15);
    ctx.fillRect(-s * 0.34, -s * 0.14, s * 0.11, s * 0.04);
    ctx.fillRect(-s * 0.34, -s * 0.06, s * 0.11, s * 0.04);
    ctx.fillRect(-s * 0.53, s * 0.06, s * 0.3, s * 0.035);
    ctx.fillRect(-s * 0.53, s * 0.13, s * 0.24, s * 0.035);
    ctx.restore();
  } else if (kind === 'mirror') {
    drawRivetedPlate(ctx, -s * 0.56, -s * 0.48, s * 0.22, s * 0.94, 5, '#bae6fd', '#0284c7', 2.2, '#f8fafc');
    ctx.strokeStyle = 'rgba(255,255,255,0.7)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-s * 0.5, -s * 0.32);
    ctx.lineTo(-s * 0.4, -s * 0.08);
    ctx.moveTo(-s * 0.5, s * 0.06);
    ctx.lineTo(-s * 0.4, s * 0.28);
    ctx.stroke();
  } else {
    // Bolted metal screen door shield with mesh grid
    drawRivetedPlate(ctx, -s * 0.56, -s * 0.48, s * 0.22, s * 0.94, 4, '#64748b', '#1e293b', 2.2, '#e2e8f0');
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.2;
    for (let gy = -s * 0.34; gy <= s * 0.32; gy += s * 0.13) {
      ctx.beginPath();
      ctx.moveTo(-s * 0.52, gy);
      ctx.lineTo(-s * 0.38, gy);
      ctx.stroke();
    }
  }
}

/** Sculpted Zomboss glass cockpit + Dr. Zomboss with wrinkled brain, brow ridges & controls */
function drawZombossCockpit(
  ctx: CanvasRenderingContext2D,
  s: number,
  bossPhase: 1 | 2 | 3,
  cx = 0,
  cy = -s * 0.54,
): void {
  // Armored cockpit collar ring
  drawRivetedPlate(ctx, cx - s * 0.44, cy - s * 0.06, s * 0.88, s * 0.16, 6, '#334155', '#0f172a', 2.2, '#cbd5e1');

  // Dr. Zomboss seated torso + control levers
  drawShadedRoundRect(ctx, cx - s * 0.18, cy - s * 0.24, s * 0.36, s * 0.2, 5, '#f8fafc', '#475569', 1.6);
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(cx - s * 0.24, cy - s * 0.08);
  ctx.lineTo(cx - s * 0.28, cy - s * 0.26);
  ctx.moveTo(cx + s * 0.24, cy - s * 0.08);
  ctx.lineTo(cx + s * 0.28, cy - s * 0.26);
  ctx.stroke();

  // Giant wrinkled brain-cranium Dr. Zomboss head
  drawRibbedFruitBody(ctx, cx, cy - s * 0.28, s * 0.22, s * 0.2, '#84cc16', '#365314', 4, '#4d7c0f');
  drawArticulatedEyes(ctx, cx - s * 0.1, cx + s * 0.04, cy - s * 0.26, s * 0.048, true, true, -0.25, false, '#dc2626');

  // Framed glass canopy dome on top
  ctx.beginPath();
  ctx.arc(cx, cy, s * 0.4, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = bossPhase === 3 ? 'rgba(251,113,133,0.34)' : 'rgba(125,211,252,0.38)';
  ctx.fill();
  ctx.lineWidth = 2.6;
  ctx.strokeStyle = bossPhase === 3 ? '#fda4af' : '#bae6fd';
  ctx.stroke();

  // Glass canopy specular arc
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(cx, cy, s * 0.33, Math.PI * 1.15, Math.PI * 1.48);
  ctx.stroke();
}

/** Articulated Zombot Mech Renderer — 38 bespoke era silhouettes with hydraulic legs, riveted hull & era weapons */
function drawZombotBoss(
  ctx: CanvasRenderingContext2D,
  enemyId: EnemyId,
  s: number,
  opts: ZombieDrawOpts,
  worldId?: string,
  worldAcc?: string,
): void {
  const baseCol =
    enemyId === 'zombot_egypt' ? '#ca8a04'
    : enemyId === 'zombot_pirate' ? '#78350f'
    : enemyId === 'zombot_west' ? '#57534e'
    : enemyId === 'zombot_future' ? '#0284c7'
    : enemyId === 'zombot_dark' ? '#312e81'
    : enemyId === 'zombot_beach' ? '#0369a1'
    : enemyId === 'zombot_frost' ? '#0ea5e9'
    : enemyId === 'zombot_lost' ? '#a16207'
    : enemyId === 'zombot_neon' ? '#be185d'
    : enemyId === 'zombot_jurassic' ? '#15803d'
    : enemyId === 'zombot_modern' ? '#475569'
    : enemyId === 'zombot_kungfu' ? '#b91c1c'
    : enemyId === 'zombot_sky' ? '#0369a1'
    : enemyId === 'zombot_underwater' ? '#0f766e'
    : enemyId === 'zombot_heian' ? '#7f1d1d'
    : enemyId === 'zombot_renaissance' ? '#a16207'
    : enemyId === 'zombot_steam' ? '#9a3412'
    : enemyId === 'zombot_fairy' ? '#6d28d9'
    : enemyId === 'zombot_carnival' ? '#7e22ce'
    : enemyId === 'zombot_moon' ? '#334155'
    : enemyId === 'zombot_secret' ? '#1d4ed8'
    : enemyId === 'zombot_holiday' ? '#b91c1c'
    : enemyId === 'zombot_market' ? '#c2410c'
    : enemyId === 'zombot_spring' ? '#db2777'
    : enemyId === 'zombot_halloween' ? '#ea580c'
    : enemyId === 'zombot_playpark' ? '#0284c7'
    : enemyId === 'zombot_parkour' ? '#0d9488'
    : enemyId === 'zombot_anniversary' ? '#f472b6'
    : enemyId === 'zombot_snowspring' ? '#38bdf8'
    : enemyId === 'zombot_pu41' ? '#6b21a8'
    : enemyId === 'zombot_pu42' ? '#4338ca'
    : enemyId === 'zombot_galactic' ? '#1e293b'
    : enemyId === 'zombot_abyssal' ? '#0f172a'
    : enemyId === 'zombot_circus' ? '#dc2626'
    : enemyId === 'zombot_desert' ? '#b45309'
    : enemyId === 'zombot_industrial' ? '#52525b'
    : enemyId === 'zombot_modern_exp' ? '#1e293b'
    : enemyId === 'zombot_medieval' ? '#3f3f46'
    : '#475569';
  const accCol = worldAcc ?? '#ef4444';
  const bossPhase = opts.bossPhase ?? 1;
  const visorCol = bossPhase === 3 ? '#f43f5e' : bossPhase === 2 ? '#f97316' : '#ef4444';
  const outlineCol = darkenHex(baseCol, 0.45);
  const walk = Math.sin(opts.walkPhase ?? opts.time * 2.4) * s * 0.08;

  // 1) Articulated Undercarriage / Hydraulic Legs
  if (enemyId === 'zombot_west' || enemyId === 'zombot_industrial') {
    // Locomotive iron drive wheels + connecting piston rod + red cowcatcher plow
    for (const wx of [-s * 0.44, 0, s * 0.44]) {
      drawShadedCircle(ctx, wx, s * 0.62, s * 0.22, '#334155', '#0f172a', 2.4);
      drawShadedCircle(ctx, wx, s * 0.62, s * 0.08, '#cbd5e1', '#0f172a', 1.5, false);
    }
    drawHydraulicPiston(ctx, -s * 0.46, s * 0.62, s * 0.46, s * 0.62, s * 0.08, '#94a3b8', '#e2e8f0');
    if (enemyId === 'zombot_west') {
      ctx.fillStyle = '#991b1b';
      ctx.strokeStyle = '#450a0a';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-s * 0.62, s * 0.08);
      ctx.lineTo(-s * 0.98, s * 0.72);
      ctx.lineTo(-s * 0.54, s * 0.72);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  } else if (enemyId === 'zombot_holiday') {
    // Ornate golden sleigh runners
    drawRivetedPlate(ctx, -s * 0.82, s * 0.56, s * 1.64, s * 0.16, 8, '#facc15', '#854d0e', 2.4);
  } else if (enemyId === 'zombot_underwater') {
    // Articulated kraken tentacles with suction pads
    for (let tIdx = -2; tIdx <= 2; tIdx++) {
      const tipX = tIdx * s * 0.44 + Math.sin(opts.time * 4 + tIdx) * 8;
      drawTaperedLimb(ctx, tIdx * s * 0.22, s * 0.24, tipX, s * 0.78, s * 0.12, s * 0.05, '#0f766e', '#042f2e', 2);
    }
  } else if (enemyId === 'zombot_galactic' || enemyId === 'zombot_sky') {
    drawRivetedPlate(ctx, -s * 0.78, s * 0.28, s * 1.56, s * 0.22, 10, '#334155', '#0f172a', 2.4);
    for (const tx of [-s * 0.5, 0, s * 0.5]) {
      drawFlameTongue(ctx, tx, s * 0.62, s * 0.14, -s * 0.24, '#38bdf8', '#e0f2fe', '#0284c7');
    }
  } else {
    // Articulated 2-joint mech legs with hydraulic thigh/shin pistons & stomper feet
    for (const [lx, step] of [
      [-s * 0.34, walk],
      [s * 0.34, -walk],
    ] as const) {
      drawHydraulicPiston(ctx, lx, s * 0.22, lx + step * 0.5, s * 0.52, s * 0.2, '#475569', '#94a3b8');
      drawRivetedPlate(ctx, lx - s * 0.16 + step * 0.5, s * 0.46, s * 0.32, s * 0.34, 6, '#334155', '#0f172a', 2.2);
      drawRivetedPlate(ctx, lx - s * 0.24 + step * 0.5, s * 0.72, s * 0.44, s * 0.16, 5, baseCol, outlineCol, 2.2);
    }
  }

  // 2) Core Armored Mecha Chassis (Beveled octagonal hull — distinct silhouettes, zero cookie-cutter rectangles)
  if (enemyId === 'zombot_anniversary') {
    drawRivetedPlate(ctx, -s * 0.72, -s * 0.04, s * 1.44, s * 0.5, 14, '#f472b6', '#831843', 2.6, '#fdf2f8');
    drawRivetedPlate(ctx, -s * 0.52, -s * 0.46, s * 1.04, s * 0.44, 12, '#fef08a', '#b45309', 2.4);
    for (const cxp of [-s * 0.42, s * 0.32]) {
      drawShadedRoundRect(ctx, cxp, -s * 0.68, s * 0.1, s * 0.24, 3, cxp < 0 ? '#ef4444' : '#38bdf8', '#0f172a', 1.8);
      drawFlameTongue(ctx, cxp + s * 0.05, -s * 0.68, s * 0.08, s * 0.2, '#f97316', '#fde047', '#9a3412');
    }
  } else if (enemyId === 'zombot_galactic') {
    drawRivetedPlate(ctx, -s * 0.96, -s * 0.24, s * 1.92, s * 0.56, 26, '#334155', '#0f172a', 2.8);
    for (const [lx, col] of [
      [-s * 0.56, '#38bdf8'],
      [0, '#a855f7'],
      [s * 0.56, '#38bdf8'],
    ] as const) {
      drawShadedCircle(ctx, lx, s * 0.02, s * 0.1, col, '#0f172a', 1.6);
    }
  } else if (enemyId === 'zombot_beach' || enemyId === 'zombot_abyssal') {
    drawRivetedPlate(ctx, -s * 0.84, -s * 0.4, s * 1.68, s * 0.76, 30, baseCol, outlineCol, 2.8);
    ctx.fillStyle = accCol;
    ctx.strokeStyle = outlineCol;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.38);
    ctx.quadraticCurveTo(s * 0.16, -s * 0.78, s * 0.36, -s * 0.9);
    ctx.lineTo(s * 0.4, -s * 0.36);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    for (const px of [-s * 0.46, 0, s * 0.46]) {
      drawShadedCircle(ctx, px, s * 0.04, s * 0.11, '#bae6fd', '#334155', 2);
    }
  } else if (enemyId === 'zombot_sky') {
    drawRivetedPlate(ctx, -s * 0.92, -s * 0.82, s * 1.84, s * 0.64, 30, '#cbd5e1', '#334155', 2.6);
    drawRivetedPlate(ctx, -s * 0.58, -s * 0.16, s * 1.16, s * 0.5, 12, baseCol, outlineCol, 2.6);
  } else {
    // Sculpted chamfered armored torso polygon + shoulder plates + chest core reactor
    ctx.beginPath();
    ctx.moveTo(-s * 0.56, -s * 0.5);
    ctx.lineTo(s * 0.56, -s * 0.5);
    ctx.lineTo(s * 0.74, -s * 0.2);
    ctx.lineTo(s * 0.62, s * 0.38);
    ctx.lineTo(-s * 0.62, s * 0.38);
    ctx.lineTo(-s * 0.74, -s * 0.2);
    ctx.closePath();
    ctx.fillStyle = makeLinearShade(ctx, -s * 0.7, -s * 0.5, s * 0.7, s * 0.38, baseCol);
    ctx.fill();
    ctx.lineWidth = 2.8;
    ctx.strokeStyle = outlineCol;
    ctx.stroke();

    // Inner chest armor seam & waist piston collar
    ctx.strokeStyle = 'rgba(15,23,42,0.34)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-s * 0.64, -s * 0.12);
    ctx.lineTo(s * 0.64, -s * 0.12);
    ctx.stroke();
    drawRivetedPlate(ctx, -s * 0.34, s * 0.22, s * 0.68, s * 0.2, 6, '#334155', '#0f172a', 2, '#cbd5e1');

    // Diverse Chest Core Style (Reactor Turbine, Jaw Furnace, Equalizer, or Crest Emblem — not identical red bars!)
    const hash = enemyId.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const coreStyle = hash % 4;
    if (coreStyle === 0) {
      // Glowing Circular Plasma Turbine Core
      drawShadedCircle(ctx, 0, -s * 0.04, s * 0.22, '#1e293b', '#0f172a', 2.2);
      drawShadedCircle(ctx, 0, -s * 0.04, s * 0.14, visorCol, '#7f1d1d', 1.8);
      drawShadedCircle(ctx, -s * 0.03, -s * 0.07, s * 0.05, '#fef08a', 'transparent', 0, false);
    } else if (coreStyle === 1) {
      // Twin-Vent Armored Jaw Grille
      drawShadedRoundRect(ctx, -s * 0.44, -s * 0.12, s * 0.88, s * 0.24, 6, '#1e293b', '#0f172a', 2, false);
      for (let t = -3; t <= 3; t++) {
        ctx.fillStyle = t % 2 === 0 ? visorCol : '#cbd5e1';
        ctx.fillRect(t * s * 0.11 - s * 0.03, -s * 0.08, s * 0.06, s * 0.16);
      }
    } else if (coreStyle === 2) {
      // V-Chevron Glowing Reactor Core
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.moveTo(-s * 0.4, -s * 0.18);
      ctx.lineTo(s * 0.4, -s * 0.18);
      ctx.lineTo(0, s * 0.16);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = visorCol;
      ctx.beginPath();
      ctx.moveTo(-s * 0.28, -s * 0.13);
      ctx.lineTo(s * 0.28, -s * 0.13);
      ctx.lineTo(0, s * 0.08);
      ctx.closePath();
      ctx.fill();
    } else {
      // Dual Cyclops Optics + Armored Furnace Vent
      drawShadedCircle(ctx, -s * 0.22, -s * 0.12, s * 0.1, visorCol, '#450a0a', 1.8);
      drawShadedCircle(ctx, s * 0.22, -s * 0.12, s * 0.1, visorCol, '#450a0a', 1.8);
      drawShadedRoundRect(ctx, -s * 0.28, s * 0.02, s * 0.56, s * 0.14, 4, '#0f172a', accCol, 1.6, false);
    }
  }

  // 3) Bespoke Era Silhouettes, Articulated Shoulder Pauldrons & Weapons
  if (enemyId === 'zombot_egypt') {
    // Giant Sculpted Golden Sphinx Nemes Hood + Forward Jackal/Sphinx Snout + Cobra Uraeus Crest
    for (const dir of [-1, 1]) {
      ctx.fillStyle = makeLinearShade(ctx, 0, -s * 0.7, dir * s, s * 0.2, '#facc15');
      ctx.strokeStyle = '#854d0e';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(dir * s * 0.54, -s * 0.62);
      ctx.lineTo(dir * s * 1.04, -s * 0.18);
      ctx.lineTo(dir * s * 0.88, s * 0.26);
      ctx.lineTo(dir * s * 0.56, s * 0.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Cobalt Pharaoh stripes on Nemes hood
      ctx.strokeStyle = '#1d4ed8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(dir * s * 0.68, -s * 0.42);
      ctx.lineTo(dir * s * 0.94, -s * 0.16);
      ctx.moveTo(dir * s * 0.64, -s * 0.24);
      ctx.lineTo(dir * s * 0.88, s * 0.02);
      ctx.stroke();
      // Golden Sphinx Lion Paws
      drawRivetedPlate(ctx, dir < 0 ? -s * 0.72 : s * 0.24, s * 0.68, s * 0.48, s * 0.22, 6, '#eab308', '#854d0e', 2.2);
    }
    // Protruding Sphinx armored muzzle on left + Sun-disc Uraeus above dome
    drawRivetedPlate(ctx, -s * 1.02, -s * 0.28, s * 0.44, s * 0.34, 8, '#eab308', '#854d0e', 2.4, '#fef08a');
    drawShadedCircle(ctx, 0, -s * 1.02, s * 0.18, '#facc15', '#92400e', 2.2);
    drawPointedPetal(ctx, 0, -s * 0.86, 0, s * 0.26, s * 0.08, '#1d4ed8', '#0f172a', '#fde047', 1.5);
  } else if (enemyId === 'zombot_pirate') {
    drawShadedRoundRect(ctx, -s * 1.04, -s * 0.26, s * 0.52, s * 0.28, 6, '#1e293b', '#0f172a', 2.4);
    drawShadedRoundRect(ctx, s * 0.42, -s * 0.94, s * 0.1, s * 0.72, 3, '#78350f', '#451a03', 1.8);
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(s * 0.5, -s * 0.9);
    ctx.quadraticCurveTo(s * 1.04, -s * 0.64, s * 0.5, -s * 0.36);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (enemyId === 'zombot_frost') {
    ctx.strokeStyle = '#fef3c7';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-s * 0.44, -s * 0.08);
    ctx.quadraticCurveTo(-s * 1.02, s * 0.14, -s * 0.94, -s * 0.42);
    ctx.stroke();
    drawRivetedPlate(ctx, -s * 0.94, -s * 0.38, s * 0.42, s * 0.22, 6, '#38bdf8', '#0369a1', 2.2);
    drawRivetedPlate(ctx, s * 0.54, -s * 0.48, s * 0.32, s * 0.44, 8, '#bae6fd', '#0284c7', 2.2);
  } else if (enemyId === 'zombot_dark' || enemyId === 'zombot_heian') {
    const wingCol = enemyId === 'zombot_dark' ? '#4c1d95' : '#b91c1c';
    ctx.fillStyle = wingCol;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(s * 0.45, -s * 0.35);
    ctx.lineTo(s * 1.12, -s * 0.92);
    ctx.lineTo(s * 0.92, -s * 0.46);
    ctx.lineTo(s * 1.04, -s * 0.18);
    ctx.lineTo(s * 0.62, -s * 0.12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    drawRivetedPlate(ctx, -s * 0.96, -s * 0.32, s * 0.42, s * 0.18, 4, '#cbd5e1', '#334155', 2);
  } else if (enemyId === 'zombot_jurassic') {
    drawRivetedPlate(ctx, -s * 1.02, -s * 0.44, s * 0.54, s * 0.38, 8, '#16a34a', '#14532d', 2.4);
    ctx.fillStyle = '#f8fafc';
    for (let tx = 0; tx < 4; tx++) {
      ctx.beginPath();
      ctx.moveTo(-s * (0.96 - tx * 0.11), -s * 0.14);
      ctx.lineTo(-s * (0.9 - tx * 0.11), -s * 0.02);
      ctx.lineTo(-s * (0.84 - tx * 0.11), -s * 0.14);
      ctx.closePath();
      ctx.fill();
    }
  } else if (enemyId === 'zombot_neon' || enemyId === 'zombot_market') {
    drawRivetedPlate(ctx, -s * 0.92, -s * 0.5, s * 0.36, s * 0.62, 6, '#0f172a', accCol, 2.2);
    drawShadedCircle(ctx, -s * 0.74, -s * 0.34, s * 0.12, accCol, '#0f172a', 1.6);
    drawShadedCircle(ctx, -s * 0.74, -s * 0.06, s * 0.12, accCol, '#0f172a', 1.6);
    drawRivetedPlate(ctx, s * 0.56, -s * 0.5, s * 0.36, s * 0.62, 6, '#0f172a', accCol, 2.2);
  } else if (enemyId === 'zombot_carnival' || enemyId === 'zombot_playpark' || enemyId === 'zombot_circus') {
    ctx.strokeStyle = accCol;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(0, -s * 0.25, s * 0.88, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
    drawRivetedPlate(ctx, -s * 0.96, -s * 0.36, s * 0.34, s * 0.32, 8, accCol, outlineCol, 2.2);
    drawRivetedPlate(ctx, s * 0.62, -s * 0.36, s * 0.34, s * 0.32, 8, baseCol, outlineCol, 2.2);
  } else if (enemyId === 'zombot_desert') {
    drawTaperedLimb(ctx, s * 0.48, -s * 0.1, s * 0.88, -s * 0.54, s * 0.14, s * 0.11, '#d97706', '#78350f', 2);
    drawTaperedLimb(ctx, s * 0.88, -s * 0.54, s * 0.4, -s * 0.92, s * 0.11, s * 0.06, '#f59e0b', '#78350f', 2);
    drawPointedPetal(ctx, s * 0.4, -s * 0.92, -1.2, s * 0.26, s * 0.09, '#ef4444', '#7f1d1d', '#fca5a5', 1.5);
    drawRivetedPlate(ctx, -s * 0.96, -s * 0.04, s * 0.36, s * 0.28, 8, '#f59e0b', '#78350f', 2.2);
  } else if (enemyId === 'zombot_halloween') {
    drawRibbedFruitBody(ctx, -s * 0.6, -s * 0.24, s * 0.28, s * 0.28, '#f97316', '#7c2d12', 4);
    drawRivetedPlate(ctx, -s * 0.92, -s * 0.82, s * 0.14, s * 1.16, 4, '#94a3b8', '#334155', 2);
  } else if (enemyId === 'zombot_medieval' || enemyId === 'zombot_fairy' || enemyId === 'zombot_secret') {
    drawRivetedPlate(ctx, -s * 0.92, -s * 0.52, s * 0.3, s * 0.86, 8, accCol, outlineCol, 2.4);
    drawRivetedPlate(ctx, s * 0.6, -s * 0.52, s * 0.3, s * 0.86, 8, accCol, outlineCol, 2.4);
  } else {
    drawHydraulicPiston(ctx, -s * 0.62, -s * 0.24, -s * 0.88, s * 0.16, s * 0.16, '#475569', '#cbd5e1');
    drawHydraulicPiston(ctx, s * 0.62, -s * 0.24, s * 0.88, s * 0.16, s * 0.16, '#475569', '#cbd5e1');
    drawRivetedPlate(ctx, -s * 0.88, -s * 0.5, s * 0.32, s * 0.44, 7, accCol, outlineCol, 2.2);
    drawRivetedPlate(ctx, s * 0.56, -s * 0.5, s * 0.32, s * 0.44, 7, baseCol, outlineCol, 2.2);
    drawRivetedPlate(ctx, -s * 0.98, s * 0.04, s * 0.26, s * 0.26, 6, '#334155', '#0f172a', 2);
  }

  // 4) Glass Cockpit Dome with Dr. Zomboss
  drawZombossCockpit(ctx, s, bossPhase, 0, -s * 0.52);
}

export function drawZombieSprite(
  ctx: CanvasRenderingContext2D,
  enemyId: EnemyId,
  cx: number,
  cy: number,
  scale = 1,
  opts: ZombieDrawOpts = { time: 0 },
): void {
  const def = ALL_ENEMIES_DB[enemyId];
  const shrunkMult = opts.shrunk ? 0.62 : 1.0;
  const finalScale = scale * (def?.scale ?? 1.0) * shrunkMult;
  const s = 41 * finalScale;
  const walk = opts.walkPhase ?? opts.time * 4;
  const stride = Math.sin(walk);
  const bob = Math.abs(Math.cos(walk)) * 2.5;
  const isGarg = Boolean(def?.isGargantuar);

  ctx.save();

  drawContactShadow(ctx, cx, cy + s * 0.86, s * 0.44, s * 0.14);

  ctx.translate(cx, cy - bob);
  if (Boolean(opts.hypnotized) || Boolean(opts.walkingRight)) {
    ctx.scale(-1, 1);
  }

  if (opts.invisible) ctx.globalAlpha *= 0.28;
  if (opts.underground || opts.submerged) ctx.globalAlpha *= 0.65;
  if (opts.dyingProgress && opts.dyingProgress > 0) {
    ctx.globalAlpha *= Math.max(0.05, 1 - opts.dyingProgress);
    ctx.rotate(opts.dyingProgress * 1.15);
  }
  if (opts.hitFlash) ctx.filter = 'brightness(1.5)';

  // Special non-humanoid creatures
  if (enemyId === 'zombie_chicken' || enemyId === 'zombie_wasp' || enemyId === 'mini_symbiont' || enemyId === 'zombie_falcon') {
    const bodyCol =
      enemyId === 'zombie_wasp'
        ? '#facc15'
        : enemyId === 'mini_symbiont'
        ? '#c084fc'
        : enemyId === 'zombie_falcon'
        ? '#7e22ce'
        : '#e2e8f0';
    if (enemyId === 'zombie_falcon' || enemyId === 'zombie_wasp') {
      const flap = Math.sin(opts.time * 18) * s * 0.22;
      drawPointedPetal(ctx, s * 0.08, -s * 0.04, 0.8 + flap * 0.02, s * 0.56, s * 0.16, enemyId === 'zombie_wasp' ? '#bae6fd' : '#581c87', '#1e293b', '#ffffff', 1.6);
    }
    drawRibbedFruitBody(ctx, 0, 0, s * 0.34, s * 0.26, bodyCol, darkenHex(bodyCol, 0.38), 2);
    drawShadedCircle(ctx, -s * 0.2, -s * 0.08, s * 0.18, '#84cc16', '#365314', 1.8);
    // Sharp beak or wasp stinger
    drawPointedPetal(ctx, -s * 0.34, -s * 0.06, -Math.PI / 2, s * 0.18, s * 0.07, '#f59e0b', '#78350f', '#fde68a', 1.4);
    drawArticulatedEyes(ctx, -s * 0.28, -s * 0.16, -s * 0.1, s * 0.05, true, false, -0.25);
    if (opts.isFrozenIceBlock) {
      drawShadedRoundRect(ctx, -s * 0.45, -s * 0.45, s * 0.9, s * 0.9, 8, 'rgba(103,232,249,0.52)', '#e0f2fe', 2.4);
    }
    ctx.restore();
    return;
  }

  if (enemyId === 'mini_golem' || enemyId === 'sand_golem_zombie') {
    const rockCol = enemyId === 'mini_golem' ? '#d97706' : '#a16207';
    drawRivetedPlate(ctx, -s * 0.42, -s * 0.32, s * 0.84, s * 0.82, 12, rockCol, '#451a03', 2.4, '#fde68a');
    drawTaperedLimb(ctx, -s * 0.42, -s * 0.04, -s * 0.58, s * 0.32, s * 0.14, s * 0.16, '#f59e0b', '#78350f', 2);
    drawTaperedLimb(ctx, s * 0.42, -s * 0.04, s * 0.58, s * 0.32, s * 0.14, s * 0.16, '#f59e0b', '#78350f', 2);
    drawRivetedPlate(ctx, -s * 0.28, -s * 0.68, s * 0.56, s * 0.42, 10, '#b45309', '#451a03', 2.2);
    drawArticulatedEyes(ctx, -s * 0.12, s * 0.06, -s * 0.46, s * 0.06, true, false, -0.25);
    if (opts.isFrozenIceBlock) {
      drawShadedRoundRect(ctx, -s * 0.55, -s * 0.8, s * 1.1, s * 1.4, 10, 'rgba(103,232,249,0.52)', '#e0f2fe', 2.4);
    }
    ctx.restore();
    return;
  }

  if (enemyId === 'scanner_drone_zombie' || enemyId === 'future_scanner_drone_w') {
    const isWorldDrone = enemyId === 'future_scanner_drone_w';
    ctx.save();
    ctx.fillStyle = isWorldDrone ? 'rgba(34,211,238,0.22)' : 'rgba(56,189,248,0.18)';
    ctx.beginPath();
    ctx.moveTo(-s * 0.24, 0);
    ctx.lineTo(-s * 1.35, -s * 0.35);
    ctx.lineTo(-s * 1.35, s * 0.35);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    drawRivetedPlate(ctx, -s * 0.44, -s * 0.28, s * 0.88, s * 0.44, 14, isWorldDrone ? '#0e7490' : '#475569', '#0f172a', 2.4);
    drawShadedCircle(ctx, -s * 0.2, -s * 0.06, s * 0.13, isWorldDrone ? '#67e8f9' : '#38bdf8', '#0284c7', 2);
    drawShadedRoundRect(ctx, -s * 0.56, -s * 0.36, s * 1.12, s * 0.1, 4, '#94a3b8', '#334155', 1.6);
    if (isWorldDrone) {
      const spin = Math.sin(opts.time * 26) * s * 0.16;
      drawShadedRoundRect(ctx, -s * 0.46 - spin * 0.4, -s * 0.48, s * 0.28 + Math.abs(spin), s * 0.08, 3, '#38bdf8', '#0369a1', 1.5);
      drawShadedRoundRect(ctx, s * 0.18 - spin * 0.4, -s * 0.48, s * 0.28 + Math.abs(spin), s * 0.08, 3, '#38bdf8', '#0369a1', 1.5);
    }
    if (opts.isFrozenIceBlock) {
      drawShadedRoundRect(ctx, -s * 0.55, -s * 0.55, s * 1.1, s * 1.0, 10, 'rgba(103,232,249,0.52)', '#e0f2fe', 2.4);
    }
    ctx.restore();
    return;
  }

  // All 38 Zombot Bosses
  if (def?.isZomboss || enemyId === 'zomboss_mecha') {
    drawZombotBoss(ctx, enemyId, s, opts, def?.worldId, def?.worldId ? WORLDS_BY_ID[def.worldId]?.acc : undefined);
    ctx.restore();
    return;
  }

  // Additional Special Non-Humanoid World-Exclusive Zombies
  if (enemyId === 'sky_biplane_pilot' || enemyId === 'sky_airship_gunner') {
    const isBiplane = enemyId === 'sky_biplane_pilot';
    drawRivetedPlate(ctx, -s * 0.68, -s * 0.16, s * 1.36, s * 0.44, 12, isBiplane ? '#b91c1c' : '#475569', '#0f172a', 2.4);
    drawRivetedPlate(ctx, -s * 0.35, -s * 0.44, s * 0.72, s * 0.16, 6, isBiplane ? '#fde047' : '#cbd5e1', '#334155', 2);
    drawShadedCircle(ctx, 0, -s * 0.32, s * 0.2, '#84cc16', '#365314', 2);
    drawArticulatedEyes(ctx, -s * 0.08, s * 0.06, -s * 0.34, s * 0.048, true);
    if (isBiplane) {
      drawShadedRoundRect(ctx, -s * 0.76, -s * 0.32 + Math.sin(opts.time * 28) * 6, s * 0.1, s * 0.64, 4, '#cbd5e1', '#334155', 1.6);
    } else {
      drawShadedRoundRect(ctx, -s * 0.82, s * 0.04, s * 0.32, s * 0.14, 4, '#1e293b', '#0f172a', 1.8);
    }
    ctx.restore();
    return;
  }

  if (enemyId === 'holiday_snowman') {
    drawShadedCircle(ctx, 0, s * 0.38, s * 0.34, '#f8fafc', '#94a3b8', 2.2);
    drawShadedCircle(ctx, 0, -s * 0.04, s * 0.26, '#f8fafc', '#94a3b8', 2.2);
    drawShadedCircle(ctx, 0, -s * 0.42, s * 0.2, '#f8fafc', '#94a3b8', 2.2);
    drawShadedRoundRect(ctx, -s * 0.18, -s * 0.76, s * 0.36, s * 0.24, 4, '#1e293b', '#0f172a', 1.8);
    drawShadedRoundRect(ctx, -s * 0.24, -s * 0.22, s * 0.48, s * 0.1, 4, '#dc2626', '#7f1d1d', 1.6);
    drawArticulatedEyes(ctx, -s * 0.08, s * 0.04, -s * 0.45, s * 0.042, false);
    drawPointedPetal(ctx, -s * 0.08, -s * 0.38, -Math.PI / 2, s * 0.2, s * 0.06, '#f97316', '#c2410c', '#fed7aa', 1.2);
    ctx.restore();
    return;
  }

  if (enemyId === 'holiday_festive_sleigh') {
    drawRivetedPlate(ctx, -s * 0.78, s * 0.36, s * 1.56, s * 0.14, 6, '#facc15', '#854d0e', 2.2);
    drawRivetedPlate(ctx, -s * 0.64, -s * 0.16, s * 1.28, s * 0.52, 12, '#b91c1c', '#450a0a', 2.4);
    drawRivetedPlate(ctx, s * 0.1, -s * 0.46, s * 0.34, s * 0.32, 4, '#22c55e', '#14532d', 1.8);
    drawShadedCircle(ctx, -s * 0.24, -s * 0.34, s * 0.2, '#84cc16', '#365314', 2);
    drawArticulatedEyes(ctx, -s * 0.32, -s * 0.18, -s * 0.36, s * 0.048, true);
    ctx.restore();
    return;
  }

  if (enemyId === 'anniv_giant_cake') {
    drawRivetedPlate(ctx, -s * 0.56, s * 0.06, s * 1.12, s * 0.48, 10, '#f472b6', '#9d174d', 2.4, '#fdf2f8');
    drawRivetedPlate(ctx, -s * 0.42, -s * 0.32, s * 0.84, s * 0.4, 8, '#fef08a', '#b45309', 2.2);
    drawShadedCircle(ctx, 0, -s * 0.5, s * 0.2, '#84cc16', '#365314', 2);
    drawArticulatedEyes(ctx, -s * 0.08, s * 0.05, -s * 0.52, s * 0.046, true);
    for (const cxp of [-s * 0.3, s * 0.22]) {
      drawShadedRoundRect(ctx, cxp, -s * 0.56, s * 0.08, s * 0.22, 2, cxp < 0 ? '#ef4444' : '#38bdf8', '#0f172a', 1.4);
      drawFlameTongue(ctx, cxp + s * 0.04, -s * 0.56, s * 0.06, s * 0.14, '#f97316', '#fde047', '#9a3412');
    }
    ctx.restore();
    return;
  }

  if (enemyId === 'abyssal_lantern_fish') {
    drawRibbedFruitBody(ctx, 0, 0, s * 0.46, s * 0.38, '#1e3a8a', '#0f172a', 3);
    drawPointedPetal(ctx, s * 0.36, 0, Math.PI / 2, s * 0.42, s * 0.18, '#0f172a', '#38bdf8', '#38bdf8', 1.8);
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-s * 0.14, -s * 0.36);
    ctx.quadraticCurveTo(-s * 0.48, -s * 0.78, -s * 0.62, -s * 0.32);
    ctx.stroke();
    drawShadedCircle(ctx, -s * 0.62, -s * 0.32, s * 0.11, '#fde047', '#ca8a04', 1.8);
    drawArticulatedEyes(ctx, -s * 0.24, -s * 0.08, -s * 0.1, s * 0.06, true);
    ctx.restore();
    return;
  }

  if (enemyId === 'desert_armored_scorpion') {
    drawRivetedPlate(ctx, -s * 0.48, -s * 0.08, s * 0.96, s * 0.46, 14, '#b45309', '#451a03', 2.4);
    drawTaperedLimb(ctx, s * 0.38, s * 0.04, s * 0.68, -s * 0.34, s * 0.11, s * 0.08, '#d97706', '#78350f', 2);
    drawTaperedLimb(ctx, s * 0.68, -s * 0.34, s * 0.28, -s * 0.72, s * 0.08, s * 0.04, '#f59e0b', '#78350f', 2);
    drawPointedPetal(ctx, s * 0.28, -s * 0.72, -1.1, s * 0.22, s * 0.07, '#ef4444', '#7f1d1d', '#fca5a5', 1.4);
    drawShadedCircle(ctx, -s * 0.58, s * 0.18, s * 0.16, '#f59e0b', '#78350f', 2);
    drawShadedCircle(ctx, -s * 0.24, -s * 0.26, s * 0.2, '#84cc16', '#365314', 2);
    drawArticulatedEyes(ctx, -s * 0.34, -s * 0.2, -s * 0.28, s * 0.048, true);
    ctx.restore();
    return;
  }

  if (
    enemyId === 'desert_sandstone_colossus' ||
    enemyId === 'pu41_dimensional_colossus' ||
    enemyId === 'pu42_antimatter_titan' ||
    enemyId === 'galactic_asteroid_mech' ||
    enemyId === 'steam_boiler_automaton'
  ) {
    const bodyCol =
      enemyId === 'desert_sandstone_colossus' ? '#d97706'
      : enemyId === 'pu41_dimensional_colossus' ? '#7e22ce'
      : enemyId === 'pu42_antimatter_titan' ? '#1e1b4b'
      : enemyId === 'galactic_asteroid_mech' ? '#57534e'
      : '#9a3412';
    const edgeCol = enemyId === 'pu42_antimatter_titan' ? '#818cf8' : darkenHex(bodyCol, 0.4);
    drawRivetedPlate(ctx, -s * 0.5, -s * 0.42, s * 1.0, s * 0.96, 14, bodyCol, edgeCol, 2.6);
    drawTaperedLimb(ctx, -s * 0.48, -s * 0.2, -s * 0.62, s * 0.26, s * 0.16, s * 0.18, bodyCol, edgeCol, 2);
    drawTaperedLimb(ctx, s * 0.48, -s * 0.2, s * 0.62, s * 0.26, s * 0.16, s * 0.18, bodyCol, edgeCol, 2);
    drawRivetedPlate(ctx, -s * 0.28, -s * 0.78, s * 0.56, s * 0.44, 10, bodyCol, edgeCol, 2.2);
    drawArticulatedEyes(ctx, -s * 0.12, s * 0.06, -s * 0.56, s * 0.06, true, false, -0.25);
    if (enemyId === 'steam_boiler_automaton') {
      drawShadedRoundRect(ctx, s * 0.18, -s * 0.84, s * 0.16, s * 0.34, 4, '#475569', '#0f172a', 2);
    }
    ctx.restore();
    return;
  }

  if (enemyId === 'modernexp_scooter_courier') {
    drawShadedCircle(ctx, -s * 0.44, s * 0.46, s * 0.18, '#1e293b', '#0f172a', 2.2);
    drawShadedCircle(ctx, s * 0.38, s * 0.46, s * 0.18, '#1e293b', '#0f172a', 2.2);
    drawRivetedPlate(ctx, -s * 0.48, s * 0.18, s * 0.92, s * 0.24, 8, '#ef4444', '#7f1d1d', 2.2);
    drawRivetedPlate(ctx, s * 0.18, -s * 0.18, s * 0.32, s * 0.32, 5, '#facc15', '#854d0e', 2);
    drawShadedCircle(ctx, -s * 0.14, -s * 0.3, s * 0.22, '#84cc16', '#365314', 2);
    drawShadedRoundRect(ctx, -s * 0.34, -s * 0.54, s * 0.4, s * 0.2, 6, '#38bdf8', '#0369a1', 1.8);
    drawArticulatedEyes(ctx, -s * 0.22, -s * 0.08, -s * 0.32, s * 0.05, true);
    ctx.restore();
    return;
  }

  if (enemyId === 'halloween_scarecrow') {
    drawShadedRoundRect(ctx, -s * 0.06, -s * 0.3, s * 0.12, s * 0.95, 3, '#78350f', '#451a03', 2);
    drawShadedRoundRect(ctx, -s * 0.48, -s * 0.02, s * 0.96, s * 0.14, 4, '#a16207', '#451a03', 2);
    drawRivetedPlate(ctx, -s * 0.26, -s * 0.1, s * 0.52, s * 0.52, 8, '#d97706', '#78350f', 2.2);
    drawRibbedFruitBody(ctx, 0, -s * 0.36, s * 0.26, s * 0.25, '#f97316', '#7c2d12', 4);
    drawShadedRoundRect(ctx, -s * 0.32, -s * 0.62, s * 0.64, s * 0.14, 5, '#92400e', '#451a03', 1.8);
    drawArticulatedEyes(ctx, -s * 0.1, s * 0.08, -s * 0.38, s * 0.055, true);
    ctx.restore();
    return;
  }

  if (enemyId === 'zomboni') {
    // Detailed Ice Resurfacer Truck: rear tank, exhaust chimney, front conditioner blade, treaded tires & hunched driver
    drawRivetedPlate(ctx, -s * 0.72, -s * 0.34, s * 1.44, s * 0.64, 12, '#e0f2fe', '#0369a1', 2.4);
    drawShadedRoundRect(ctx, -s * 0.62, -s * 0.1, s * 1.24, s * 0.14, 4, '#0284c7', '#075985', 1.4, false);
    // Exhaust chimney + front ice scraper blade
    drawShadedRoundRect(ctx, s * 0.42, -s * 0.56, s * 0.12, s * 0.24, 3, '#475569', '#0f172a', 1.8);
    drawShadedRoundRect(ctx, -s * 0.84, s * 0.16, s * 0.22, s * 0.22, 4, '#94a3b8', '#334155', 1.8);
    for (const wx of [-s * 0.4, s * 0.4]) {
      drawShadedCircle(ctx, wx, s * 0.34, s * 0.19, '#1e293b', '#0f172a', 2.2);
      drawShadedCircle(ctx, wx, s * 0.34, s * 0.08, '#cbd5e1', '#475569', 1.4, false);
    }
    drawShadedCircle(ctx, s * 0.08, -s * 0.46, s * 0.21, '#84cc16', '#365314', 2);
    drawShadedRoundRect(ctx, -s * 0.04, -s * 0.64, s * 0.26, s * 0.12, 4, '#0284c7', '#0c4a6e', 1.6);
    drawArticulatedEyes(ctx, -s * 0.03, s * 0.11, -s * 0.48, s * 0.052, true);
    ctx.restore();
    return;
  }

  // Palette by status & zombie class
  const skinColor = opts.camouflaged
    ? '#2dd4bf'
    : opts.hypnotized
    ? '#f472b6'
    : opts.sunInfected
    ? '#fde047'
    : opts.burning
    ? '#fb923c'
    : opts.inked
    ? '#4338ca'
    : opts.poisonStacks
    ? '#a855f7'
    : opts.frozen || opts.slowed
    ? '#7dd3fc'
    : opts.sapped
    ? '#fbbf24'
    : enemyId === 'vampire_count_zombie' || enemyId === 'obsidian_knight' || enemyId === 'medieval_black_knight'
    ? '#cbd5e1'
    : enemyId === 'frost_prehistoric_yeti' || enemyId === 'snowspring_armored_polar_bear'
    ? '#e0f2fe'
    : enemyId === 'pu41_inverted_reflection'
    ? '#c084fc'
    : enemyId === 'pu42_quantum_clone'
    ? '#67e8f9'
    : enemyId === 'galactic_alien_invader'
    ? '#34d399'
    : enemyId === 'fairy_mischief_imp' || enemyId === 'fairy_dark_sprite'
    ? '#a78bfa'
    : '#84cc16';

  const worldCoat = def?.worldId ? WORLDS_BY_ID[def.worldId]?.palette[0] : undefined;
  const coatColor =
    enemyId === 'boxer_zombie' || enemyId === 'net_gladiator'
      ? '#991b1b'
      : isGarg
      ? enemyId === 'cyber_titan_zombie'
        ? '#312e81'
        : '#475569'
      : enemyId === 'paradox_zombie' || enemyId === 'portal_bearer_zombie' || enemyId === 'inverse_zombie' || enemyId === 'pu41_paradox_walker'
      ? '#6b21a8'
      : enemyId === 'dj_mixer' || enemyId === 'breakdancer_zombie' || enemyId === 'neon_dj_speaker' || enemyId === 'neon_breakdancer_crew'
      ? '#db2777'
      : enemyId === 'shaolin_monk_zombie' || enemyId === 'kungfu_staff_monk'
      ? '#ea580c'
      : enemyId === 'centurion_tortoise'
      ? '#b91c1c'
      : enemyId === 'obsidian_knight' || enemyId === 'medieval_black_knight'
      ? '#1e293b'
      : enemyId === 'knight_king_zombie'
      ? '#334155'
      : enemyId === 'vampire_count_zombie'
      ? '#1e1b4b'
      : enemyId === 'egypt_long_mummy'
      ? '#fef3c7'
      : worldCoat
      ? darkenHex(worldCoat, 0.28)
      : def?.category === 'especial_mundo'
      ? '#7c2d12'
      : '#57534e';

  const pantDark = '#334155';
  const pantLight = '#475569';
  const skinStroke = darkenHex(skinColor, 0.4);
  const coatStroke = darkenHex(coatColor, 0.42);

  if (opts.paragliding) {
    ctx.beginPath();
    ctx.arc(0, -s * 0.95, s * 0.55, Math.PI, 0);
    ctx.fillStyle = makeRadialShade(ctx, 0, -s * 1.0, s * 0.55, '#38bdf8');
    ctx.fill();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#0369a1';
    ctx.stroke();
  }

  // ---- Articulated 10-Piece Anatomical Humanoid Rig (Zero Stick Lines!) ----
  const drawArticulatedLeg = (hipX: number, phase: number, trouserCol: string) => {
    const thighAng = phase * 0.45;
    const kneeX = hipX + Math.sin(thighAng) * s * 0.21;
    const kneeY = s * 0.48 + Math.cos(thighAng) * s * 0.18;
    const shinAng = thighAng - Math.max(0, -phase) * 0.42;
    const footX = kneeX + Math.sin(shinAng) * s * 0.19;
    const footY = kneeY + Math.cos(shinAng) * s * 0.19;

    // Tapered thigh & shin trousers
    drawTaperedLimb(ctx, hipX, s * 0.42, kneeX, kneeY, s * 0.1, s * 0.08, trouserCol, '#1e293b', 1.8);
    drawTaperedLimb(ctx, kneeX, kneeY, footX, footY, s * 0.08, s * 0.065, darkenHex(trouserCol, 0.12), '#1e293b', 1.8);
    // Scuffed boot with sole
    drawShadedRoundRect(ctx, footX - s * 0.15, footY - s * 0.03, s * 0.22, s * 0.11, 4, '#334155', '#0f172a', 1.7, false);
  };

  // (1) Back Leg
  drawArticulatedLeg(-s * 0.08, -stride, pantDark);

  const smashWindup = isGarg ? Math.max(0, Math.min(1, opts.smashProgress ?? 0)) : 0;
  const gargArmLift = isGarg
    ? opts.isSmashingImpact
      ? -0.95
      : smashWindup > 0
      ? smashWindup * 1.45
      : 0
    : 0;

  // (2) Back Outstretched Shambling Arm (reaching forward-left past chest with ragged sleeve & clawed fingers)
  ctx.save();
  ctx.translate(-s * 0.14, -s * 0.02);
  ctx.rotate(isGarg ? gargArmLift - 0.18 : stride * 0.16 - 0.16);
  drawTaperedLimb(ctx, 0, 0, -s * 0.24, -s * 0.02, s * 0.085, s * 0.072, coatColor, coatStroke, 1.8);
  drawTaperedLimb(ctx, -s * 0.24, -s * 0.02, -s * 0.48, 0, s * 0.068, s * 0.055, skinColor, skinStroke, 1.7);
  drawShadedCircle(ctx, -s * 0.5, 0, s * 0.065, skinColor, skinStroke, 1.5, false);
  ctx.strokeStyle = skinStroke;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-s * 0.54, -s * 0.02);
  ctx.lineTo(-s * 0.61, -s * 0.05);
  ctx.moveTo(-s * 0.55, s * 0.02);
  ctx.lineTo(-s * 0.62, s * 0.04);
  ctx.stroke();
  ctx.restore();

  // (3) Front Leg
  drawArticulatedLeg(s * 0.1, stride, pantLight);

  // (4) Sculpted Slouched Coat Torso with Era Outfits, Waist Belt, Lapels & Jagged Hem
  ctx.beginPath();
  ctx.moveTo(-s * 0.23, -s * 0.14);
  ctx.lineTo(s * 0.23, -s * 0.14);
  ctx.lineTo(s * 0.28, s * 0.44);
  ctx.lineTo(s * 0.14, s * 0.49);
  ctx.lineTo(0, s * 0.43);
  ctx.lineTo(-s * 0.14, s * 0.5);
  ctx.lineTo(-s * 0.27, s * 0.44);
  ctx.closePath();
  ctx.fillStyle = makeLinearShade(ctx, -s * 0.25, -s * 0.12, s * 0.25, s * 0.48, coatColor);
  ctx.fill();
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = coatStroke;
  ctx.stroke();

  if (enemyId === 'egypt_long_mummy' || def?.worldId === 'ancient_egypt') {
    for (let row = 0; row < 4; row++) {
      drawShadedRoundRect(ctx, -s * 0.25, -s * 0.04 + row * s * 0.12, s * 0.5, s * 0.065, 3, '#f5f5f4', '#a8a29e', 1.2, false);
    }
    drawShadedRoundRect(ctx, -s * 0.22, -s * 0.13, s * 0.44, s * 0.1, 3, '#facc15', '#854d0e', 1.4, false);
  } else if (isGarg) {
    // Denim Gargantuar overalls & brass buckles over broad chest
    drawShadedRoundRect(ctx, -s * 0.22, s * 0.06, s * 0.44, s * 0.36, 4, '#1d4ed8', '#1e3a8a', 1.8, false);
    drawShadedRoundRect(ctx, -s * 0.18, -s * 0.13, s * 0.09, s * 0.22, 2, '#1d4ed8', '#1e3a8a', 1.4, false);
    drawShadedRoundRect(ctx, s * 0.09, -s * 0.13, s * 0.09, s * 0.22, 2, '#1d4ed8', '#1e3a8a', 1.4, false);
    drawShadedCircle(ctx, -s * 0.135, s * 0.08, s * 0.035, '#facc15', '#854d0e', 1, false);
    drawShadedCircle(ctx, s * 0.135, s * 0.08, s * 0.035, '#facc15', '#854d0e', 1, false);
  } else {
    // Shirt V-neck, notched lapels, waist belt + brass buckle & crooked striped tie
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.moveTo(-s * 0.1, -s * 0.13);
    ctx.lineTo(s * 0.06, -s * 0.13);
    ctx.lineTo(-s * 0.05, s * 0.11);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#dc2626';
    ctx.strokeStyle = '#7f1d1d';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-s * 0.06, -s * 0.09);
    ctx.lineTo(0, s * 0.23);
    ctx.lineTo(-s * 0.06, s * 0.3);
    ctx.lineTo(-s * 0.12, s * 0.22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Football / Knight / Pirate torso accents
    if (def?.armorType === 'helmet') {
      drawShadedRoundRect(ctx, -s * 0.3, -s * 0.16, s * 0.6, s * 0.16, 6, '#dc2626', '#7f1d1d', 1.8);
    }
    drawShadedRoundRect(ctx, -s * 0.26, s * 0.3, s * 0.52, s * 0.07, 2, '#451a03', '#1c1917', 1.2, false);
    drawShadedRoundRect(ctx, -s * 0.08, s * 0.29, s * 0.12, s * 0.09, 2, '#facc15', '#854d0e', 1.2, false);
  }

  // Theme Imp on Gargantuar back before thrown
  if (isGarg && !opts.impThrown) {
    drawShadedRoundRect(ctx, s * 0.14, -s * 0.34, s * 0.24, s * 0.26, 4, '#78350f', '#451a03', 1.6);
    drawShadedCircle(ctx, s * 0.26, -s * 0.44, s * 0.16, skinColor, skinStroke, 1.8);
    drawArticulatedEyes(ctx, s * 0.19, s * 0.29, -s * 0.46, s * 0.036, true);
  }

  // (5) Sculpted Zombie Skull + Open Snapping Jaw with Teeth & Hair Wisps
  const headX = -s * 0.04;
  const headY = -s * 0.38;
  const jawDrop = !isGarg && opts.isBiting ? Math.abs(Math.sin(opts.bitePhase ?? opts.time * 12)) * s * 0.11 : s * 0.035;

  // Dark mouth interior behind teeth
  ctx.fillStyle = '#450a0a';
  ctx.beginPath();
  ctx.roundRect(headX - s * 0.21, headY + s * 0.04, s * 0.35, s * 0.13 + jawDrop, 4);
  ctx.fill();

  // Lower mobile jaw
  drawShadedRoundRect(ctx, headX - s * 0.21, headY + s * 0.09 + jawDrop, s * 0.36, s * 0.14, 6, darkenHex(skinColor, 0.14), skinStroke, 2, false);
  // Jagged zombie teeth (lower & upper)
  ctx.fillStyle = '#fef9c3';
  for (const tx of [-s * 0.15, -s * 0.06, s * 0.03]) {
    ctx.fillRect(headX + tx, headY + s * 0.05, s * 0.048, s * 0.048);
    ctx.fillRect(headX + tx + 1, headY + s * 0.07 + jawDrop, s * 0.042, s * 0.042);
  }

  // Sculpted asymmetric zombie cranium (cheekbone & brow bump + side ear)
  drawShadedCircle(ctx, headX + s * 0.24, headY - s * 0.02, s * 0.08, skinColor, skinStroke, 1.6, false);
  ctx.beginPath();
  ctx.moveTo(headX - s * 0.27, headY + s * 0.02);
  ctx.bezierCurveTo(headX - s * 0.31, headY - s * 0.35, headX + s * 0.25, headY - s * 0.35, headX + s * 0.27, headY);
  ctx.bezierCurveTo(headX + s * 0.27, headY + s * 0.11, headX + s * 0.08, headY + s * 0.08, headX - s * 0.27, headY + s * 0.08);
  ctx.closePath();
  ctx.fillStyle = makeRadialShade(ctx, headX - s * 0.05, headY - s * 0.12, s * 0.32, skinColor);
  ctx.fill();
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = skinStroke;
  ctx.stroke();

  // Wispy zombie hair strands on crown
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 1.9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(headX - s * 0.04, headY - s * 0.27);
  ctx.quadraticCurveTo(headX + s * 0.06, headY - s * 0.39, headX + s * 0.15, headY - s * 0.3);
  ctx.moveTo(headX + s * 0.04, headY - s * 0.27);
  ctx.quadraticCurveTo(headX + s * 0.17, headY - s * 0.38, headX + s * 0.23, headY - s * 0.24);
  ctx.stroke();

  drawArticulatedEyes(ctx, headX - s * 0.13, headX + s * 0.05, headY - s * 0.05, s * 0.066, opts.enraged || enemyId === 'boxer_zombie', true, -0.25);

  if (enemyId === 'illusionist_zombie') {
    drawShadedCircle(ctx, headX + s * 0.28, headY + s * 0.06, s * 0.22, '#c084fc', '#581c87', 2);
    drawArticulatedEyes(ctx, headX + s * 0.18, headX + s * 0.34, headY + s * 0.02, s * 0.048, true, false, -0.25);
  }

  // Armor / Headgear
  if (opts.hasArmor !== false && (opts.armorRatio ?? 1) > 0) {
    if (enemyId === 'boxer_zombie') {
      ctx.beginPath();
      ctx.arc(headX, headY - s * 0.06, s * 0.32, Math.PI * 0.92, Math.PI * 2.08);
      ctx.fillStyle = makeRadialShade(ctx, headX, headY - s * 0.1, s * 0.32, '#dc2626');
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = '#7f1d1d';
      ctx.stroke();
      drawShadedCircle(ctx, headX + s * 0.22, headY - s * 0.02, s * 0.09, '#991b1b', '#450a0a', 1.5);
    } else if (enemyId === 'obsidian_knight') {
      drawRivetedPlate(ctx, headX - s * 0.28, headY - s * 0.36, s * 0.56, s * 0.44, 6, '#1e293b', '#f97316', 2.4);
    } else if (enemyId === 'pirate_barrel_zombie') {
      drawRivetedPlate(ctx, -s * 0.52, -s * 0.16, s * 0.66, s * 0.72, 12, '#78350f', '#451a03', 2.4, '#94a3b8');
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-s * 0.5, s * 0.02);
      ctx.lineTo(s * 0.12, s * 0.02);
      ctx.moveTo(-s * 0.5, s * 0.34);
      ctx.lineTo(s * 0.12, s * 0.34);
      ctx.stroke();
    } else if (def?.armorType) {
      drawArmorPieceGeometry(ctx, def.armorType, s, opts.armorRatio ?? 1);
    }
  }

  // (6) Front Outstretched Articulated Arm + Weapons / Gloves / Props
  const punchReach = opts.isPunching ? s * 0.32 : 0;
  ctx.save();
  ctx.translate(s * 0.12, s * 0.03);
  ctx.rotate(isGarg ? gargArmLift : -stride * 0.14 + 0.06);
  drawTaperedLimb(ctx, 0, 0, -s * 0.26 - punchReach * 0.5, s * 0.04, s * 0.088, s * 0.074, coatColor, coatStroke, 1.8);
  // Ragged white shirt cuff
  drawShadedRoundRect(ctx, -s * 0.31 - punchReach * 0.5, -s * 0.02, s * 0.08, s * 0.13, 2, '#e2e8f0', '#475569', 1.2, false);
  drawTaperedLimb(ctx, -s * 0.26 - punchReach * 0.5, s * 0.04, -s * 0.52 - punchReach, s * 0.06, s * 0.07, s * 0.056, skinColor, skinStroke, 1.8);

  if (enemyId === 'boxer_zombie') {
    drawShadedRoundRect(ctx, -s * 0.72 - punchReach, -s * 0.08, s * 0.28, s * 0.26, 10, '#ef4444', '#7f1d1d', 2.2);
    drawShadedRoundRect(ctx, -s * 0.5 - punchReach, -s * 0.04, s * 0.09, s * 0.18, 3, '#f8fafc', '#475569', 1.4, false);
  } else if (enemyId === 'shaolin_monk_zombie' || enemyId === 'kungfu_staff_monk') {
    ctx.save();
    ctx.translate(-s * 0.52, s * 0.04);
    ctx.rotate(opts.staffSpinning ? opts.time * 24 : 0.4);
    drawShadedRoundRect(ctx, -s * 0.46, -s * 0.05, s * 0.92, s * 0.1, 4, '#eab308', '#854d0e', 1.8);
    ctx.restore();
  } else if (enemyId === 'dynamite_sapper' || enemyId === 'west_gold_prospector') {
    drawRivetedPlate(ctx, -s * 0.62, -s * 0.16, s * 0.24, s * 0.34, 4, '#ef4444', '#7f1d1d', 1.8);
    drawShadedCircle(ctx, -s * 0.5, -s * 0.22, s * 0.07, '#fde047', '#f97316', 1.4);
  } else if (enemyId === 'torch_explorer' || enemyId === 'fire_breather_zombie' || enemyId === 'carnival_torch_juggler') {
    drawShadedRoundRect(ctx, -s * 0.58, -s * 0.2, s * 0.08, s * 0.3, 3, '#78350f', '#451a03', 1.8);
    drawFlameTongue(ctx, -s * 0.54, -s * 0.2, s * 0.12, s * 0.22, '#f97316', '#fde047', '#9a3412');
  } else if (enemyId === 'royal_crossbowman' || enemyId === 'confetti_cannon_zombie' || enemyId === 'medieval_royal_crossbow' || enemyId === 'anniv_confetti_thrower') {
    drawRivetedPlate(ctx, -s * 0.72, -s * 0.04, s * 0.28, s * 0.14, 4, '#78350f', '#451a03', 1.8);
  } else if (enemyId === 'excavator_zombie' || enemyId === 'sculptor_zombie' || enemyId === 'renaissance_halberd_guard' || enemyId === 'dark_axe_executioner') {
    drawShadedRoundRect(ctx, -s * 0.64, -s * 0.28, s * 0.1, s * 0.48, 3, '#94a3b8', '#475569', 1.8);
    if (enemyId === 'dark_axe_executioner' || enemyId === 'renaissance_halberd_guard') {
      drawPointedPetal(ctx, -s * 0.64, -s * 0.26, -Math.PI / 2, s * 0.24, s * 0.14, '#cbd5e1', '#1e293b', '#ffffff', 1.8);
    }
  } else if (enemyId === 'flag') {
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-s * 0.48, s * 0.06);
    ctx.lineTo(-s * 0.48, -s * 0.96);
    ctx.stroke();
    drawRivetedPlate(ctx, -s * 0.48, -s * 0.96, s * 0.46, s * 0.28, 3, '#ef4444', '#7f1d1d', 1.8, '#fde047');
  } else if (opts.hasPole) {
    // Striped vaulting pole gripped in outstretched hand
    ctx.strokeStyle = '#eab308';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(-s * 0.74, s * 0.24);
    ctx.lineTo(s * 0.28, -s * 0.46);
    ctx.stroke();
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 4.5;
    ctx.setLineDash([8, 10]);
    ctx.stroke();
    ctx.setLineDash([]);
    drawShadedCircle(ctx, -s * 0.52, s * 0.06, s * 0.07, skinColor, skinStroke, 1.5, false);
  } else if (enemyId === 'halloween_pumpkin_warlock' || enemyId === 'halloween_headless_rider') {
    drawRibbedFruitBody(ctx, -s * 0.56, 0, s * 0.18, s * 0.17, '#f97316', '#7c2d12', 3);
  } else if (enemyId === 'spring_rocket_pyro') {
    drawShadedRoundRect(ctx, -s * 0.66, -s * 0.2, s * 0.22, s * 0.36, 4, '#dc2626', '#7f1d1d', 1.8);
    drawPointedPetal(ctx, -s * 0.55, -s * 0.2, 0, s * 0.16, s * 0.1, '#fde047', '#b45309', '#ffffff', 1.4);
  } else if (enemyId === 'dark_potion_alchemist') {
    drawShadedCircle(ctx, -s * 0.54, -s * 0.02, s * 0.13, '#a855f7', '#581c87', 1.6);
  } else if (enemyId === 'market_lantern_bearer') {
    drawRibbedFruitBody(ctx, -s * 0.56, s * 0.04, s * 0.16, s * 0.18, '#ef4444', '#7f1d1d', 3);
  } else if (isGarg) {
    // Sculpted Wooden Telephone Pole with Crossarm & White Ceramic Insulators
    const wCol = enemyId === 'cyber_titan_zombie' ? '#22d3ee' : '#78350f';
    const wEdge = enemyId === 'cyber_titan_zombie' ? '#0891b2' : '#451a03';
    ctx.save();
    ctx.translate(-s * 0.44, s * 0.04);
    ctx.rotate(opts.isSmashingImpact ? -0.45 : smashWindup > 0 ? 0.35 * smashWindup : -0.15);
    drawTaperedLimb(ctx, 0, 0, 0, -s * 0.96, s * 0.1, s * 0.06, wCol, wEdge, 2.2);
    drawShadedRoundRect(ctx, -s * 0.22, -s * 0.86, s * 0.44, s * 0.09, 3, wCol, wEdge, 1.8);
    drawShadedCircle(ctx, -s * 0.16, -s * 0.9, s * 0.045, '#f8fafc', '#334155', 1.2, false);
    drawShadedCircle(ctx, s * 0.16, -s * 0.9, s * 0.045, '#f8fafc', '#334155', 1.2, false);
    ctx.restore();
  } else {
    drawShadedCircle(ctx, -s * 0.54, s * 0.06, s * 0.068, skinColor, skinStroke, 1.5, false);
    ctx.strokeStyle = skinStroke;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-s * 0.58, s * 0.03);
    ctx.lineTo(-s * 0.65, s * 0.01);
    ctx.moveTo(-s * 0.59, s * 0.08);
    ctx.lineTo(-s * 0.66, s * 0.09);
    ctx.stroke();
  }
  ctx.restore();

  // Shields
  if (opts.hasShield && (opts.shieldRatio ?? 1) > 0) {
    if (enemyId === 'centurion_tortoise' || enemyId === 'medieval_pavise_squire' || enemyId === 'modernexp_riot_agent') {
      drawRivetedPlate(ctx, -s * 0.58, -s * 0.48, s * 0.24, s * 0.96, 8, enemyId === 'modernexp_riot_agent' ? '#1e293b' : '#b45309', '#fde047', 2.4);
    } else if (enemyId === 'beach_board_surfer') {
      drawShadedRoundRect(ctx, -s * 0.54, -s * 0.62, s * 0.2, s * 1.15, 10, '#38bdf8', '#fde047', 2.2);
    } else if (enemyId === 'pirate_corsair_helmsman') {
      drawShadedCircle(ctx, -s * 0.44, -s * 0.04, s * 0.32, '#92400e', '#451a03', 2.2);
    } else {
      drawArmorPieceGeometry(ctx, def?.armorType ?? 'shield', s, opts.shieldRatio ?? 1);
    }
  }

  // Skates / Skateboards / Balloons / Jetpack
  if (enemyId === 'playpark_skateboarder' || enemyId === 'neon_retro_skater' || enemyId === 'snowspring_thaw_skater') {
    drawShadedRoundRect(ctx, -s * 0.42, s * 0.72, s * 0.84, s * 0.12, 5, '#f97316', '#7c2d12', 1.8);
    drawShadedCircle(ctx, -s * 0.24, s * 0.84, s * 0.08, '#334155', '#0f172a', 1.4);
    drawShadedCircle(ctx, s * 0.24, s * 0.84, s * 0.08, '#334155', '#0f172a', 1.4);
  } else if (enemyId === 'anniv_balloon_twister' && opts.flyingHeight) {
    drawShadedCircle(ctx, -s * 0.16, -s * 0.96, s * 0.18, '#ec4899', '#9d174d', 1.8);
    drawShadedCircle(ctx, s * 0.16, -s * 0.92, s * 0.18, '#38bdf8', '#0369a1', 1.8);
  } else if (enemyId === 'galactic_jetpack_trooper' && opts.flyingHeight) {
    drawRivetedPlate(ctx, s * 0.22, -s * 0.14, s * 0.18, s * 0.46, 5, '#64748b', '#0f172a', 1.8);
    drawFlameTongue(ctx, s * 0.31, s * 0.34, s * 0.09, -s * 0.2, '#f97316', '#fde047', '#9a3412');
  }

  // World Special Costume Headpieces & Props
  if (enemyId === 'parrot_buccaneer') {
    drawShadedCircle(ctx, s * 0.22, -s * 0.24, s * 0.13, '#ef4444', '#7f1d1d', 1.6);
    drawPointedPetal(ctx, s * 0.26, -s * 0.24, 0.7, s * 0.22, s * 0.06, '#38bdf8', '#0284c7', '#ffffff', 1.2);
  } else if (enemyId === 'knight_king_zombie' || enemyId === 'egypt_sarcophagus_pharaoh') {
    drawRivetedPlate(ctx, headX - s * 0.2, headY - s * 0.48, s * 0.4, s * 0.16, 3, '#facc15', '#854d0e', 1.8);
  } else if (enemyId === 'electric_jelly_zombie') {
    drawShadedCircle(ctx, headX, headY - s * 0.28, s * 0.24, '#38bdf8', '#0284c7', 1.8);
  } else if (enemyId === 'centurion_tortoise') {
    drawPointedPetal(ctx, headX, headY - s * 0.26, 0, s * 0.28, s * 0.16, '#ef4444', '#7f1d1d', '#fca5a5', 1.6);
  } else if (enemyId === 'sun_hunter_zombie' && (opts.stolenSunCount ?? 0) > 0) {
    drawShadedCircle(ctx, s * 0.28, -s * 0.18, s * 0.16, '#fde047', '#ca8a04', 1.8);
  } else if (enemyId === 'market_lion_guardian') {
    drawRibbedFruitBody(ctx, headX, headY - s * 0.18, s * 0.3, s * 0.26, '#f59e0b', '#b45309', 4);
  } else if (enemyId === 'galactic_alien_invader') {
    drawShadedCircle(ctx, headX - s * 0.12, headY - s * 0.4, s * 0.06, '#38bdf8', '#0369a1', 1.4);
    drawShadedCircle(ctx, headX + s * 0.12, headY - s * 0.4, s * 0.06, '#38bdf8', '#0369a1', 1.4);
  } else if (enemyId === 'egypt_long_mummy') {
    drawShadedRoundRect(ctx, headX - s * 0.26, headY - s * 0.24, s * 0.52, s * 0.1, 3, '#fef3c7', '#92400e', 1.4);
    drawShadedRoundRect(ctx, headX - s * 0.24, headY + s * 0.06, s * 0.48, s * 0.09, 3, '#f5f5f4', '#a8a29e', 1.3);
    ctx.strokeStyle = '#fef3c7';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(s * 0.2, headY + s * 0.1);
    ctx.quadraticCurveTo(s * 0.56, headY + s * 0.2 + Math.sin(opts.time * 7) * 5, s * 0.72, s * 0.26 + Math.cos(opts.time * 7) * 4);
    ctx.stroke();
  }

  // Status Overlays
  if (opts.amberEncased) {
    ctx.save();
    drawShadedRoundRect(ctx, -s * 0.54, -s * 0.8, s * 1.08, s * 1.52, 14, 'rgba(245,158,11,0.52)', '#fef08a', 2.6);
    ctx.strokeStyle = 'rgba(254,240,138,0.68)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-s * 0.34, -s * 0.62);
    ctx.lineTo(-s * 0.14, -s * 0.24);
    ctx.moveTo(s * 0.28, -s * 0.42);
    ctx.lineTo(s * 0.08, -s * 0.02);
    ctx.stroke();
    ctx.restore();
  }
  if (opts.camouflaged && !opts.amberEncased) {
    drawShadedCircle(ctx, -s * 0.16, -s * 0.2, s * 0.07, '#14b8a6', '#0f766e', 1, false);
    drawShadedCircle(ctx, s * 0.14, s * 0.06, s * 0.06, '#a855f7', '#581c87', 1, false);
  }
  if (opts.isFrozenIceBlock) {
    ctx.save();
    drawShadedRoundRect(ctx, -s * 0.52, -s * 0.78, s * 1.04, s * 1.48, 12, 'rgba(103,232,249,0.48)', '#e0f2fe', 2.6);
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-s * 0.34, -s * 0.62);
    ctx.lineTo(-s * 0.14, -s * 0.24);
    ctx.moveTo(s * 0.28, -s * 0.4);
    ctx.lineTo(s * 0.08, 0);
    ctx.stroke();
    ctx.restore();
  }
  if (opts.buttered) {
    drawShadedRoundRect(ctx, headX - s * 0.16, headY - s * 0.36, s * 0.32, s * 0.22, 4, '#fde047', '#ca8a04', 2);
  }
  if (opts.bubbled) {
    ctx.save();
    ctx.globalAlpha = 0.55;
    drawShadedCircle(ctx, 0, -s * 0.05, s * 0.58, '#67e8f9', '#e0f2fe', 2.2);
    ctx.restore();
  }
  if ((opts.trappedShellRatio ?? 0) > 0) {
    ctx.save();
    ctx.globalAlpha = 0.6;
    drawShadedCircle(ctx, 0, 0, s * 0.55, '#fb923c', '#c2410c', 2.4);
    ctx.restore();
  }
  if (opts.stunned || opts.confused) {
    for (let i = 0; i < 3; i++) {
      const a = opts.time * (opts.confused ? -7 : 6) + (i * Math.PI * 2) / 3;
      drawShadedCircle(ctx, Math.cos(a) * s * 0.28, headY - s * 0.34 + Math.sin(a) * 5, 4, opts.confused ? '#e879f9' : '#fde047', '#ca8a04', 1.2);
    }
  }
  if (opts.inked) {
    drawShadedCircle(ctx, -s * 0.14, s * 0.08, s * 0.1, '#1e1b4b', '#0f172a', 1);
    drawShadedCircle(ctx, s * 0.12, -s * 0.26, s * 0.08, '#1e1b4b', '#0f172a', 1);
  }
  if (opts.sapped) {
    drawShadedCircle(ctx, 0, s * 0.36, s * 0.18, '#f59e0b', '#92400e', 1.4);
  }
  if (opts.tearBlinded) {
    drawShadedCircle(ctx, headX - s * 0.1, headY + s * 0.04, s * 0.05, '#7dd3fc', '#0284c7', 1);
  }
  if (opts.sleeping) {
    ctx.fillStyle = '#e9d5ff';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText('Zzz', 0, headY - s * 0.42 - Math.abs(Math.sin(opts.time * 2)) * 5);
  }

  ctx.restore();
}
