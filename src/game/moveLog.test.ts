import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { clearMoveLog, loadMoveLog, saveMoveLog } from "./moveLog";
import type { MoveLogEntry } from "./types/recap";

const entry: MoveLogEntry = {
  turn: 1,
  playerId: "x",
  role: "mister-x",
  from: 3,
  to: 7,
  transport: "metro",
  payment: "black",
};

function installFakeStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial));

  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => {
      data.set(key, value);
    },
    removeItem: (key: string) => {
      data.delete(key);
    },
  };
}

describe("journal des coups", () => {
  beforeEach(() => {
    installFakeStorage();
  });

  afterEach(() => {
    delete (globalThis as { localStorage?: unknown }).localStorage;
  });

  it("est vide quand rien n'est enregistré", () => {
    expect(loadMoveLog()).toEqual([]);
  });

  it("relit ce qui a été enregistré", () => {
    saveMoveLog([entry]);

    expect(loadMoveLog()).toEqual([entry]);
  });

  it("se vide avec clearMoveLog", () => {
    saveMoveLog([entry]);
    clearMoveLog();

    expect(loadMoveLog()).toEqual([]);
  });

  it("ignore un journal dont une entrée est invalide", () => {
    installFakeStorage({
      "shadow-hunt-movelog-v1": JSON.stringify([entry, { ...entry, transport: "fusée" }]),
    });

    expect(loadMoveLog()).toEqual([]);
  });

  it("ignore un contenu illisible ou qui n'est pas une liste", () => {
    installFakeStorage({ "shadow-hunt-movelog-v1": "{pas du json" });
    expect(loadMoveLog()).toEqual([]);

    installFakeStorage({ "shadow-hunt-movelog-v1": JSON.stringify({ turn: 1 }) });
    expect(loadMoveLog()).toEqual([]);
  });

  it("ne plante pas sans stockage", () => {
    delete (globalThis as { localStorage?: unknown }).localStorage;

    expect(loadMoveLog()).toEqual([]);
    expect(() => saveMoveLog([entry])).not.toThrow();
    expect(() => clearMoveLog()).not.toThrow();
  });
});
