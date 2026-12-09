import { describe, it, expect, beforeEach } from "vitest";
import worker, { igualSeguro } from "../src/index.js";

const TOKEN = "clave-de-prueba-123";

// KV simulado: lo justo que usa el worker (list con metadata, getWithMetadata, put, delete).
function fakeKv() {
  const m = new Map();
  return {
    m,
    async list({ prefix }) {
      return { keys: [...m.entries()].filter(([k]) => k.startsWith(prefix)).map(([name, v]) => ({ name, metadata: v.metadata })), list_complete: true };
    },
    async getWithMetadata(k) {
      const v = m.get(k);
      return v ? { value: v.value, metadata: v.metadata } : { value: null, metadata: null };
    },
    async put(k, value, { metadata } = {}) {
      m.set(k, { value, metadata });
    },
    async delete(k) {
      m.delete(k);
    },
  };
}

let env;
beforeEach(() => {
  env = { SYNC_TOKEN: TOKEN, PROGRESO: fakeKv() };
});
const pedir = (ruta, { method = "GET", body, token = TOKEN, headers = {} } = {}) =>
  worker.fetch(new Request("https://x.dev" + ruta, { method, body, headers: { ...(token ? { Authorization: "Bearer " + token } : {}), ...headers } }), env);

describe("parcialario-sync", () => {
  it("responde a la raíz sin clave (sirve para ver si está vivo)", async () => {
    const r = await pedir("/", { token: null });
    expect(r.status).toBe(200);
  });

  it("rechaza sin clave o con clave equivocada", async () => {
    expect((await pedir("/progreso", { token: null })).status).toBe(401);
    expect((await pedir("/progreso", { token: "otra" })).status).toBe(401);
    env.SYNC_TOKEN = "";
    expect((await pedir("/progreso", { token: "" })).status).toBe(401);
  });

  it("CORS abierto para la compu (archivo local, origen null)", async () => {
    const r = await pedir("/progreso", { method: "OPTIONS", token: null });
    expect(r.status).toBe(204);
    expect(r.headers.get("Access-Control-Allow-Headers")).toContain("Authorization");
  });

  it("sube, lista y baja el código de cada dispositivo", async () => {
    const r1 = await pedir("/progreso/pc-abc123", { method: "PUT", body: "PARC1:H4sIAAAA", headers: { "X-Nombre": "Compu <b>" } });
    expect(r1.status).toBe(200);
    await pedir("/progreso/android-xyz789", { method: "PUT", body: "PARC0:e30=" });
    const lista = await (await pedir("/progreso")).json();
    expect(lista.dispositivos.map((d) => d.id).sort()).toEqual(["android-xyz789", "pc-abc123"]);
    const pc = lista.dispositivos.find((d) => d.id === "pc-abc123");
    expect(pc.nombre).toBe("Compu b");
    await pedir("/progreso/celu-xyz789", { method: "PUT", body: "PARC1:a", headers: { "X-Nombre": "Celular · 84tj" } });
    expect((await (await pedir("/progreso")).json()).dispositivos.find((d) => d.id === "celu-xyz789").nombre).toBe("Celular · 84tj");
    expect(pc.ts).toBeGreaterThan(0);
    expect(pc.codigo).toBeUndefined(); // la lista no trae el contenido
    const uno = await (await pedir("/progreso/pc-abc123")).json();
    expect(uno.codigo).toBe("PARC1:H4sIAAAA");
  });

  it("valida el id y el contenido", async () => {
    expect((await pedir("/progreso/../x", { method: "PUT", body: "PARC1:a" })).status).toBe(404);
    expect((await pedir("/progreso/AB", { method: "PUT", body: "PARC1:a" })).status).toBe(400);
    expect((await pedir("/progreso/pc-abc123", { method: "PUT", body: "hola" })).status).toBe(400);
    expect((await pedir("/progreso/pc-abc123")).status).toBe(404);
    expect((await pedir("/progreso", { method: "PUT", body: "PARC1:a" })).status).toBe(405);
  });

  it("borra un dispositivo", async () => {
    await pedir("/progreso/pc-abc123", { method: "PUT", body: "PARC1:a" });
    expect((await pedir("/progreso/pc-abc123", { method: "DELETE" })).status).toBe(200);
    expect(env.PROGRESO.m.size).toBe(0);
  });

  it("igualSeguro compara bien", async () => {
    expect(await igualSeguro("abc", "abc")).toBe(true);
    expect(await igualSeguro("abc", "abd")).toBe(false);
    expect(await igualSeguro("abc", "abcd")).toBe(false);
  });
});
