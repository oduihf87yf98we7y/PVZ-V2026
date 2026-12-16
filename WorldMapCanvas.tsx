import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, CheckCircle2, Coins, KeyRound, Lock, Play, ShoppingBag, Sparkles, ZoomIn, ZoomOut } from 'lucide-react';
import { useI18n } from '../game/i18n';
import { PLANTS_DB } from '../game/plantsData';
import { VisualQuality, getQualityDpr } from '../game/settings';
import { WorldDef } from '../game/types';
import { WORLDS_BY_ID, WORLDS_DB, buildLevelConfig } from '../game/worldsData';
import { ALL_ENEMIES_DB } from '../game/zombiesData';
import { PlantThumb, ZombieThumb } from './SpriteThumb';

const MAP_W = 5400;
const MAP_H = 1500;

interface WorldMapCanvasProps {
  unlockedWorlds: string[];
  completedWorlds: string[];
  worldProgress: Record<string, number>;
  universalKeys: number;
  coins: number;
  keysClaimedByWorld: Record<string, boolean>;
  finalTrophyEarned?: boolean;
  quality?: VisualQuality;
  onSelectLevel: (worldId: string, levelNum: number) => void;
  onUnlockWorld: (worldId: string) => void;
  onOpenShop: () => void;
  onBack: () => void;
}

function drawWorldLandmark(
  ctx: CanvasRenderingContext2D,
  worldId: string,
  cx: number,
  cy: number,
  isOpen: boolean,
  acc: string,
): void {
  ctx.save();
  ctx.translate(cx, cy);
  if (!isOpen) ctx.globalAlpha = 0.72;

  switch (worldId) {
    case 'ancient_egypt': {
      // Pirámides y esfinge
      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.moveTo(-26, 14);
      ctx.lineTo(-6, -18);
      ctx.lineTo(12, 14);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.moveTo(-6, -18);
      ctx.lineTo(12, 14);
      ctx.lineTo(2, 14);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#b45309';
      ctx.beginPath();
      ctx.moveTo(4, 14);
      ctx.lineTo(18, -8);
      ctx.lineTo(30, 14);
      ctx.closePath();
      ctx.fill();
      // Esfinge pequeña delante
      ctx.fillStyle = '#fde68a';
      ctx.fillRect(-20, 7, 16, 8);
      ctx.beginPath();
      ctx.arc(-8, 4, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'pirate_seas': {
      // Barco pirata e isla del tesoro
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(-30, 10, 60, 6);
      ctx.fillStyle = '#78350f';
      ctx.beginPath();
      ctx.moveTo(-24, 2);
      ctx.lineTo(16, 2);
      ctx.lineTo(10, 12);
      ctx.lineTo(-18, 12);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#fef3c7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-4, 2);
      ctx.lineTo(-4, -20);
      ctx.stroke();
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(-4, -18);
      ctx.quadraticCurveTo(10, -10, -4, -2);
      ctx.fill();
      // Isla con palmera
      ctx.fillStyle = '#eab308';
      ctx.beginPath();
      ctx.arc(21, 12, 8, Math.PI, 0);
      ctx.fill();
      ctx.strokeStyle = '#16a34a';
      ctx.beginPath();
      ctx.moveTo(21, 6);
      ctx.lineTo(24, -4);
      ctx.stroke();
      break;
    }
    case 'wild_west': {
      // Vías de tren y cañón rocoso
      ctx.fillStyle = '#9a3412';
      ctx.beginPath();
      ctx.moveTo(-28, 10);
      ctx.lineTo(-22, -16);
      ctx.lineTo(-4, -16);
      ctx.lineTo(2, 10);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#c2410c';
      ctx.beginPath();
      ctx.moveTo(2, 10);
      ctx.lineTo(10, -12);
      ctx.lineTo(26, -12);
      ctx.lineTo(28, 10);
      ctx.closePath();
      ctx.fill();
      // Vías
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 2.5;
      for (let x = -22; x <= 22; x += 8) {
        ctx.beginPath();
        ctx.moveTo(x, 8);
        ctx.lineTo(x + 2, 17);
        ctx.stroke();
      }
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-26, 11);
      ctx.lineTo(26, 11);
      ctx.moveTo(-26, 16);
      ctx.lineTo(26, 16);
      ctx.stroke();
      break;
    }
    case 'far_future': {
      // Torre holográfica futurista
      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 2;
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.moveTo(-10, 16);
      ctx.lineTo(-5, -16);
      ctx.lineTo(5, -16);
      ctx.lineTo(10, 16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, -18, 16, 4.5, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#67e8f9';
      ctx.beginPath();
      ctx.arc(0, -23, 3.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'dark_ages': {
      // Castillo nocturno con luna llena
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(16, -15, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#475569';
      ctx.fillRect(-20, -4, 40, 20);
      ctx.fillRect(-22, -14, 10, 30);
      ctx.fillRect(12, -14, 10, 30);
      ctx.fillStyle = '#312e81';
      ctx.beginPath();
      ctx.moveTo(-24, -14);
      ctx.lineTo(-17, -23);
      ctx.lineTo(-10, -14);
      ctx.moveTo(10, -14);
      ctx.lineTo(17, -23);
      ctx.lineTo(24, -14);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(0, 16, 7, Math.PI, 0);
      ctx.fill();
      break;
    }
    case 'big_wave_beach': {
      // Ola gigante y palmera tropical
      ctx.fillStyle = '#0ea5e9';
      ctx.beginPath();
      ctx.moveTo(-26, 16);
      ctx.quadraticCurveTo(-18, -14, 4, -8);
      ctx.quadraticCurveTo(-4, 0, 12, 16);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#e0f2fe';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(2, -4, 7, Math.PI * 0.9, Math.PI * 1.9);
      ctx.stroke();
      // Palmera
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(18, 16);
      ctx.quadraticCurveTo(22, 2, 16, -8);
      ctx.stroke();
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.ellipse(10, -9, 8, 3, -0.3, 0, Math.PI * 2);
      ctx.ellipse(22, -8, 8, 3, 0.3, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'frostbite_caves': {
      // Glaciar congelado con estalactitas
      ctx.fillStyle = '#bae6fd';
      ctx.beginPath();
      ctx.moveTo(-28, 15);
      ctx.lineTo(-14, -18);
      ctx.lineTo(0, -4);
      ctx.lineTo(14, -20);
      ctx.lineTo(28, 15);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#38bdf8';
      for (let x = -18; x <= 18; x += 9) {
        ctx.beginPath();
        ctx.moveTo(x - 3, -2);
        ctx.lineTo(x + 3, -2);
        ctx.lineTo(x, 12);
        ctx.closePath();
        ctx.fill();
      }
      break;
    }
    case 'lost_city': {
      // Templo dorado en la selva
      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.arc(-20, 6, 10, 0, Math.PI * 2);
      ctx.arc(20, 6, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#eab308';
      ctx.fillRect(-20, 8, 40, 8);
      ctx.fillRect(-15, 0, 30, 8);
      ctx.fillRect(-10, -8, 20, 8);
      ctx.fillStyle = '#ca8a04';
      ctx.fillRect(-6, -15, 12, 7);
      break;
    }
    case 'neon_mixtape_tour': {
      // Radiocasetera retro y luces neón
      ctx.fillStyle = '#1e1b4b';
      ctx.strokeStyle = '#f472b6';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(-24, -8, 48, 24, 4);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-12, -8);
      ctx.lineTo(-12, -16);
      ctx.lineTo(12, -16);
      ctx.lineTo(12, -8);
      ctx.stroke();
      ctx.fillStyle = '#22d3ee';
      ctx.beginPath();
      ctx.arc(-13, 4, 6, 0, Math.PI * 2);
      ctx.arc(13, 4, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-5, -1, 10, 9);
      break;
    }
    case 'jurassic_marsh': {
      // Volcán y cráneo de dinosaurio
      ctx.fillStyle = '#78350f';
      ctx.beginPath();
      ctx.moveTo(-26, 14);
      ctx.lineTo(-8, -14);
      ctx.lineTo(4, -14);
      ctx.lineTo(20, 14);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(-7, -14);
      ctx.lineTo(3, -14);
      ctx.lineTo(0, -4);
      ctx.closePath();
      ctx.fill();
      // Cráneo dino
      ctx.fillStyle = '#f5f5f4';
      ctx.beginPath();
      ctx.roundRect(4, 2, 19, 11, 4);
      ctx.fill();
      ctx.fillStyle = '#1c1917';
      ctx.beginPath();
      ctx.arc(10, 7, 2.2, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'modern_day': {
      // Casa suburbana con jardín y buzón
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(-26, 10, 52, 7);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-18, -3, 26, 15);
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.moveTo(-22, -2);
      ctx.lineTo(-5, -18);
      ctx.lineTo(12, -2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#78350f';
      ctx.fillRect(-9, 3, 7, 9);
      // Buzón
      ctx.fillStyle = '#3b82f6';
      ctx.fillRect(16, 1, 7, 5);
      ctx.fillRect(19, 6, 2, 8);
      break;
    }
    case 'kung_fu_world': {
      // Pagoda oriental y gong
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-14, 0, 28, 15);
      ctx.fillStyle = '#b91c1c';
      ctx.beginPath();
      ctx.moveTo(-24, 0);
      ctx.quadraticCurveTo(0, -10, 24, 0);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-18, -10);
      ctx.quadraticCurveTo(0, -20, 18, -10);
      ctx.closePath();
      ctx.fill();
      // Gong dorado
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(18, 6, 7, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'sky_city': {
      // Isla flotante con dirigibles
      ctx.fillStyle = '#4ade80';
      ctx.beginPath();
      ctx.ellipse(0, 6, 24, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#78350f';
      ctx.beginPath();
      ctx.moveTo(-20, 7);
      ctx.lineTo(20, 7);
      ctx.lineTo(0, 21);
      ctx.closePath();
      ctx.fill();
      // Dirigible
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.ellipse(-6, -12, 16, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-10, -5, 8, 4);
      break;
    }
    case 'underwater_world': {
      // Arrecife de coral y submarino
      ctx.strokeStyle = '#fb7185';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-18, 16);
      ctx.lineTo(-18, 3);
      ctx.moveTo(-18, 9);
      ctx.lineTo(-24, 4);
      ctx.moveTo(16, 16);
      ctx.lineTo(16, 2);
      ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.ellipse(0, -4, 18, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(-3, -17, 5, 7);
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(-5, -4, 3, 0, Math.PI * 2);
      ctx.arc(5, -4, 3, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'heian_era': {
      // Portal Torii y cerezos en flor
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-16, -8, 4, 24);
      ctx.fillRect(12, -8, 4, 24);
      ctx.fillRect(-22, -13, 44, 4);
      ctx.fillRect(-19, -5, 38, 3);
      ctx.fillStyle = '#fbcfe8';
      ctx.beginPath();
      ctx.arc(-20, -14, 7, 0, Math.PI * 2);
      ctx.arc(20, -12, 7, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'renaissance_age': {
      // Cúpula renacentista y engranajes
      ctx.fillStyle = '#ea580c';
      ctx.beginPath();
      ctx.arc(-4, 2, 16, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#fed7aa';
      ctx.fillRect(-20, 2, 32, 14);
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(-6, -18, 4, 6);
      // Engranaje
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(17, 6, 7, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }
    case 'steam_age': {
      // Locomotora a vapor y tuberías
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.arc(-14, -17, 6, 0, Math.PI * 2);
      ctx.arc(-6, -21, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#78350f';
      ctx.fillRect(-20, -4, 34, 15);
      ctx.fillRect(2, -13, 12, 12);
      ctx.fillStyle = '#475569';
      ctx.fillRect(-16, -12, 5, 9);
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(-12, 13, 5, 0, Math.PI * 2);
      ctx.arc(0, 13, 5, 0, Math.PI * 2);
      ctx.arc(11, 13, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'fairy_forest': {
      // Árbol mágico con setas luminosas
      ctx.fillStyle = '#78350f';
      ctx.fillRect(-5, -2, 10, 18);
      ctx.fillStyle = '#c084fc';
      ctx.beginPath();
      ctx.arc(0, -10, 15, 0, Math.PI * 2);
      ctx.fill();
      // Setas luminosas
      ctx.fillStyle = '#2dd4bf';
      ctx.beginPath();
      ctx.arc(-16, 10, 6, Math.PI, 0);
      ctx.arc(16, 11, 5, Math.PI, 0);
      ctx.fill();
      break;
    }
    case 'caliginous_carnival': {
      // Carpa de feria oscura y noria
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(12, -4, 13, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#4c1d95';
      ctx.beginPath();
      ctx.moveTo(-24, 15);
      ctx.lineTo(-10, -10);
      ctx.lineTo(4, 15);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fb7185';
      ctx.beginPath();
      ctx.moveTo(-10, -10);
      ctx.lineTo(-3, 15);
      ctx.lineTo(-17, 15);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'moon_base_z': {
      // Cráter lunar con cúpula espacial
      ctx.fillStyle = '#94a3b8';
      ctx.beginPath();
      ctx.ellipse(0, 11, 26, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(0, 8, 18, Math.PI, 0);
      ctx.fill();
      ctx.strokeStyle = '#e0f2fe';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 8, 18, Math.PI, 0);
      ctx.stroke();
      break;
    }
    case 'secret_realms': {
      // Ciudadela oculta entre cristales
      ctx.fillStyle = '#a855f7';
      ctx.beginPath();
      ctx.moveTo(-22, 14);
      ctx.lineTo(-16, -10);
      ctx.lineTo(-8, 14);
      ctx.moveTo(8, 14);
      ctx.lineTo(16, -12);
      ctx.lineTo(24, 14);
      ctx.fill();
      ctx.fillStyle = '#e9d5ff';
      ctx.fillRect(-8, -14, 16, 28);
      ctx.fillStyle = '#6366f1';
      ctx.beginPath();
      ctx.moveTo(-10, -14);
      ctx.lineTo(0, -24);
      ctx.lineTo(10, -14);
      ctx.fill();
      break;
    }
    case 'holiday_mashup': {
      // Árbol festivo con regalos
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.moveTo(0, -21);
      ctx.lineTo(16, 8);
      ctx.lineTo(-16, 8);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(0, -22, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-16, 9, 10, 8);
      ctx.fillStyle = '#3b82f6';
      ctx.fillRect(6, 9, 10, 8);
      break;
    }
    case 'lunar_rainbow_market': {
      // Farolillos brillantes y puente arcoíris
      ctx.strokeStyle = '#f472b6';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 16, 22, Math.PI, 0);
      ctx.stroke();
      ctx.strokeStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(0, 16, 18, Math.PI, 0);
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(-14, -12, 5, 0, Math.PI * 2);
      ctx.arc(14, -12, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'spring_festival': {
      // Dragón festivo y fuegos artificiales
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-22, 10);
      ctx.quadraticCurveTo(-8, -4, 4, 8);
      ctx.quadraticCurveTo(14, 16, 20, -2);
      ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(20, -4, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.8;
      for (let a = 0; a < 6; a++) {
        const ang = (a / 6) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(-12, -13);
        ctx.lineTo(-12 + Math.cos(ang) * 7, -13 + Math.sin(ang) * 7);
        ctx.stroke();
      }
      break;
    }
    case 'haunting_halloween': {
      // Calabaza iluminada y lápidas
      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      ctx.roundRect(10, -2, 12, 17, 4);
      ctx.fill();
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.ellipse(-6, 4, 14, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#15803d';
      ctx.fillRect(-8, -10, 4, 5);
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(-10, 2, 2.5, 0, Math.PI * 2);
      ctx.arc(-2, 2, 2.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'childrens_playpark': {
      // Tobogán y calesita infantil
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-22, 14);
      ctx.lineTo(-22, -8);
      ctx.lineTo(-6, 14);
      ctx.stroke();
      ctx.fillStyle = '#f43f5e';
      ctx.beginPath();
      ctx.moveTo(0, -2);
      ctx.lineTo(13, -15);
      ctx.lineTo(26, -2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.fillRect(3, -2, 20, 16);
      break;
    }
    case 'parkour_party': {
      // Rampas urbanas y muros de salto
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(-24, 14);
      ctx.quadraticCurveTo(-12, 14, -4, -6);
      ctx.lineTo(-4, 14);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(2, -12, 9, 26);
      ctx.fillStyle = '#a3e635';
      ctx.fillRect(15, -2, 9, 16);
      break;
    }
    case 'anniversary_carnival': {
      // Torta gigante y cañón de confeti
      ctx.fillStyle = '#f472b6';
      ctx.fillRect(-18, 2, 36, 14);
      ctx.fillStyle = '#fbcfe8';
      ctx.fillRect(-13, -9, 26, 11);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-2, -17, 4, 8);
      ctx.fillStyle = '#22d3ee';
      ctx.beginPath();
      ctx.arc(-12, -15, 2.5, 0, Math.PI * 2);
      ctx.arc(14, -14, 2.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'snow_seek_spring': {
      // Flores brotando entre la nieve
      ctx.fillStyle = '#e0f2fe';
      ctx.beginPath();
      ctx.arc(0, 16, 24, Math.PI, 0);
      ctx.fill();
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-8, 6);
      ctx.lineTo(-8, -8);
      ctx.moveTo(8, 7);
      ctx.lineTo(8, -10);
      ctx.stroke();
      ctx.fillStyle = '#f472b6';
      ctx.beginPath();
      ctx.arc(-8, -10, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(8, -12, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'parallel_universe_41': {
      // Grieta dimensional violeta
      ctx.strokeStyle = '#c084fc';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(0, -21);
      ctx.lineTo(-8, -6);
      ctx.lineTo(6, 2);
      ctx.lineTo(-4, 18);
      ctx.stroke();
      ctx.fillStyle = '#e879f9';
      ctx.fillRect(-16, -8, 5, 5);
      ctx.fillRect(13, 3, 5, 5);
      break;
    }
    case 'parallel_universe_42': {
      // Portal cuántico invertido
      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 17, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#f472b6';
      ctx.beginPath();
      ctx.ellipse(0, 0, 10, 21, Math.PI / 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(0, 0, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'galactic_space': {
      // Planeta anillado, cohete y nebulosa
      ctx.fillStyle = '#a855f7';
      ctx.beginPath();
      ctx.arc(-4, 2, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(-4, 2, 21, 6, -0.35, 0, Math.PI * 2);
      ctx.stroke();
      // Cohete
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(18, -18);
      ctx.lineTo(23, -6);
      ctx.lineTo(13, -6);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'abyssal_subaquatic': {
      // Trinchera oceánica con sonar abisal
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.moveTo(-26, 16);
      ctx.lineTo(-14, -8);
      ctx.lineTo(-4, 16);
      ctx.moveTo(4, 16);
      ctx.lineTo(16, -10);
      ctx.lineTo(26, 16);
      ctx.fill();
      ctx.strokeStyle = '#2dd4bf';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 14, -0.9, 0.9);
      ctx.stroke();
      break;
    }
    case 'circus_world': {
      // Carpa rayada roja y blanca con foco
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(-22, 14);
      ctx.lineTo(0, -17);
      ctx.lineTo(22, 14);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.moveTo(-10, 14);
      ctx.lineTo(0, -17);
      ctx.lineTo(10, 14);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(0, -19, 3.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'desert_world': {
      // Dunas, cráneo de toro y cactus gigante
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(-8, 16, 20, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(10, -14, 7, 28);
      ctx.fillRect(3, -6, 7, 5);
      ctx.fillRect(17, -9, 7, 5);
      // Cráneo blanco
      ctx.fillStyle = '#fafaf9';
      ctx.beginPath();
      ctx.arc(-10, 7, 6, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'halloween_fan_world': {
      // Metrópolis Industrial: Fábrica con chimeneas de humo y caldera
      ctx.fillStyle = '#475569';
      ctx.fillRect(-22, -2, 44, 18);
      ctx.fillStyle = '#334155';
      ctx.fillRect(-17, -18, 7, 16);
      ctx.fillRect(-3, -15, 7, 13);
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.arc(-13, -22, 4.5, 0, Math.PI * 2);
      ctx.arc(1, -20, 4, 0, Math.PI * 2);
      ctx.fill();
      // Caldera encendida
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.arc(12, 8, 7, Math.PI, 0);
      ctx.fill();
      break;
    }
    case 'modern_expanded': {
      // Rascacielos modernos y antenas
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(-20, -6, 12, 22);
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(-5, -18, 13, 34);
      ctx.fillStyle = '#0ea5e9';
      ctx.fillRect(11, -2, 11, 18);
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(1, -18);
      ctx.lineTo(1, -26);
      ctx.stroke();
      break;
    }
    case 'medieval_kingdom':
    default: {
      // Fortaleza real con puente levadizo
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(-20, -10, 40, 26);
      ctx.fillRect(-22, -16, 10, 6);
      ctx.fillRect(-5, -16, 10, 6);
      ctx.fillRect(12, -16, 10, 6);
      ctx.fillStyle = '#78350f';
      ctx.beginPath();
      ctx.roundRect(-7, 2, 14, 16, 3);
      ctx.fill();
      ctx.fillStyle = acc;
      ctx.fillRect(-2, -23, 8, 5);
      break;
    }
  }
  ctx.restore();
}

function WorldQuickIcon({ arch, color }: { arch: string; color: string }) {
  switch (arch) {
    case 'pyramids':
      return (
        <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
          <polygon points="2,16 9,4 16,16" fill={color} />
          <polygon points="10,16 15,8 19,16" fill="currentColor" opacity="0.7" />
        </svg>
      );
    case 'galleon':
    case 'palm':
      return (
        <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
          <path d="M3 13h14l-2 4H5l-2-4z" fill={color} />
          <path d="M10 3v10h5c0-4-2-8-5-10z" fill="currentColor" />
        </svg>
      );
    case 'factory':
    case 'gears':
      return (
        <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
          <rect x="3" y="9" width="14" height="8" fill={color} />
          <rect x="5" y="4" width="3" height="5" fill="currentColor" />
          <rect x="11" y="5" width="3" height="4" fill="currentColor" />
        </svg>
      );
    case 'skyline':
    case 'metro':
      return (
        <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
          <rect x="3" y="8" width="4" height="9" fill="currentColor" />
          <rect x="8" y="4" width="5" height="13" fill={color} />
          <rect x="14" y="10" width="3" height="7" fill="currentColor" />
        </svg>
      );
    case 'castle':
    case 'citadel':
      return (
        <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
          <path d="M3 6h3v2h2V6h4v2h2V6h3v11H3V6z" fill={color} />
          <rect x="8" y="12" width="4" height="5" fill="#0f172a" />
        </svg>
      );
    case 'nebula':
    case 'tesseract':
    case 'prism_tower':
      return (
        <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
          <circle cx="10" cy="10" r="4.5" fill={color} />
          <ellipse cx="10" cy="10" rx="8.5" ry="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
          <polygon points="10,2 17,9 14,17 6,17 3,9" fill={color} />
          <circle cx="10" cy="10" r="2.5" fill="#0f172a" />
        </svg>
      );
  }
}

export function WorldMapCanvas({
  unlockedWorlds,
  completedWorlds,
  worldProgress,
  universalKeys,
  coins,
  keysClaimedByWorld,
  finalTrophyEarned = false,
  quality = 'ultra',
  onSelectLevel,
  onUnlockWorld,
  onOpenShop,
  onBack,
}: WorldMapCanvasProps) {
  const { t } = useI18n();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cameraRef = useRef({
    x: 680,
    y: 660,
    zoom: 0.78,
    targetX: null as number | null,
    targetY: null as number | null,
    vx: 0,
    vy: 0,
    dragging: false,
    dragMoved: false,
    lastClientX: 0,
    lastClientY: 0,
    dirty: true,
  });

  const [zoomLabel, setZoomLabel] = useState(78);
  const [selectedWorld, setSelectedWorld] = useState<WorldDef | null>(null);
  const [unlockPromptWorld, setUnlockPromptWorld] = useState<WorldDef | null>(null);

  const centerOnWorld = (world: WorldDef) => {
    cameraRef.current.targetX = world.mapX;
    cameraRef.current.targetY = world.mapY;
    cameraRef.current.vx = 0;
    cameraRef.current.vy = 0;
    cameraRef.current.dirty = true;
  };

  const adjustZoom = (delta: number) => {
    const next = Math.max(0.65, Math.min(1.25, Number((cameraRef.current.zoom + delta).toFixed(2))));
    cameraRef.current.zoom = next;
    cameraRef.current.dirty = true;
    setZoomLabel(Math.round(next * 100));
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let raf = 0;
    let lastTs = performance.now();

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = getQualityDpr(quality);
      canvas.width = Math.floor(parent.clientWidth * dpr);
      canvas.height = Math.floor(parent.clientHeight * dpr);
      cameraRef.current.dirty = true;
    };
    resize();
    window.addEventListener('resize', resize);
    cameraRef.current.dirty = true;

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const cam = cameraRef.current;
      const dpr = getQualityDpr(quality);
      const viewW = canvas.width / dpr;
      const viewH = canvas.height / dpr;

      let moving = cam.dragging;
      if (cam.targetX !== null && cam.targetY !== null) {
        cam.x += (cam.targetX - cam.x) * Math.min(1, dt * 8);
        cam.y += (cam.targetY - cam.y) * Math.min(1, dt * 8);
        moving = true;
        if (Math.hypot(cam.targetX - cam.x, cam.targetY - cam.y) < 3) {
          cam.targetX = null;
          cam.targetY = null;
        }
      } else if (!cam.dragging && (Math.abs(cam.vx) > 0.5 || Math.abs(cam.vy) > 0.5)) {
        cam.x += cam.vx * dt;
        cam.y += cam.vy * dt;
        cam.vx *= Math.pow(0.08, dt);
        cam.vy *= Math.pow(0.08, dt);
        moving = true;
      }

      cam.x = Math.max(250, Math.min(MAP_W - 250, cam.x));
      cam.y = Math.max(220, Math.min(MAP_H - 220, cam.y));

      if (!moving && !cam.dirty) {
        raf = requestAnimationFrame(frame);
        return;
      }
      cam.dirty = false;

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const bg = ctx.createLinearGradient(0, 0, 0, viewH);
        bg.addColorStop(0, '#0c1222');
        bg.addColorStop(1, '#1e1b4b');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, viewW, viewH);

        ctx.save();
        ctx.translate(viewW / 2, viewH / 2);
        ctx.scale(cam.zoom, cam.zoom);
        ctx.translate(-cam.x, -cam.y);

        // Subtle grid lines across the 5400x1500 map
        ctx.strokeStyle = 'rgba(148,163,184,0.08)';
        ctx.lineWidth = 2;
        for (let gx = 0; gx <= MAP_W; gx += 300) {
          ctx.beginPath();
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, MAP_H);
          ctx.stroke();
        }
        for (let gy = 0; gy <= MAP_H; gy += 300) {
          ctx.beginPath();
          ctx.moveTo(0, gy);
          ctx.lineTo(MAP_W, gy);
          ctx.stroke();
        }

        // Connecting expedition paths between 38 worlds
        ctx.lineCap = 'round';
        for (let i = 0; i < WORLDS_DB.length - 1; i++) {
          const a = WORLDS_DB[i];
          const b = WORLDS_DB[i + 1];
          const bothOpen = unlockedWorlds.includes(a.id) && unlockedWorlds.includes(b.id);
          ctx.strokeStyle = bothOpen ? 'rgba(74,222,128,0.65)' : 'rgba(148,163,184,0.28)';
          ctx.lineWidth = bothOpen ? 8 : 5;
          ctx.setLineDash(bothOpen ? [] : [12, 10]);
          ctx.beginPath();
          ctx.moveTo(a.mapX, a.mapY);
          ctx.quadraticCurveTo((a.mapX + b.mapX) / 2, (a.mapY + b.mapY) / 2 - 45, b.mapX, b.mapY);
          ctx.stroke();
        }
        ctx.setLineDash([]);

        // Draw World Island Nodes with 38 Iconic Landmarks and ZERO World Numbers
        for (const w of WORLDS_DB) {
          const isOpen = unlockedWorlds.includes(w.id);
          const isCompleted = completedWorlds.includes(w.id);
          const prog = worldProgress[w.id] || 0;
          const [p1, p2] = w.palette;

          ctx.save();
          // Island Outer Ring
          ctx.beginPath();
          ctx.arc(w.mapX, w.mapY, isOpen ? 56 : 48, 0, Math.PI * 2);
          ctx.fillStyle = isOpen ? p2 : '#1e293b';
          ctx.fill();
          ctx.lineWidth = isCompleted ? 5 : 3;
          ctx.strokeStyle = isCompleted ? '#fde047' : isOpen ? w.acc : '#475569';
          ctx.stroke();

          // Inner Planet/Island Core
          ctx.beginPath();
          ctx.arc(w.mapX, w.mapY, isOpen ? 44 : 36, 0, Math.PI * 2);
          ctx.fillStyle = isOpen ? p1 : '#334155';
          ctx.fill();

          // Iconic Landmark Structure (no world number anywhere)
          drawWorldLandmark(ctx, w.id, w.mapX, w.mapY - 2, isOpen, w.acc);

          // Progress or Lock Corner Pill
          ctx.fillStyle = '#0f172a';
          ctx.beginPath();
          ctx.roundRect(w.mapX + 20, w.mapY - 52, 38, 20, 10);
          ctx.fill();
          ctx.strokeStyle = isOpen ? w.acc : '#64748b';
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.fillStyle = isOpen ? '#f8fafc' : '#cbd5e1';
          ctx.font = 'bold 11px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(isOpen ? `${prog}/10` : '🔒', w.mapX + 39, w.mapY - 41);

          // Label plate below node
          ctx.fillStyle = 'rgba(15,23,42,0.9)';
          ctx.beginPath();
          ctx.roundRect(w.mapX - 92, w.mapY + 60, 184, 30, 8);
          ctx.fill();
          ctx.strokeStyle = isOpen ? 'rgba(255,255,255,0.2)' : 'rgba(148,163,184,0.2)';
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.fillStyle = isOpen ? '#f8fafc' : '#94a3b8';
          ctx.font = 'bold 12px sans-serif';
          ctx.fillText(w.name, w.mapX, w.mapY + 76);
          ctx.restore();
        }

        ctx.restore();
      }
      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [unlockedWorlds, completedWorlds, worldProgress, quality]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const cam = cameraRef.current;
    cam.dragging = true;
    cam.dragMoved = false;
    cam.targetX = null;
    cam.targetY = null;
    cam.lastClientX = e.clientX;
    cam.lastClientY = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const cam = cameraRef.current;
    if (!cam.dragging) return;
    const dx = e.clientX - cam.lastClientX;
    const dy = e.clientY - cam.lastClientY;
    if (Math.abs(dx) + Math.abs(dy) > 4) cam.dragMoved = true;
    cam.x -= dx / cam.zoom;
    cam.y -= dy / cam.zoom;
    cam.vx = (-dx / cam.zoom) * 14;
    cam.vy = (-dy / cam.zoom) * 14;
    cam.lastClientX = e.clientX;
    cam.lastClientY = e.clientY;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const cam = cameraRef.current;
    const wasClick = !cam.dragMoved;
    cam.dragging = false;

    if (wasClick && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const vx = e.clientX - rect.left - rect.width / 2;
      const vy = e.clientY - rect.top - rect.height / 2;
      const mapX = cam.x + vx / cam.zoom;
      const mapY = cam.y + vy / cam.zoom;

      const hit = WORLDS_DB.find((w) => Math.hypot(w.mapX - mapX, w.mapY - mapY) <= 68);
      if (hit) {
        if (unlockedWorlds.includes(hit.id)) {
          setSelectedWorld(hit);
        } else {
          setUnlockPromptWorld(hit);
        }
      }
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    adjustZoom(e.deltaY < 0 ? 0.1 : -0.1);
  };

  const openWorld = (worldId: string) => {
    const w = WORLDS_BY_ID[worldId];
    if (!w) return;
    centerOnWorld(w);
    if (unlockedWorlds.includes(w.id)) setSelectedWorld(w);
    else setUnlockPromptWorld(w);
  };

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden bg-slate-950 text-stone-100 select-none">
      {/* Top Map HUD */}
      <header className="z-20 flex flex-wrap items-center justify-between gap-3 border-b border-stone-800 bg-stone-900/95 px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-1.5 rounded-lg border border-stone-700 bg-stone-800 px-3 py-1.5 text-sm font-medium text-stone-200 hover:bg-stone-700 whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" />
            {t('home')}
          </button>
          <div>
            <h1 className="text-base font-bold font-display text-white sm:text-lg">
              {t('mapTitle')}
            </h1>
            <p className="text-xs text-stone-400">
              {t('mapHint', { zoom: zoomLabel, open: unlockedWorlds.length })}
              {finalTrophyEarned ? ` · ${t('goldenTrophyBadge')}` : ''}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-lg border border-amber-400/50 bg-amber-950/50 px-3 py-1.5 text-sm font-bold text-amber-300 font-mono-nums">
            <Coins className="h-4 w-4 text-amber-400" />
            <span>{coins}</span>
          </div>
          <button
            type="button"
            onClick={onOpenShop}
            className="flex items-center gap-1.5 rounded-lg border border-amber-500/60 bg-amber-900/60 px-3 py-1.5 text-xs font-bold text-amber-200 hover:bg-amber-800/70 whitespace-nowrap"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            {t('shopShort')}
          </button>
          <div
            data-testid="universal-keys-counter"
            className="flex items-center gap-2 rounded-lg border border-amber-500/50 bg-amber-950/50 px-3.5 py-1.5 text-sm font-bold text-amber-300 font-mono-nums"
          >
            <KeyRound className="h-4 w-4 text-amber-400" />
            <span>
              {t('universalKeysLabel')}: {universalKeys}
            </span>
          </div>
          <button
            type="button"
            onClick={() => adjustZoom(-0.15)}
            aria-label="Alejar mapa"
            className="rounded-lg border border-stone-700 bg-stone-800 p-2 text-stone-200 hover:bg-stone-700"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => adjustZoom(0.15)}
            aria-label="Acercar mapa"
            className="rounded-lg border border-stone-700 bg-stone-800 p-2 text-stone-200 hover:bg-stone-700"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Giant 5400x1500 Interactive Canvas */}
      <div className="relative flex-1 overflow-hidden">
        <canvas
          ref={canvasRef}
          data-testid="world-map-canvas"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onWheel={handleWheel}
          className="h-full w-full cursor-grab active:cursor-grabbing"
        />
      </div>

      {/* Bottom Quick-Jump Iconic Bar (Zero World Numbers) */}
      <nav
        aria-label="Salto rápido a los mundos"
        className="z-20 flex items-center gap-1.5 overflow-x-auto border-t border-stone-800 bg-stone-900/95 px-3 py-2"
      >
        {WORLDS_DB.map((w) => {
          const isOpen = unlockedWorlds.includes(w.id);
          const isDone = completedWorlds.includes(w.id);
          return (
            <button
              key={w.id}
              type="button"
              onClick={() => openWorld(w.id)}
              title={w.name}
              aria-label={w.name}
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md border transition-colors ${
                isDone
                  ? 'border-amber-400 bg-amber-950/60 text-amber-200'
                  : isOpen
                  ? 'border-emerald-500/60 bg-emerald-950/60 text-emerald-200 hover:bg-emerald-900/70'
                  : 'border-stone-700 bg-stone-800/80 text-stone-400 hover:bg-stone-700'
              }`}
            >
              <WorldQuickIcon arch={w.arch} color={isOpen ? w.acc : '#94a3b8'} />
            </button>
          );
        })}
      </nav>

      {/* World 10-Level Selector Modal */}
      {selectedWorld && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedWorld.name}
        >
          <div className="w-full max-w-2xl rounded-2xl border border-stone-700 bg-stone-900 p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-stone-800 pb-4">
              <div>
                <div className="text-xs font-semibold text-emerald-400">
                  {selectedWorld.timeOfDay.toUpperCase()} · Clima (niveles especiales): {selectedWorld.weatherEvent}
                </div>
                <h2 className="text-2xl font-bold font-display text-white">{selectedWorld.name}</h2>
                <p className="mt-1 text-xs text-stone-400">
                  Terreno especial: {selectedWorld.boardHazard} · Soles iniciales: {selectedWorld.startingSun} · Mayoría de niveles estándar sin eventos
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedWorld(null)}
                className="rounded-lg border border-stone-700 bg-stone-800 px-3 py-1.5 text-xs font-semibold text-stone-300 hover:bg-stone-700"
              >
                {t('close')}
              </button>
            </div>

            {/* World Gargantuar, Zombot Boss & World Specials Showcase */}
            <div className="mt-4 flex items-center gap-3 rounded-xl border border-stone-800 bg-stone-950/60 p-3">
              <ZombieThumb enemyId={selectedWorld.zombotId} size={50} />
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-rose-400">
                  Jefe Zombot (Nv. 10): {ALL_ENEMIES_DB[selectedWorld.zombotId]?.name}
                </div>
                <p className="text-[11px] text-amber-300">
                  {t('worldBossLabel')} (Nv. 3–10): {ALL_ENEMIES_DB[selectedWorld.gargantuarId].name}
                </p>
                <p className="mt-0.5 text-[11px] text-stone-400">
                  Tropas de época:{' '}
                  {[selectedWorld.worldSpecialId, ...selectedWorld.worldZombieIds]
                    .map((id) => ALL_ENEMIES_DB[id]?.name)
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              </div>
            </div>

            {/* 10 Levels Grid */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((lv) => {
                const prog = worldProgress[selectedWorld.id] || 0;
                const cleared = lv <= prog;
                const available = lv <= prog + 1;
                const cfg = buildLevelConfig(selectedWorld.id, lv);
                const reward = cfg.rewardPlant;
                const modeLabel =
                  cfg.levelMode === 'save_our_seeds'
                    ? 'Protege'
                    : cfg.levelMode === 'ambush'
                    ? 'Emboscada'
                    : cfg.levelMode === 'last_stand'
                    ? '3000 ☀'
                    : cfg.levelMode === 'locked_loaded'
                    ? 'Mazo Fijo'
                    : cfg.levelMode === 'chaos'
                    ? 'Caos 2x'
                    : cfg.levelMode === 'conveyor'
                    ? 'Cinta'
                    : cfg.isFinalGameBattle
                    ? '🏆 Final'
                    : cfg.hasZomboss
                    ? 'Jefe Zombot'
                    : cfg.levelMode === 'boss'
                    ? 'Jefe'
                    : null;

                const hasWeatherOrHazard = cfg.weatherEvent !== 'none' || cfg.boardHazard !== 'none';
                const hasAnyEvent = Boolean(modeLabel) || hasWeatherOrHazard;

                return (
                  <button
                    key={lv}
                    type="button"
                    disabled={!available}
                    onClick={() => {
                      const wid = selectedWorld.id;
                      setSelectedWorld(null);
                      onSelectLevel(wid, lv);
                    }}
                    className={`flex flex-col items-center justify-between rounded-xl border p-2.5 text-center transition-colors ${
                      cleared
                        ? 'border-emerald-500/70 bg-emerald-950/40 hover:bg-emerald-900/50'
                        : available
                        ? 'border-amber-400 bg-stone-800 hover:bg-stone-700'
                        : 'cursor-not-allowed border-stone-800 bg-stone-950/40 opacity-45'
                    }`}
                  >
                    <div className="flex items-center gap-1 text-xs font-bold text-white">
                      <span>Nv. {lv}</span>
                      {cleared && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
                    </div>
                    <div className="my-1.5 flex min-h-[40px] flex-col items-center justify-center gap-0.5">
                      {reward ? (
                        <div className="flex flex-col items-center">
                          <PlantThumb plantId={reward} size={28} />
                          <span className="mt-0.5 text-[10px] font-semibold text-emerald-300 truncate max-w-[95px]">
                            {PLANTS_DB[reward].name}
                          </span>
                          {lv === 5 && (
                            <span className="mt-0.5 flex items-center gap-0.5 text-[9px] font-bold text-amber-300">
                              <KeyRound className="h-2.5 w-2.5" />
                              {keysClaimedByWorld[selectedWorld.id] ? 'Completado' : '+1 Llave'}
                            </span>
                          )}
                        </div>
                      ) : lv === 5 || lv === 10 ? (
                        <div className="flex flex-col items-center text-amber-300">
                          <KeyRound className="h-4 w-4" />
                          <span className="mt-0.5 text-[10px] font-bold">
                            {cfg.isFinalGameBattle
                              ? '🏆 Zombot Final'
                              : cfg.hasZomboss
                              ? 'Zombot +1 Llave'
                              : lv === 5 && keysClaimedByWorld[selectedWorld.id]
                              ? 'Completado'
                              : '+1 Llave'}
                          </span>
                        </div>
                      ) : (
                        <Play className="h-4 w-4 text-stone-400" />
                      )}
                    </div>
                    <span className={`text-[10px] ${hasAnyEvent ? 'font-semibold text-amber-300' : 'text-stone-400'}`}>
                      {modeLabel ? `${modeLabel} · ${cfg.flagCount}b` : `Estándar · ${cfg.flagCount}b`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Locked World Key Unlock Confirmation (Zero World Numbers) */}
      {unlockPromptWorld && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Desbloquear ${unlockPromptWorld.name}`}
        >
          <div className="w-full max-w-md rounded-2xl border border-stone-700 bg-stone-900 p-6 shadow-2xl">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-950/60 text-amber-400">
                {universalKeys > 0 ? <KeyRound className="h-6 w-6" /> : <Lock className="h-6 w-6" />}
              </div>
              <div>
                <div className="text-xs font-semibold text-stone-400">
                  {t('unlockWorldTitle')}
                </div>
                <h2 className="text-xl font-bold font-display text-white">{unlockPromptWorld.name}</h2>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-stone-800 bg-stone-950/70 p-3 text-xs text-stone-300 space-y-1.5">
              <div>
                Plantas exclusivas (Nv. 1, Nv. 5 y Nv. 9):{' '}
                <strong className="text-emerald-300">
                  {PLANTS_DB[unlockPromptWorld.unlockL1].name}
                </strong>
                ,{' '}
                <strong className="text-emerald-300">
                  {PLANTS_DB[unlockPromptWorld.unlockL5].name}
                </strong>{' '}
                y{' '}
                <strong className="text-emerald-300">
                  {PLANTS_DB[unlockPromptWorld.unlockL9].name}
                </strong>
              </div>
              <div>
                Zombistein jefe:{' '}
                <strong className="text-rose-300">{ALL_ENEMIES_DB[unlockPromptWorld.gargantuarId].name}</strong>
              </div>
              <div className="text-stone-400">
                Completa el Nivel 5 de cualquier mundo abierto para obtener +1 Llave Universal.
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setUnlockPromptWorld(null)}
                className="rounded-lg border border-stone-700 bg-stone-800 px-4 py-2 text-sm font-semibold text-stone-200 hover:bg-stone-700"
              >
                {t('cancel')}
              </button>
              {universalKeys > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    const target = unlockPromptWorld;
                    onUnlockWorld(target.id);
                    setUnlockPromptWorld(null);
                    setSelectedWorld(target);
                  }}
                  className="flex items-center gap-1.5 rounded-lg bg-amber-500 px-4 py-2 text-sm font-bold text-stone-950 hover:bg-amber-400"
                >
                  <Sparkles className="h-4 w-4" />
                  {t('unlockWorldBtn')}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
