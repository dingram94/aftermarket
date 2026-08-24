import type { Catalog, EnemyDef, ItemDef, LevelDef, ModifierDef } from "./types";

function values<T>(mods: Record<string, { default: T } | T>): T[] {
  return Object.values(mods).map((entry) => {
    if (entry && typeof entry === "object" && "default" in entry) {
      return (entry as { default: T }).default;
    }
    return entry as T;
  });
}

const itemMods = import.meta.glob("../../content/items/*.json", { eager: true }) as Record<
  string,
  { default: ItemDef } | ItemDef
>;
const enemyMods = import.meta.glob("../../content/enemies/*.json", { eager: true }) as Record<
  string,
  { default: EnemyDef } | EnemyDef
>;
const modifierMods = import.meta.glob("../../content/modifiers/*.json", { eager: true }) as Record<
  string,
  { default: ModifierDef } | ModifierDef
>;
const levelMods = import.meta.glob("../../content/levels/*.json", { eager: true }) as Record<
  string,
  { default: LevelDef } | LevelDef
>;

function fnv1a(text: string): string {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, "0");
}

export function loadCatalog(): Catalog {
  const items = values(itemMods).sort((a, b) => a.id.localeCompare(b.id));
  const enemies = values(enemyMods).sort((a, b) => a.id.localeCompare(b.id));
  const modifiers = values(modifierMods).sort((a, b) => a.id.localeCompare(b.id));
  const levels = values(levelMods).sort((a, b) => a.id.localeCompare(b.id));
  const sha = fnv1a(JSON.stringify({ items, enemies, modifiers, levels }));
  return { items, enemies, modifiers, levels, sha };
}

export function enemyById(catalog: Catalog, id: string): EnemyDef {
  const found = catalog.enemies.find((e) => e.id === id);
  if (!found) throw new Error(`Unknown enemy: ${id}`);
  return found;
}

export function modifierById(catalog: Catalog, id: string): ModifierDef {
  const found = catalog.modifiers.find((m) => m.id === id);
  if (!found) throw new Error(`Unknown modifier: ${id}`);
  return found;
}

export function levelById(catalog: Catalog, id: string): LevelDef {
  const found = catalog.levels.find((l) => l.id === id);
  if (!found) throw new Error(`Unknown level: ${id}`);
  return found;
}
