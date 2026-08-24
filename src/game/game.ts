import { enemyById, levelById, modifierById } from "./catalog";
import type { Attachment, Catalog, Effect, ItemDef, LevelDef } from "./types";

export type ShopOffer = ItemDef;

type Enemy = {
  id: number;
  defId: string;
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  speed: number;
  radius: number;
  color: string;
  shape: "triangle" | "square" | "diamond";
  chase: boolean;
  shoot: boolean;
  splitOnDeath: boolean;
  splitDone: boolean;
  onKillExplode: boolean;
  flash: number;
  shootCd: number;
  vx: number;
  vy: number;
};

type Pellet = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  damage: number;
  pierce: number;
  friendly: boolean;
  life: number;
};

type Floater = { x: number; y: number; text: string; life: number; color: string };

export type GameHooks = {
  onShop: (offers: ShopOffer[]) => void;
  onDead: (payload: { wave: number; timeMs: number; levelId: string; catalogSha: string }) => void;
  onHud: (payload: { wave: number; hp: number; maxHp: number; levelName: string }) => void;
};

const PLAYER_R = 16;
const BASE_SPEED = 210;
const BASE_FIRE = 2.3;
const BASE_DAMAGE = 1;
const MAX_HP = 4;

export class Game {
  readonly catalog: Catalog;
  readonly level: LevelDef;
  private readonly hooks: GameHooks;
  private idSeq = 1;

  paused = false;
  dead = false;
  shopOpen = false;
  timeMs = 0;
  waveIndex = 0;

  roomW = 520;
  roomH = 520;
  playerX = 260;
  playerY = 260;
  aim = 0;
  hp = MAX_HP;
  invuln = 0;
  fireCd = 0;
  fireRateMul = 1;
  damageMul = 1;
  moveMul = 1;
  extraProjectiles = 0;
  pierce = 0;
  onKillExplode = false;
  attachments: Attachment[] = [];
  shake = 0;
  muzzle = 0;

  enemies: Enemy[] = [];
  pellets: Pellet[] = [];
  floaters: Floater[] = [];
  dummy: { x: number; y: number } | null = null;

  constructor(catalog: Catalog, hooks: GameHooks, levelId = "night-shift") {
    this.catalog = catalog;
    this.hooks = hooks;
    this.level = levelById(catalog, levelId);
    this.resetRun();
  }

  resetRun(): void {
    const room = this.level.rooms[0];
    this.roomW = room.w;
    this.roomH = room.h;
    this.playerX = room.w / 2;
    this.playerY = room.h / 2;
    this.aim = 0;
    this.hp = MAX_HP;
    this.invuln = 0;
    this.fireCd = 0;
    this.fireRateMul = 1;
    this.damageMul = 1;
    this.moveMul = 1;
    this.extraProjectiles = 0;
    this.pierce = 0;
    this.onKillExplode = false;
    this.attachments = [];
    this.shake = 0;
    this.muzzle = 0;
    this.enemies = [];
    this.pellets = [];
    this.floaters = [];
    this.dummy = null;
    this.paused = false;
    this.dead = false;
    this.shopOpen = false;
    this.timeMs = 0;
    this.waveIndex = 0;
    this.idSeq = 1;
    this.spawnWave();
    this.emitHud();
  }

  pickItem(id: string): void {
    const item = this.catalog.items.find((i) => i.id === id);
    if (!item || !this.shopOpen) return;
    this.applyEffect(item.effect, "player");
    this.attachments.push({ itemId: item.id, slot: item.attach });
    this.shopOpen = false;
    this.paused = false;
    this.waveIndex += 1;
    this.spawnWave();
    this.emitHud();
  }

  update(dt: number, move: { x: number; y: number }): void {
    if (this.paused || this.dead) return;
    this.timeMs += dt * 1000;
    this.invuln = Math.max(0, this.invuln - dt);
    this.shake = Math.max(0, this.shake - dt * 8);
    this.muzzle = Math.max(0, this.muzzle - dt * 10);

    const speed = BASE_SPEED * this.moveMul;
    this.playerX += move.x * speed * dt;
    this.playerY += move.y * speed * dt;
    this.playerX = clamp(this.playerX, PLAYER_R + 8, this.roomW - PLAYER_R - 8);
    this.playerY = clamp(this.playerY, PLAYER_R + 8, this.roomH - PLAYER_R - 8);

    const target = this.nearestHostile();
    if (target) {
      this.aim = Math.atan2(target.y - this.playerY, target.x - this.playerX);
    } else if (move.x || move.y) {
      this.aim = Math.atan2(move.y, move.x);
    }

    this.fireCd -= dt;
    if (target && this.fireCd <= 0) {
      this.shootAt(this.aim);
      this.fireCd = 1 / (BASE_FIRE * this.fireRateMul);
      this.muzzle = 1;
    }

    for (const e of this.enemies) this.stepEnemy(e, dt);
    for (const p of this.pellets) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
    }
    this.resolveHits();
    this.pellets = this.pellets.filter(
      (p) => p.life > 0 && p.x > -20 && p.y > -20 && p.x < this.roomW + 20 && p.y < this.roomH + 20,
    );
    this.floaters = this.floaters.filter((f) => {
      f.life -= dt;
      f.y -= 18 * dt;
      return f.life > 0;
    });

    if (!this.dead && this.enemies.length === 0 && !this.shopOpen && !this.dummy) {
      this.openShop();
    }
  }

  playerRadius(): number {
    return PLAYER_R;
  }

  displayWave(): number {
    return this.waveIndex + 1;
  }

  private nearestHostile(): { x: number; y: number } | null {
    let best: { x: number; y: number } | null = this.dummy;
    let bestD = this.dummy
      ? Math.hypot(this.dummy.x - this.playerX, this.dummy.y - this.playerY)
      : Infinity;
    for (const e of this.enemies) {
      const d = Math.hypot(e.x - this.playerX, e.y - this.playerY);
      if (d < bestD) {
        bestD = d;
        best = e;
      }
    }
    return best;
  }

  private shootAt(angle: number): void {
    const shots = 1 + this.extraProjectiles;
    for (let i = 0; i < shots; i++) {
      const t = shots === 1 ? 0 : (i / (shots - 1) - 0.5) * 0.34;
      const a = angle + t;
      this.pellets.push({
        x: this.playerX + Math.cos(a) * 22,
        y: this.playerY + Math.sin(a) * 22,
        vx: Math.cos(a) * 430,
        vy: Math.sin(a) * 430,
        damage: BASE_DAMAGE * this.damageMul,
        pierce: this.pierce,
        friendly: true,
        life: 1.2,
      });
    }
  }

  private stepEnemy(e: Enemy, dt: number): void {
    e.flash = Math.max(0, e.flash - dt * 8);
    const dx = this.playerX - e.x;
    const dy = this.playerY - e.y;
    const dist = Math.hypot(dx, dy) || 1;
    if (e.chase) {
      e.vx = (dx / dist) * e.speed;
      e.vy = (dy / dist) * e.speed;
    }
    e.x = clamp(e.x + e.vx * dt, e.radius + 8, this.roomW - e.radius - 8);
    e.y = clamp(e.y + e.vy * dt, e.radius + 8, this.roomH - e.radius - 8);

    if (e.shoot) {
      e.shootCd -= dt;
      if (e.shootCd <= 0) {
        const a = Math.atan2(dy, dx);
        this.pellets.push({
          x: e.x,
          y: e.y,
          vx: Math.cos(a) * 180,
          vy: Math.sin(a) * 180,
          damage: 1,
          pierce: 0,
          friendly: false,
          life: 2,
        });
        e.shootCd = 1.8;
      }
    }

    if (dist < e.radius + PLAYER_R - 2) this.hurt(1, e.x, e.y);
  }

  private resolveHits(): void {
    for (const p of this.pellets) {
      if (p.life <= 0) continue;
      if (!p.friendly) {
        if (Math.hypot(p.x - this.playerX, p.y - this.playerY) < PLAYER_R + 4) {
          this.hurt(p.damage, p.x, p.y);
          p.life = 0;
        }
        continue;
      }
      for (const e of this.enemies) {
        if (e.hp <= 0) continue;
        if (Math.hypot(p.x - e.x, p.y - e.y) <= e.radius + 5) {
          this.damageEnemy(e, p.damage);
          if (p.pierce > 0) p.pierce -= 1;
          else p.life = 0;
          if (p.life <= 0) break;
        }
      }
    }
    this.enemies = this.enemies.filter((e) => e.hp > 0);
  }

  private damageEnemy(e: Enemy, amount: number): void {
    e.hp -= amount;
    e.flash = 1;
    this.floaters.push({
      x: e.x,
      y: e.y - 10,
      text: String(Math.round(amount)),
      life: 0.45,
      color: "#f0c14b",
    });
    if (e.hp <= 0) this.killEnemy(e);
  }

  private killEnemy(e: Enemy): void {
    if (e.onKillExplode || this.onKillExplode) this.explode(e.x, e.y, 54, 2);
    if (e.splitOnDeath && !e.splitDone) {
      for (const offset of [-1, 1]) {
        this.enemies.push(
          this.makeEnemy(e.defId, e.x + offset * 14, e.y, {
            hp: Math.max(1, Math.floor(e.maxHp / 2)),
            maxHp: Math.max(1, Math.floor(e.maxHp / 2)),
            radius: Math.max(8, e.radius * 0.7),
            splitOnDeath: false,
            splitDone: true,
          }),
        );
      }
    }
  }

  private explode(x: number, y: number, radius: number, damage: number): void {
    this.shake = Math.max(this.shake, 3);
    for (const e of this.enemies) {
      if (e.hp <= 0) continue;
      if (Math.hypot(e.x - x, e.y - y) <= radius) {
        e.hp -= damage;
        e.flash = 1;
        if (e.hp <= 0) this.killEnemy(e);
      }
    }
  }

  private hurt(amount: number, fromX: number, fromY: number): void {
    if (this.invuln > 0 || this.dead) return;
    this.hp -= amount;
    this.invuln = 0.7;
    this.shake = 5;
    const a = Math.atan2(this.playerY - fromY, this.playerX - fromX);
    this.playerX += Math.cos(a) * 18;
    this.playerY += Math.sin(a) * 18;
    this.emitHud();
    if (this.hp <= 0) {
      this.hp = 0;
      this.dead = true;
      this.paused = true;
      this.hooks.onDead({
        wave: this.displayWave(),
        timeMs: Math.round(this.timeMs),
        levelId: this.level.id,
        catalogSha: this.catalog.sha,
      });
    }
  }

  private openShop(): void {
    this.shopOpen = true;
    this.paused = true;
    const pool = [...this.catalog.items];
    shuffle(pool);
    this.hooks.onShop(pool.slice(0, Math.min(3, pool.length)));
  }

  private spawnWave(): void {
    const room = this.level.rooms[0];
    const authored = room.waves;
    const template = authored[Math.min(this.waveIndex, authored.length - 1)];
    const extra = Math.max(0, this.waveIndex - authored.length + 1) * 3;
    const count = template.count + extra;
    const def = enemyById(this.catalog, template.enemyId);
    const mods = (template.modifierIds ?? []).map((id) => modifierById(this.catalog, id));
    this.dummy = null;
    this.enemies = [];
    for (let i = 0; i < count; i++) {
      const pos = this.edgePoint(i, count);
      const enemy = this.makeEnemy(def.id, pos.x, pos.y);
      for (const mod of mods) this.applyEffect(mod.effect, enemy);
      this.enemies.push(enemy);
    }
    this.emitHud();
  }

  private makeEnemy(defId: string, x: number, y: number, override: Partial<Enemy> = {}): Enemy {
    const def = enemyById(this.catalog, defId);
    return {
      id: this.idSeq++,
      defId,
      x,
      y,
      hp: def.hp,
      maxHp: def.hp,
      speed: def.speed,
      radius: def.radius ?? 13,
      color: def.color,
      shape: def.shape,
      chase: def.behaviors.includes("chase"),
      shoot: def.behaviors.includes("shoot"),
      splitOnDeath: def.behaviors.includes("splitOnDeath"),
      splitDone: false,
      onKillExplode: false,
      flash: 0,
      shootCd: 1,
      vx: 0,
      vy: 0,
      ...override,
    };
  }

  private applyEffect(effect: Effect, target: "player" | Enemy): void {
    const value = effect.value ?? 1;
    if (target === "player") {
      if (effect.type === "fireRateMul") this.fireRateMul *= value;
      if (effect.type === "damageMul") this.damageMul *= value;
      if (effect.type === "moveSpeedMul") this.moveMul *= value;
      if (effect.type === "extraProjectile") this.extraProjectiles += Math.round(value);
      if (effect.type === "pierce") this.pierce += Math.round(value);
      if (effect.type === "onKillExplode") this.onKillExplode = true;
      return;
    }
    if (effect.type === "moveSpeedMul") target.speed *= value;
    if (effect.type === "damageMul") {
      target.hp = Math.ceil(target.hp * value);
      target.maxHp = target.hp;
    }
    if (effect.type === "onKillExplode") target.onKillExplode = true;
  }

  private edgePoint(i: number, n: number): { x: number; y: number } {
    const pad = 36;
    const t = n === 0 ? 0 : i / n;
    const side = Math.floor(t * 4) % 4;
    const u = t * 4 - side;
    if (side === 0) return { x: pad + u * (this.roomW - pad * 2), y: pad };
    if (side === 1) return { x: this.roomW - pad, y: pad + u * (this.roomH - pad * 2) };
    if (side === 2) return { x: this.roomW - pad - u * (this.roomW - pad * 2), y: this.roomH - pad };
    return { x: pad, y: this.roomH - pad - u * (this.roomH - pad * 2) };
  }

  private emitHud(): void {
    this.hooks.onHud({
      wave: this.displayWave(),
      hp: Math.max(0, this.hp),
      maxHp: MAX_HP,
      levelName: this.level.name,
    });
  }
}

function clamp(v: number, a: number, b: number): number {
  return Math.max(a, Math.min(b, v));
}

function shuffle<T>(arr: T[]): void {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}
