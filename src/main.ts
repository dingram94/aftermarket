import { loadCatalog } from "./game/catalog";
import { Game } from "./game/game";
import { Input } from "./game/input";
import { render } from "./game/render";
import type { ItemDef } from "./game/types";

const canvas = document.querySelector<HTMLCanvasElement>("#game")!;
const ctx = canvas.getContext("2d")!;
const catalog = loadCatalog();
const input = new Input();

const hudRun = document.querySelector("#hud-run")!;
const hudHp = document.querySelector("#hud-hp")!;
const hudUser = document.querySelector("#hud-user")!;
const btnAuth = document.querySelector("#btn-auth") as HTMLButtonElement;
const btnBoard = document.querySelector("#btn-board") as HTMLButtonElement;
const shopEl = document.querySelector("#shop")!;
const shopCards = document.querySelector("#shop-cards")!;
const deadEl = document.querySelector("#dead")!;
const deadStats = document.querySelector("#dead-stats")!;
const deadPost = document.querySelector("#dead-post")!;
const boardEl = document.querySelector("#board")!;
const boardList = document.querySelector("#board-list")!;
const hint = document.querySelector("#hint")!;

type Me = { login: string; avatar?: string } | null;
let me: Me = null;
let lastScore: { wave: number; timeMs: number } | null = null;

const game = new Game(catalog, {
  onShop(offers) {
    hint.classList.add("hidden");
    renderShop(offers);
  },
  onDead(payload) {
    lastScore = { wave: payload.wave, timeMs: payload.timeMs };
    deadEl.classList.remove("hidden");
    deadStats.textContent = `Wave ${payload.wave} · ${(payload.timeMs / 1000).toFixed(1)}s · catalog ${payload.catalogSha}`;
    void postScore(payload);
  },
  onHud({ wave, hp, maxHp, levelName }) {
    hudRun.textContent = `${levelName} · Wave ${wave}`;
    hudHp.innerHTML = "";
    for (let i = 0; i < maxHp; i++) {
      const pip = document.createElement("i");
      if (i >= hp) pip.classList.add("empty");
      hudHp.append(pip);
    }
  },
});

function renderShop(offers: ItemDef[]): void {
  shopEl.classList.remove("hidden");
  shopCards.innerHTML = "";
  for (const item of offers) {
    const btn = document.createElement("button");
    btn.className = "card";
    btn.innerHTML = `<strong>${item.name}</strong><span class="muted">${item.blurb ?? item.effect.type} · @${item.author}</span>`;
    btn.addEventListener("click", () => {
      game.pickItem(item.id);
      shopEl.classList.add("hidden");
    });
    shopCards.append(btn);
  }
}

async function refreshMe(): Promise<void> {
  const res = await fetch("/api/me", { credentials: "include" });
  me = res.ok ? ((await res.json()) as Me) : null;
  hudUser.textContent = me?.login ?? "guest";
  btnAuth.textContent = me ? "Sign out" : "Sign in";
}

btnAuth.addEventListener("click", async () => {
  if (me) {
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
    await refreshMe();
    return;
  }
  window.location.href = "/api/auth/github";
});

btnBoard.addEventListener("click", () => void showBoard());
document.querySelector("#btn-dead-board")!.addEventListener("click", () => void showBoard());
document.querySelector("#btn-board-close")!.addEventListener("click", () => {
  boardEl.classList.add("hidden");
});
document.querySelector("#btn-restart")!.addEventListener("click", () => {
  deadEl.classList.add("hidden");
  shopEl.classList.add("hidden");
  game.resetRun();
});

async function showBoard(): Promise<void> {
  boardEl.classList.remove("hidden");
  const res = await fetch(`/api/board?levelId=${game.level.id}`, { credentials: "include" });
  const rows = res.ok ? ((await res.json()) as Array<{ login: string; wave: number; timeMs: number }>) : [];
  boardList.innerHTML = "";
  rows.forEach((row, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<span>${i + 1}</span><span>@${row.login}</span><span>wave ${row.wave} · ${(row.timeMs / 1000).toFixed(1)}s</span>`;
    boardList.append(li);
  });
  if (!rows.length) {
    const li = document.createElement("li");
    li.innerHTML = `<span></span><span class="muted">No runs posted yet. Sign in, then die gloriously.</span><span></span>`;
    boardList.append(li);
  }
}

async function postScore(payload: {
  wave: number;
  timeMs: number;
  levelId: string;
  catalogSha: string;
}): Promise<void> {
  if (!me) {
    deadPost.textContent = "Sign in with GitHub to post this run.";
    return;
  }
  const res = await fetch("/api/scores", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  deadPost.textContent = res.ok ? "Posted to the board." : "Could not post score.";
}

let last = performance.now();
function frame(now: number): void {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  game.update(dt, input.axis());
  render(ctx, canvas, game, now / 1000);
  requestAnimationFrame(frame);
}

void refreshMe();
requestAnimationFrame(frame);
