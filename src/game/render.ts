import type { Game } from "./game";
import { drawShape } from "./shapes";

export function render(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, game: Game, time: number): void {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = "#07090e";
  ctx.fillRect(0, 0, w, h);

  const pad = 48;
  const scale = Math.min((w - pad * 2) / game.roomW, (h - pad * 2) / game.roomH);
  const ox = (w - game.roomW * scale) / 2 + (Math.random() - 0.5) * game.shake;
  const oy = (h - game.roomH * scale) / 2 + (Math.random() - 0.5) * game.shake;

  ctx.save();
  ctx.translate(ox, oy);
  ctx.scale(scale, scale);
  drawRoom(ctx, game.roomW, game.roomH);
  for (const e of game.enemies) drawEnemy(ctx, e);
  if (game.dummy) drawDummy(ctx, game.dummy.x, game.dummy.y);
  for (const p of game.pellets) drawPellet(ctx, p.x, p.y, p.friendly);
  drawChassis(ctx, game, time);
  for (const f of game.floaters) {
    ctx.globalAlpha = Math.max(0, f.life * 2);
    ctx.fillStyle = f.color;
    ctx.font = "12px sans-serif";
    ctx.fillText(f.text, f.x - 4, f.y);
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

function drawRoom(ctx: CanvasRenderingContext2D, rw: number, rh: number): void {
  ctx.fillStyle = "#121826";
  ctx.fillRect(0, 0, rw, rh);
  ctx.strokeStyle = "#1d2738";
  ctx.lineWidth = 1;
  for (let x = 0; x <= rw; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, rh);
    ctx.stroke();
  }
  for (let y = 0; y <= rh; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(rw, y);
    ctx.stroke();
  }
  ctx.strokeStyle = "#8fa0bf";
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, rw - 8, rh - 8);
}

function drawChassis(ctx: CanvasRenderingContext2D, game: Game, time: number): void {
  ctx.save();
  ctx.translate(game.playerX, game.playerY);
  ctx.rotate(game.aim);
  if (game.invuln > 0 && Math.floor(time * 20) % 2 === 0) ctx.globalAlpha = 0.45;

  ctx.fillStyle = "#c5d0e0";
  roundRect(ctx, -14, -11, 28, 22, 4);
  ctx.fill();
  ctx.strokeStyle = "#2b3548";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#3d4a5c";
  for (const [x, y] of [
    [-8, -6],
    [6, -6],
    [-8, 6],
    [6, 6],
  ] as const) {
    ctx.beginPath();
    ctx.arc(x, y, 1.6, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#f0c14b";
  ctx.beginPath();
  ctx.moveTo(16, 0);
  ctx.lineTo(8, 6);
  ctx.lineTo(8, -6);
  ctx.closePath();
  ctx.fill();

  if (game.muzzle > 0) {
    ctx.fillStyle = `rgba(255,220,140,${game.muzzle})`;
    ctx.beginPath();
    ctx.arc(20, 0, 6 + game.muzzle * 4, 0, Math.PI * 2);
    ctx.fill();
  }

  let orbitI = 0;
  for (const att of game.attachments) {
    ctx.fillStyle = "#7ec8ff";
    if (att.slot === "front") {
      ctx.fillRect(12, -3, 10, 6);
    } else if (att.slot === "side") {
      ctx.fillRect(-4, 12, 10, 5);
      ctx.fillRect(-4, -17, 10, 5);
    } else {
      const a = time * 2 + orbitI * 1.7;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * 22, Math.sin(a) * 22, 4, 0, Math.PI * 2);
      ctx.fill();
      orbitI += 1;
    }
  }
  ctx.restore();
}

function drawEnemy(ctx: CanvasRenderingContext2D, e: {
  x: number;
  y: number;
  radius: number;
  color: string;
  shape: "triangle" | "square" | "diamond";
  flash: number;
  vx: number;
  vy: number;
}): void {
  ctx.save();
  ctx.translate(e.x, e.y);
  ctx.rotate(Math.atan2(e.vy, e.vx) || 0);
  ctx.fillStyle = e.flash > 0 ? "#ffffff" : e.color;
  drawShape(ctx, e.shape, e.radius);
  ctx.fill();
  ctx.strokeStyle = "#0b0d12";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

function drawDummy(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = "#f0c14b";
  ctx.beginPath();
  ctx.arc(0, 0, 10, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawPellet(ctx: CanvasRenderingContext2D, x: number, y: number, friendly: boolean): void {
  ctx.fillStyle = friendly ? "#7ec8ff" : "#e85d4c";
  ctx.beginPath();
  ctx.arc(x, y, 4, 0, Math.PI * 2);
  ctx.fill();
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
