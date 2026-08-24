export type ShapeId = "triangle" | "square" | "diamond";
export type AttachSlot = "front" | "side" | "orbit";
export type ItemEffectType =
  | "fireRateMul"
  | "damageMul"
  | "moveSpeedMul"
  | "extraProjectile"
  | "pierce"
  | "onKillExplode";
export type EnemyBehavior = "chase" | "shoot" | "splitOnDeath";

export type Effect = {
  type: ItemEffectType;
  value?: number;
};

export type ItemDef = {
  id: string;
  name: string;
  author: string;
  attach: AttachSlot;
  effect: Effect;
  blurb?: string;
};

export type EnemyDef = {
  id: string;
  name: string;
  hp: number;
  speed: number;
  shape: ShapeId;
  color: string;
  behaviors: EnemyBehavior[];
  radius?: number;
};

export type ModifierDef = {
  id: string;
  name: string;
  author: string;
  effect: Effect;
};

export type WaveDef = {
  enemyId: string;
  count: number;
  modifierIds?: string[];
};

export type RoomDef = {
  w: number;
  h: number;
  waves: WaveDef[];
};

export type LevelDef = {
  id: string;
  name: string;
  author: string;
  rooms: RoomDef[];
};

export type Catalog = {
  items: ItemDef[];
  enemies: EnemyDef[];
  modifiers: ModifierDef[];
  levels: LevelDef[];
  sha: string;
};

export type Attachment = {
  itemId: string;
  slot: AttachSlot;
};

export type Vec = { x: number; y: number };
