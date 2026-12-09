/* parcialario-sync: guarda el progreso de Parcialario de cada dispositivo (compu, celu) para que se sincronicen solos.
 *
 * No mezcla nada: cada dispositivo sube su "código" (el mismo PARC1:... comprimido que la app ya sabe leer)
 * y baja el de los otros. La mezcla la hace la app con UTN.mergeProgress, que siempre SUMA y nunca borra.
 *
 *   GET    /progreso        lista de dispositivos { id, nombre, ts, bytes } (sin el contenido)
 *   GET    /progreso/:id    el código de ese dispositivo
 *   PUT    /progreso/:id    sube el código propio (cuerpo: texto PARC1:...) · cabecera X-Nombre opcional
 *   DELETE /progreso/:id    borra un dispositivo viejo
 *
 * Todo pide Authorization: Bearer <SYNC_TOKEN>. La compu abre el juego como archivo (origen "null"),
 * por eso CORS es abierto: la protección es la clave, no el origen. */

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Authorization, Content-Type, X-Nombre",
  "Access-Control-Max-Age": "86400",
};
export const MAX_BYTES = 10 * 1024 * 1024; // un progreso real pesa decenas de KB; el límite de KV es 25 MB
const PREFIJO = "dev:";
const RE_ID = /^[a-z0-9-]{3,48}$/;
const RE_CODIGO = /^PARC[01]:[A-Za-z0-9+/=]+$/;

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...CORS },
  });
}

/* comparación en tiempo constante (no da pistas de la clave por cuánto tarda) */
export async function igualSeguro(a, b) {
  const ea = new TextEncoder().encode(String(a));
  const eb = new TextEncoder().encode(String(b));
  if (ea.length !== eb.length) return false;
  if (crypto.subtle && typeof crypto.subtle.timingSafeEqual === "function") return crypto.subtle.timingSafeEqual(ea, eb);
  let d = 0;
  for (let i = 0; i < ea.length; i++) d |= ea[i] ^ eb[i];
  return d === 0;
}

async function autorizado(req, env) {
  if (!env.SYNC_TOKEN) return false;
  const h = req.headers.get("Authorization") || "";
  const m = h.match(/^Bearer\s+(.+)$/);
  return !!m && (await igualSeguro(m[1].trim(), env.SYNC_TOKEN));
}

const limpiarNombre = (s) => String(s || "").replace(/[^\p{L}\p{N} ._·-]/gu, "").slice(0, 40);

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
    if (url.pathname === "/" && req.method === "GET") return json({ ok: true, app: "parcialario-sync" });
    if (!(await autorizado(req, env))) return json({ error: "no autorizado" }, 401);

    const m = url.pathname.match(/^\/progreso(?:\/([^/]+))?\/?$/);
    if (!m) return json({ error: "no existe" }, 404);
    const id = m[1];
    if (id !== undefined && !RE_ID.test(id)) return json({ error: "id de dispositivo inválido" }, 400);

    if (!id) {
      if (req.method !== "GET") return json({ error: "método no permitido" }, 405);
      const lista = [];
      let cursor;
      do {
        const r = await env.PROGRESO.list({ prefix: PREFIJO, cursor });
        r.keys.forEach((k) => lista.push({ id: k.name.slice(PREFIJO.length), ...(k.metadata || {}) }));
        cursor = r.list_complete ? undefined : r.cursor;
      } while (cursor);
      return json({ dispositivos: lista, ahora: Date.now() });
    }

    const clave = PREFIJO + id;
    if (req.method === "GET") {
      const r = await env.PROGRESO.getWithMetadata(clave);
      if (r.value === null) return json({ error: "no existe" }, 404);
      return json({ id, codigo: r.value, ...(r.metadata || {}) });
    }
    if (req.method === "PUT") {
      const largo = Number(req.headers.get("Content-Length") || 0);
      if (largo > MAX_BYTES) return json({ error: "demasiado grande" }, 413);
      const codigo = (await req.text()).trim();
      if (codigo.length > MAX_BYTES) return json({ error: "demasiado grande" }, 413);
      if (!RE_CODIGO.test(codigo)) return json({ error: "no es un código de Parcialario" }, 400);
      const meta = { ts: Date.now(), nombre: limpiarNombre(req.headers.get("X-Nombre")) || id, bytes: codigo.length };
      await env.PROGRESO.put(clave, codigo, { metadata: meta });
      return json({ ok: true, ...meta });
    }
    if (req.method === "DELETE") {
      await env.PROGRESO.delete(clave);
      return json({ ok: true });
    }
    return json({ error: "método no permitido" }, 405);
  },
};
