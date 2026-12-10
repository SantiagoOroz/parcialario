/* Simulador del panel de Cloudflare: ejercicio tipo 'cfsim' (misiones sobre un panel que funciona)
   y las pantallas 'cfhome' / 'cfzone' para el ejercicio 'ui' (clic en el lugar correcto).
   Todo es ficticio y local: dominio mitienda.com.ar, IPs de documentación. No se conecta a nada.

   Ejercicio:  { type:'cfsim', page:'dns', start:{ ...cambios al estado inicial },
                 goals:[ { t:'texto del objetivo', ok:(s, probar)=>bool, why:'por qué' } ] }
   `probar(url, {pais, ip})` simula un pedido desde internet con la configuración actual. */
(function () {
  const UTN = window.UTN,
    esc = UTN.esc;
  const ZONA = 'mitienda.com.ar';
  const SIM = (UTN.cfsim = { ZONA });

  /* ---------- estado ---------- */
  const base = () => ({
    dns: [],
    ssl: 'full', alwaysHttps: false, minTls: '1.0', originCa: false,
    cacheLevel: 'standard', browserTtl: '4 hours', devMode: false, purged: [], purgedAll: false,
    cacheRules: [], waf: [], rate: [], redirects: [], underAttack: false, botFight: false,
    workers: [], buckets: [], tunnels: [], access: [],
    origin: { ip: '203.0.113.10', https: true, cert: 'valid', forcesHttps: false, up: true }
  });
  SIM.estado = function (start) {
    const s = base();
    const c = JSON.parse(JSON.stringify(start || {}));
    if (c.origin) c.origin = Object.assign(s.origin, c.origin);
    return Object.assign(s, c);
  };

  /* ---------- simulación de un pedido ---------- */
  const completo = (n) => {
    n = String(n || '').trim().toLowerCase().replace(/\.$/, '');
    if (n === '@' || n === ZONA) return ZONA;
    if (!n) return '';
    return n.endsWith('.' + ZONA) ? n : n + '.' + ZONA;
  };
  SIM.completo = completo;
  const partir = (url) => {
    const m = /^(?:(https?):\/\/)?([^/?#]+)([^#]*)?$/i.exec(String(url).trim()) || [];
    return { scheme: (m[1] || 'https').toLowerCase(), host: (m[2] || '').toLowerCase(), path: m[3] || '/' };
  };
  const patron = (p) => new RegExp('^' + String(p).trim().replace(/^https?:\/\//, '').replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$', 'i');
  const cumple = (c, req) => {
    if (!c || !c.field) return true;
    const v = String({ country: req.pais, path: req.path.split('?')[0], ip: req.ip, ua: req.ua, host: req.host }[c.field] || '').toLowerCase();
    const w = String(c.value || '').trim().toLowerCase();
    if (!w) return false;
    if (c.op === 'eq') return v === w;
    if (c.op === 'ne') return v !== w;
    if (c.op === 'contains') return v.includes(w);
    if (c.op === 'starts') return v.startsWith(w);
    return false;
  };
  const ESTATICO = /\.(css|js|png|jpe?g|gif|webp|svg|ico|woff2?|pdf|zip|mp4)(\?|$)/i;
  const ipCF = (host) => '104.21.' + (host.length * 7 % 90 + 10) + '.' + (host.length * 13 % 200 + 20);

  /* devuelve { code, estado, tags:[], lineas:[] }. `vistos` recuerda lo que ya quedó en caché */
  SIM.probar = function (s, url, opt, vistos) {
    opt = opt || {};
    const u = partir(url);
    const req = { host: u.host, path: u.path, pais: (opt.pais || 'AR').toUpperCase(), ip: opt.ip || '198.51.100.7', ua: opt.ua || 'Mozilla/5.0' };
    const L = ['> ' + u.scheme.toUpperCase() + ' GET ' + u.host + u.path + '   (desde ' + req.pais + ')'];
    const fin = (code, estado, extra, tags) => ({ code, estado, tags: tags || [], lineas: L.concat(extra || []) });
    const rec = s.dns.find((r) => ['A', 'AAAA', 'CNAME'].includes(r.type) && completo(r.name) === u.host);
    if (!rec) return fin(0, 'NXDOMAIN', ['DNS: no existe ningún registro para ' + u.host, 'DNS_PROBE_FINISHED_NXDOMAIN'], ['nxdomain']);
    if (!rec.proxy) {
      L.push('DNS → ' + rec.content + '   (DNS only: se ve la IP real del servidor)');
      if (!s.origin.up) return fin(0, 'sin conexión', ['ERR_CONNECTION_REFUSED'], ['directo']);
      if (u.scheme === 'https' && (!s.origin.https || s.origin.cert !== 'valid')) return fin(0, 'certificado inválido', ['NET::ERR_CERT_AUTHORITY_INVALID (el navegador habla directo con tu servidor)'], ['directo']);
      return fin(200, 'OK directo', ['HTTP 200 · sin caché, sin WAF y sin protección DDoS de Cloudflare'], ['directo']);
    }
    L.push('DNS → ' + ipCF(u.host) + '   (IP de Cloudflare; la del origen queda oculta)');
    for (const r of s.waf) {
      if (cumple(r.c1, req) && cumple(r.c2, req)) {
        if (r.action === 'skip') break;
        if (r.action === 'block') return fin(403, 'bloqueado', ['HTTP 403 · Sorry, you have been blocked (regla «' + r.name + '»)'], ['bloqueado']);
        return fin(403, 'desafío', ['HTTP 403 · ' + (r.action === 'managed' ? 'Managed Challenge' : 'JS Challenge') + ' (regla «' + r.name + '»)'], ['desafio']);
      }
    }
    if (s.underAttack) return fin(403, 'desafío', ['HTTP 403 · «Just a moment…» (I\'m Under Attack Mode)'], ['desafio']);
    const lim = s.rate.find((r) => u.path.startsWith(r.path));
    if (lim && (opt.veces || 1) > lim.limit) return fin(429, 'limitado', ['HTTP 429 · Too Many Requests: más de ' + lim.limit + ' pedidos en ' + lim.period + ' (regla «' + lim.name + '»)'], ['limitado']);
    if (u.scheme === 'http' && s.alwaysHttps) return fin(301, 'redirige', ['HTTP 301 → https://' + u.host + u.path + '   (Always Use HTTPS)'], ['redirige']);
    const red = s.redirects.find((r) => patron(r.from).test(u.host + u.path));
    if (red) return fin(+red.code, 'redirige', ['HTTP ' + red.code + ' → ' + red.to + '   (Redirect Rule «' + red.name + '»)'], ['redirige:' + red.to]);

    const tun = s.tunnels.find((t) => t.hosts.some((h) => completo(h.host) === u.host));
    const app = s.access.find((a) => completo(a.host) === u.host);
    if (app) {
      const mail = (opt.email || '').toLowerCase();
      if (!mail) return fin(302, 'pide login', ['HTTP 302 → pantalla de login de Cloudflare Access (' + app.name + ')'], ['login']);
      const pasa = app.action === 'allow' && (app.rule === 'everyone' || (app.rule === 'domain' && mail.endsWith('@' + app.value.replace(/^@/, '').toLowerCase())) || (app.rule === 'email' && mail === app.value.toLowerCase()));
      if (!pasa) return fin(403, 'denegado', ['HTTP 403 · Access: ese usuario no cumple la política'], ['denegado']);
      L.push('Access: identidad verificada (' + mail + ')');
    }
    const w = s.workers.find((x) => x.deployed && x.route && patron(x.route).test(u.host + u.path));
    if (w) {
      const m = /new Response\(\s*(['"`])([\s\S]*?)\1/.exec(w.live);
      return fin(200, 'Worker', ['HTTP 200 · respondido por el Worker «' + w.name + '» en el borde', m ? m[2] : '(respuesta del Worker)'], ['worker']);
    }
    const bk = s.buckets.find((b) => completo(b.domain) === u.host);
    if (bk) {
      const obj = u.path.slice(1);
      return bk.objects.includes(obj) ? fin(200, 'R2', ['HTTP 200 · objeto «' + obj + '» servido desde el bucket R2 «' + bk.name + '»'], ['r2']) : fin(404, 'no está', ['HTTP 404 · el bucket no tiene ese objeto'], ['r2']);
    }
    if (tun) {
      const h = tun.hosts.find((x) => completo(x.host) === u.host);
      return fin(200, 'túnel', ['HTTP 200 · llega por el túnel «' + tun.name + '» a ' + h.service + ' (sin puertos abiertos)'], ['tunel']);
    }

    const o = s.origin;
    const regla = s.cacheRules.find((r) => u.path.startsWith(r.path));
    const cacheable = s.cacheLevel !== 'bypass' && (regla ? regla.action === 'cache' : ESTATICO.test(u.path));
    const clave = u.host + (s.cacheLevel === 'ignore' ? u.path.split('?')[0] : u.path);
    const guardado = vistos && vistos.has(clave) && cacheable && !s.devMode;
    if (!guardado) {
      const cifrado = s.ssl === 'full' || s.ssl === 'strict';
      if (!o.up) return fin(521, 'error 521', ['Error 521 · Web server is down: tu servidor rechaza la conexión'], ['521']);
      if (cifrado && !o.https) return fin(525, 'error 525', ['Error 525 · SSL handshake failed: el origen no habla HTTPS'], ['525']);
      if (s.ssl === 'strict' && o.cert !== 'valid' && !s.originCa) return fin(526, 'error 526', ['Error 526 · Invalid SSL certificate: en Full (strict) el certificado del origen no es válido'], ['526']);
      if (!cifrado && o.forcesHttps && (u.scheme === 'https' || s.ssl === 'off')) {
        return fin(301, 'bucle', ['Cloudflare pide por HTTP → el origen redirige a HTTPS → Cloudflare vuelve a pedir por HTTP → …', 'ERR_TOO_MANY_REDIRECTS'], ['bucle']);
      }
    }
    if (s.ssl === 'off' && u.scheme === 'https') return fin(301, 'sin cifrar', ['SSL apagado: el visitante termina en http:// sin cifrado'], ['inseguro']);
    let cf;
    if (!cacheable) cf = regla || s.cacheLevel === 'bypass' ? 'BYPASS' : 'DYNAMIC';
    else if (s.devMode) cf = 'BYPASS';
    else cf = guardado ? 'HIT' : 'MISS';
    if (cacheable && !s.devMode && vistos) vistos.add(clave);
    L.push(u.scheme === 'https' ? 'Tramo visitante ↔ Cloudflare: cifrado' : 'Tramo visitante ↔ Cloudflare: SIN cifrar');
    L.push(cf === 'HIT' ? 'Tramo Cloudflare ↔ origen: ni se usa (salió de la caché)' : 'Tramo Cloudflare ↔ origen: ' + (s.ssl === 'strict' ? 'cifrado y certificado verificado' : s.ssl === 'full' ? 'cifrado, sin verificar el certificado' : 'SIN cifrar'));
    return fin(200, 'OK', ['HTTP 200', 'cf-cache-status: ' + cf], [cf]);
  };

  /* ---------- menú del panel ---------- */
  const MENU = [
    ['Account', [['workers', 'Workers & Pages'], ['r2', 'R2 Object Storage'], ['tunnels', 'Zero Trust · Tunnels'], ['access', 'Zero Trust · Access']]],
    [ZONA, [['overview', 'Overview'], ['dns', 'DNS · Records'], ['ssl', 'SSL/TLS · Overview'], ['edge', 'SSL/TLS · Edge Certificates'], ['originca', 'SSL/TLS · Origin Server'], ['caching', 'Caching · Configuration'], ['cacherules', 'Caching · Cache Rules'], ['waf', 'Security · Security rules'], ['rate', 'Security · Rate limiting'], ['secset', 'Security · Settings'], ['redirects', 'Rules · Redirect Rules']]]
  ];

  /* ---------- piezas de interfaz ---------- */
  const opts = (list, sel) => list.map((o) => { const [v, t] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(v)}"${String(v) === String(sel) ? ' selected' : ''}>${esc(t)}</option>`; }).join('');
  const campo = (lbl, html) => `<label class="cf-f"><span>${lbl}</span>${html}</label>`;
  const inp = (k, v, ph) => `<input type="text" data-k="${k}" value="${esc(v || '')}" placeholder="${esc(ph || '')}" spellcheck="false" autocomplete="off" autocapitalize="off">`;
  const sel = (k, list, v, re) => `<select data-k="${k}"${re ? ' data-re' : ''}>${opts(list, v)}</select>`;
  const sw = (act, on, label) => `<button type="button" class="cf-sw${on ? ' on' : ''}" data-act="${act}" role="switch" aria-checked="${!!on}" aria-label="${esc(label)}"><i></i></button>`;
  const btn = (act, t, cls, arg) => `<button type="button" class="cf-btn ${cls || ''}" data-act="${act}"${arg != null ? ` data-arg="${arg}"` : ''}>${t}</button>`;
  const card = (t, d, body) => `<section class="cf-card"><h4>${t}</h4>${d ? `<p>${d}</p>` : ''}${body || ''}</section>`;
  const row = (t, d, ctl) => `<section class="cf-card cf-row"><div><h4>${t}</h4><p>${d}</p></div><div>${ctl}</div></section>`;
  const tabla = (cols, filas, vacio) => (filas.length ? `<div class="cf-scroll"><table class="cf-t"><thead><tr>${cols.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${filas.map((f) => `<tr>${f.map((c, i) => `<td data-l="${cols[i]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : `<div class="cf-empty">${vacio}</div>`);
  const forma = (titulo, campos, extra) => `<div class="cf-form"><b>${titulo}</b><div class="cf-fields">${campos}</div>${extra || ''}<div class="cf-actions">${btn('cancel', 'Cancel', 'ghost')}${btn('save', 'Save', 'blue')}</div></div>`;
  const CAMPOS = [['country', 'Country (ip.src.country)'], ['path', 'URI Path'], ['ip', 'IP Source Address'], ['ua', 'User Agent'], ['host', 'Hostname']];
  const OPS = [['eq', 'equals'], ['ne', 'does not equal'], ['contains', 'contains'], ['starts', 'starts with']];
  const ACC = { block: 'Block', managed: 'Managed Challenge', js: 'JS Challenge', skip: 'Skip' };
  const expr = (c) => (c && c.field ? ({ country: 'ip.src.country', path: 'http.request.uri.path', ip: 'ip.src', ua: 'http.user_agent', host: 'http.host' }[c.field] + ' ' + { eq: 'eq', ne: 'ne', contains: 'contains', starts: 'starts_with' }[c.op] + ' "' + c.value + '"') : '');
  const PLANTILLA = "export default {\n  async fetch(request, env, ctx) {\n    return new Response('Hello World!');\n  },\n};";

  /* ---------- páginas ---------- */
  const PAGES = {
    overview: (s) => `<h3>Overview</h3><p class="cf-sub">${ZONA} · <span class="cf-ok">● Active</span> · plan Free</p>` +
      card('Quick actions', '', `<div class="cf-actions left"><span class="cf-lbl">Under Attack Mode</span>${sw('underAttack', s.underAttack, 'Under Attack Mode')}<span class="cf-lbl">Development Mode</span>${sw('devMode', s.devMode, 'Development Mode')}</div>`) +
      card('Cloudflare nameservers', 'En tu registrador tienen que estar estos dos:', '<code>ada.ns.cloudflare.com</code><br><code>bob.ns.cloudflare.com</code>'),

    dns: (s, ui) => {
      const f = ui.form;
      let form = '';
      if (f) {
        const proxiable = ['A', 'AAAA', 'CNAME'].includes(f.type);
        const lbl = { A: 'IPv4 address', AAAA: 'IPv6 address', CNAME: 'Target', MX: 'Mail server', TXT: 'Content' }[f.type];
        form = forma(f.id != null ? 'Edit record' : 'Add record',
          campo('Type', sel('type', ['A', 'AAAA', 'CNAME', 'MX', 'TXT'], f.type, true)) +
          campo('Name (@ = raíz)', inp('name', f.name, 'www')) +
          campo(lbl, inp('content', f.content, f.type === 'A' ? '192.0.2.1' : '')) +
          (f.type === 'MX' ? campo('Priority', inp('prio', f.prio, '10')) : ''),
          `<div class="cf-actions left"><span class="cf-lbl">Proxy status</span>${proxiable ? sw('formProxy', f.proxy, 'Proxy status') + `<span class="cf-pill ${f.proxy ? 'on' : ''}">${f.proxy ? '☁ Proxied' : '☁ DNS only'}</span>` : '<span class="cf-pill">☁ DNS only (este tipo no se puede proxear)</span>'}<span class="cf-lbl">TTL: Auto</span></div>`);
      }
      return `<h3>DNS Records</h3><p class="cf-sub">Tocá la nube para cambiar entre Proxied y DNS only.</p>${f ? '' : `<div class="cf-actions">${btn('addDns', '+ Add record', 'blue')}</div>`}${form}` +
        tabla(['Type', 'Name', 'Content', 'Proxy status', 'Actions'], s.dns.map((r, i) => [
          r.type, esc(r.name), esc(r.content) + (r.type === 'MX' ? ` <small>(prio ${esc(r.prio || '')})</small>` : ''),
          ['A', 'AAAA', 'CNAME'].includes(r.type) ? `<button type="button" class="cf-pill ${r.proxy ? 'on' : ''}" data-act="cloud" data-arg="${i}">☁ ${r.proxy ? 'Proxied' : 'DNS only'}</button>` : '<span class="cf-pill">☁ DNS only</span>',
          btn('editDns', 'Edit', 'link', i) + btn('delDns', 'Delete', 'link red', i)
        ]), 'Todavía no hay registros DNS.');
    },

    ssl: (s) => `<h3>SSL/TLS encryption</h3><p class="cf-sub">Cómo viaja el tráfico entre el visitante, Cloudflare y tu servidor.</p>
      <div class="cf-flow"><span>🧑 Browser</span><b class="${s.ssl === 'off' ? 'no' : 'si'}">${s.ssl === 'off' ? '— sin cifrar —' : '🔒'}</b><span>☁ Cloudflare</span><b class="${s.ssl === 'full' || s.ssl === 'strict' ? 'si' : 'no'}">${s.ssl === 'strict' ? '🔒✓' : s.ssl === 'full' ? '🔒' : '— sin cifrar —'}</b><span>🖥 Origin</span></div>` +
      [['off', 'Off (not secure)', 'Sin cifrado.'], ['flexible', 'Flexible', 'Cifra solo hasta Cloudflare.'], ['full', 'Full', 'Cifra hasta el origen, sin validar su certificado.'], ['strict', 'Full (strict)', 'Cifra hasta el origen y valida el certificado.']]
        .map(([v, t, d]) => `<button type="button" class="cf-radio${s.ssl === v ? ' on' : ''}" data-act="ssl" data-arg="${v}"><i></i><span><b>${t}</b><small>${d}</small></span></button>`).join(''),

    edge: (s) => '<h3>Edge Certificates</h3>' +
      card('Universal certificate', `<code>*.${ZONA}, ${ZONA}</code> · <span class="cf-ok">Active</span>`) +
      row('Always Use HTTPS', 'Redirige todo pedido http:// a https://.', sw('alwaysHttps', s.alwaysHttps, 'Always Use HTTPS')) +
      row('Minimum TLS Version', 'Rechaza versiones viejas de TLS.', sel('minTls', ['1.0', '1.1', '1.2', '1.3'], s.minTls)),

    originca: (s) => '<h3>Origin Server</h3>' +
      card('Origin Certificates', 'Certificado gratuito que emite Cloudflare para instalar en tu servidor. Solo Cloudflare confía en él (sirve para Full (strict), no para visitas directas).',
        s.originCa ? '<span class="cf-ok">✓ Origin certificate creado e instalado en el servidor</span>' : btn('originCa', 'Create Certificate', 'blue')),

    caching: (s, ui) => '<h3>Caching Configuration</h3>' +
      card('Purge Cache', 'Borra lo que Cloudflare tiene guardado para que lo vuelva a pedir al origen.',
        (ui.form && ui.form.purge ? `<div class="cf-form"><b>Custom Purge · URL</b>${inp('url', ui.form.url, 'https://' + ZONA + '/archivo.css')}<div class="cf-actions">${btn('cancel', 'Cancel', 'ghost')}${btn('save', 'Purge', 'blue')}</div></div>` : `<div class="cf-actions left">${btn('customPurge', 'Custom Purge', 'blue')}${btn('purgeAll', 'Purge Everything', 'ghost')}</div>`) +
        (s.purgedAll ? '<p class="cf-ok">Se purgó TODA la caché.</p>' : '') + s.purged.map((u) => `<p class="cf-ok">Purgado: ${esc(u)}</p>`).join('')) +
      row('Caching Level', 'Standard: cada query string es un archivo distinto.', sel('cacheLevel', [['standard', 'Standard'], ['ignore', 'Ignore query string'], ['bypass', 'No cache']], s.cacheLevel)) +
      row('Browser Cache TTL', 'Cuánto guarda el navegador del visitante.', sel('browserTtl', ['2 minutes', '30 minutes', '4 hours', '1 day', '1 year'], s.browserTtl)) +
      row('Development Mode', 'Saltea la caché por 3 horas mientras hacés cambios.', sw('devMode', s.devMode, 'Development Mode')),

    cacherules: (s, ui) => {
      const f = ui.form;
      return `<h3>Cache Rules</h3><p class="cf-sub">Deciden qué rutas se guardan y cuáles no.</p>` +
        (f ? forma('Create rule', campo('Rule name', inp('name', f.name)) + campo('URI Path starts with', inp('path', f.path, '/blog/')) + campo('Cache eligibility', sel('action', [['cache', 'Eligible for cache'], ['bypass', 'Bypass cache']], f.action))) : `<div class="cf-actions">${btn('addCacheRule', 'Create rule', 'blue')}</div>`) +
        tabla(['Name', 'If path starts with', 'Then', ''], s.cacheRules.map((r, i) => [esc(r.name), `<code>${esc(r.path)}</code>`, r.action === 'cache' ? 'Eligible for cache' : 'Bypass cache', btn('del', 'Delete', 'link red', 'cacheRules:' + i)]), 'Sin reglas de caché.');
    },

    waf: (s, ui) => {
      const f = ui.form;
      return `<h3>Security rules</h3><p class="cf-sub">Custom rules del WAF. Se evalúan de arriba hacia abajo.</p>` +
        (f ? forma('Create custom rule', campo('Rule name', inp('name', f.name)) + campo('Field', sel('f1', CAMPOS, f.f1)) + campo('Operator', sel('o1', OPS, f.o1)) + campo('Value', inp('v1', f.v1, 'AR, /admin…')) +
          campo('And… (opcional)', sel('f2', [['', '—']].concat(CAMPOS), f.f2)) + campo('Operator', sel('o2', OPS, f.o2)) + campo('Value', inp('v2', f.v2)) + campo('Then take action', sel('action', Object.entries(ACC), f.action))) : `<div class="cf-actions">${btn('addWaf', 'Create rule', 'blue')}</div>`) +
        tabla(['Name', 'Expression', 'Action', ''], s.waf.map((r, i) => [esc(r.name), `<code>${esc([expr(r.c1), expr(r.c2)].filter(Boolean).join(' and '))}</code>`, ACC[r.action], btn('del', 'Delete', 'link red', 'waf:' + i)]), 'No hay reglas personalizadas.');
    },

    rate: (s, ui) => {
      const f = ui.form;
      return `<h3>Rate limiting rules</h3><p class="cf-sub">Frena a quien hace demasiados pedidos seguidos.</p>` +
        (f ? forma('Create rate limiting rule', campo('Rule name', inp('name', f.name)) + campo('URI Path starts with', inp('path', f.path, '/login')) + campo('Requests', inp('limit', f.limit, '5')) + campo('Period', sel('period', ['10 seconds', '1 minute', '1 hour'], f.period))) : `<div class="cf-actions">${btn('addRate', 'Create rule', 'blue')}</div>`) +
        tabla(['Name', 'Path', 'Limit', ''], s.rate.map((r, i) => [esc(r.name), `<code>${esc(r.path)}</code>`, r.limit + ' / ' + r.period + ' → Block', btn('del', 'Delete', 'link red', 'rate:' + i)]), 'No hay reglas de límite.');
    },

    secset: (s) => '<h3>Security Settings</h3>' +
      row("I'm Under Attack Mode", 'Muestra un desafío a TODOS los visitantes. Es para emergencias.', sw('underAttack', s.underAttack, 'Under Attack Mode')) +
      row('Bot Fight Mode', 'Desafía a bots conocidos.', sw('botFight', s.botFight, 'Bot Fight Mode')),

    redirects: (s, ui) => {
      const f = ui.form;
      return `<h3>Redirect Rules</h3><p class="cf-sub">Redirigen en el borde, sin tocar tu servidor.</p>` +
        (f ? forma('Create redirect rule', campo('Rule name', inp('name', f.name)) + campo('Si la URL coincide (admite *)', inp('from', f.from, ZONA + '/viejo')) + campo('Redirigir a', inp('to', f.to, 'https://…')) + campo('Status code', sel('code', ['301', '302', '307', '308'], f.code))) : `<div class="cf-actions">${btn('addRedirect', 'Create rule', 'blue')}</div>`) +
        tabla(['Name', 'From', 'To', 'Code', ''], s.redirects.map((r, i) => [esc(r.name), `<code>${esc(r.from)}</code>`, `<code>${esc(r.to)}</code>`, r.code, btn('del', 'Delete', 'link red', 'redirects:' + i)]), 'No hay redirecciones.');
    },

    workers: (s, ui) => {
      const f = ui.form;
      if (ui.worker != null && s.workers[ui.worker]) {
        const w = s.workers[ui.worker];
        return `${btn('backWorkers', '← Workers & Pages', 'link')}<h3>${esc(w.name)}</h3><p class="cf-sub"><code>${esc(w.name)}.tuusuario.workers.dev</code> · ${w.deployed ? (w.code === w.live ? '<span class="cf-ok">Deployed</span>' : '<span class="cf-warn">Hay cambios sin desplegar</span>') : '<span class="cf-warn">Sin desplegar</span>'}</p>` +
          card('Edit code', 'worker.js', `<textarea data-w="code" rows="8" spellcheck="false" autocapitalize="off">${esc(w.code)}</textarea><div class="cf-actions">${btn('deploy', 'Deploy', 'blue')}</div>`) +
          card('Domains & Routes', w.route ? `Route: <code>${esc(w.route)}</code>` : 'Sin rutas en tu dominio.', f ? forma('Add route', campo('Route (admite *)', inp('route', f.route, ZONA + '/api/*'))) : `<div class="cf-actions left">${btn('addRoute', '+ Add route', 'ghost')}</div>`);
      }
      return `<h3>Workers & Pages</h3><p class="cf-sub">Build & deploy serverless functions, sites, and full-stack applications.</p>` +
        (f ? forma('Create application · Hello World Worker', campo('Worker name', inp('name', f.name, 'mi-worker'))) : `<div class="cf-actions">${btn('addWorker', 'Create application', 'blue')}</div>`) +
        tabla(['Name', 'Status', 'Route', ''], s.workers.map((w, i) => [`<b>${esc(w.name)}</b>`, w.deployed ? 'Deployed' : 'Draft', esc(w.route || '—'), btn('openWorker', 'Open', 'link', i)]), 'No projects found');
    },

    r2: (s, ui) => {
      const f = ui.form;
      if (ui.bucket != null && s.buckets[ui.bucket]) {
        const b = s.buckets[ui.bucket];
        return `${btn('backR2', '← R2 Object Storage', 'link')}<h3>${esc(b.name)}</h3>` +
          card('Objects', '', tabla(['Object'], b.objects.map((o) => [esc(o)]), 'This bucket is empty.') + (f && f.upload ? forma('Upload', campo('Nombre del archivo', inp('file', f.file, 'logo.png'))) : `<div class="cf-actions left">${btn('upload', 'Upload', 'blue')}</div>`)) +
          card('Settings · Custom Domains', b.domain ? `<code>${esc(b.domain)}</code> · <span class="cf-ok">Active</span> (acceso público por tu dominio)` : 'Sin dominio: el bucket es privado.', f && f.domain != null ? forma('Connect Domain', campo('Domain', inp('domain', f.domain, 'cdn.' + ZONA))) : b.domain ? '' : `<div class="cf-actions left">${btn('connect', '+ Add custom domain', 'ghost')}</div>`) +
          row('Public Development URL (r2.dev)', 'Abre el bucket a cualquiera con una URL de pruebas, con límite de velocidad. No es para producción.', sw('r2dev', b.dev, 'Public Development URL'));
      }
      return `<h3>R2 Object Storage</h3><p class="cf-sub">Storage for files and objects with zero egress charges.</p>` +
        (f ? forma('Create a bucket', campo('Bucket name', inp('name', f.name, 'minusculas-y-guiones'))) : `<div class="cf-actions">${btn('addBucket', '+ Create bucket', 'blue')}</div>`) +
        tabla(['Buckets', 'Objects', ''], s.buckets.map((b, i) => [`<b>${esc(b.name)}</b>`, b.objects.length, btn('openBucket', 'Open', 'link', i)]), 'No buckets yet.');
    },

    tunnels: (s, ui) => {
      const f = ui.form;
      return `<h3>Tunnels</h3><p class="cf-sub"><code>cloudflared</code> abre una conexión saliente desde tu máquina: no hace falta abrir puertos.</p>` +
        (f && f.tunnel ? forma('Create a tunnel', campo('Tunnel name', inp('name', f.name, 'casa'))) : f && f.host != null ? forma('Add public hostname', campo('Subdomain', inp('host', f.host, 'panel')) + campo('Service (URL local)', inp('service', f.service, 'http://localhost:8080'))) : `<div class="cf-actions">${btn('addTunnel', 'Create a tunnel', 'blue')}</div>`) +
        tabla(['Tunnel', 'Status', 'Public hostnames', ''], s.tunnels.map((t, i) => [`<b>${esc(t.name)}</b>`, '<span class="cf-ok">Healthy</span>', t.hosts.map((h) => `<code>${esc(completo(h.host))}</code> → <code>${esc(h.service)}</code>`).join('<br>') || '—', btn('addHost', '+ Hostname', 'link', i) + btn('del', 'Delete', 'link red', 'tunnels:' + i)]), 'No tunnels.');
    },

    access: (s, ui) => {
      const f = ui.form;
      return `<h3>Access · Applications</h3><p class="cf-sub">Pone un login por identidad delante de una aplicación.</p>` +
        (f ? forma('Add a self-hosted application', campo('Application name', inp('name', f.name)) + campo('Public hostname', inp('host', f.host, 'panel.' + ZONA)) + campo('Policy action', sel('action', [['allow', 'Allow'], ['block', 'Block']], f.action)) + campo('Include (selector)', sel('rule', [['domain', 'Emails ending in'], ['email', 'Emails'], ['everyone', 'Everyone']], f.rule)) + campo('Value', inp('value', f.value, '@' + ZONA))) : `<div class="cf-actions">${btn('addApp', 'Add an application', 'blue')}</div>`) +
        tabla(['Application', 'Hostname', 'Policy', ''], s.access.map((a, i) => [esc(a.name), `<code>${esc(completo(a.host))}</code>`, (a.action === 'allow' ? 'Allow' : 'Block') + ' · ' + { domain: 'Emails ending in ', email: 'Email ', everyone: 'Everyone' }[a.rule] + esc(a.rule === 'everyone' ? '' : a.value), btn('del', 'Delete', 'link red', 'access:' + i)]), 'No applications.');
    }
  };

  const NUEVO = {
    addDns: { type: 'A', name: '', content: '', proxy: true, prio: '10' },
    addCacheRule: { name: '', path: '', action: 'cache' },
    addWaf: { name: '', f1: 'country', o1: 'eq', v1: '', f2: '', o2: 'eq', v2: '', action: 'block' },
    addRate: { name: '', path: '', limit: '', period: '1 minute' },
    addRedirect: { name: '', from: '', to: '', code: '301' },
    addWorker: { name: '' }, addRoute: { route: '' }, addBucket: { name: '' }, upload: { upload: true, file: '' }, connect: { domain: '' },
    addTunnel: { tunnel: true, name: '' },
    addApp: { name: '', host: '', action: 'allow', rule: 'domain', value: '' },
    customPurge: { purge: true, url: '' }
  };

  /* guarda el formulario abierto. Devuelve un mensaje de error o '' */
  function guardar(S, ui, page) {
    const f = ui.form;
    const t = (k) => String(f[k] == null ? '' : f[k]).trim();
    if (page === 'dns') {
      if (!t('name') || !t('content')) return 'Completá Name y Content.';
      if (f.type === 'A' && !/^((25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(25[0-5]|2[0-4]\d|1?\d?\d)$/.test(t('content'))) return 'Un registro A necesita una dirección IPv4 válida.';
      if (f.type === 'AAAA' && !/^[0-9a-f]*:[0-9a-f:]+$/i.test(t('content'))) return 'Un registro AAAA necesita una dirección IPv6.';
      if (['CNAME', 'MX'].includes(f.type) && (/^[\d.]+$/.test(t('content')) || !t('content').includes('.'))) return 'Ese campo lleva un nombre de host, no una IP.';
      const nombre = completo(t('name'));
      const otros = S.dns.filter((r, i) => i !== f.id && completo(r.name) === nombre);
      const web = ['A', 'AAAA', 'CNAME'];
      if (web.includes(f.type) && otros.some((r) => web.includes(r.type) && (r.type === 'CNAME' || f.type === 'CNAME'))) return 'Un CNAME no puede convivir con otro registro A/AAAA/CNAME con el mismo nombre.';
      const nuevo = { type: f.type, name: nombre === ZONA ? '@' : nombre.slice(0, -ZONA.length - 1), content: t('content').toLowerCase().replace(/\.$/, ''), proxy: web.includes(f.type) && !!f.proxy };
      if (f.type === 'TXT') nuevo.content = t('content');
      if (f.type === 'MX') nuevo.prio = t('prio') || '10';
      if (f.id != null) S.dns[f.id] = nuevo;
      else S.dns.push(nuevo);
    } else if (page === 'caching') {
      if (!t('url')) return 'Escribí la URL a purgar.';
      S.purged.push(/^https?:\/\//.test(t('url')) ? t('url') : 'https://' + t('url'));
    } else if (page === 'cacherules') {
      if (!t('name') || !t('path').startsWith('/')) return 'Poné un nombre y una ruta que empiece con /.';
      S.cacheRules.push({ name: t('name'), path: t('path'), action: f.action });
    } else if (page === 'waf') {
      if (!t('name') || !t('v1')) return 'La regla necesita nombre y valor.';
      if (f.f2 && !t('v2')) return 'Falta el valor de la segunda condición.';
      S.waf.push({ name: t('name'), c1: { field: f.f1, op: f.o1, value: t('v1') }, c2: f.f2 ? { field: f.f2, op: f.o2, value: t('v2') } : null, action: f.action });
    } else if (page === 'rate') {
      if (!t('name') || !t('path').startsWith('/') || !(+t('limit') > 0)) return 'Completá nombre, ruta (con /) y un número de pedidos.';
      S.rate.push({ name: t('name'), path: t('path'), limit: +t('limit'), period: f.period });
    } else if (page === 'redirects') {
      if (!t('name') || !t('from') || !/^(https?:\/\/|\/)/.test(t('to'))) return 'Completá nombre, origen y un destino que empiece con https:// o /.';
      S.redirects.push({ name: t('name'), from: t('from'), to: t('to'), code: f.code });
    } else if (page === 'workers') {
      if (ui.worker != null) {
        if (!t('route').includes(ZONA)) return 'La ruta tiene que ser de tu dominio, por ejemplo ' + ZONA + '/api/*';
        S.workers[ui.worker].route = t('route').replace(/^https?:\/\//, '');
      } else {
        if (!/^[a-z0-9][a-z0-9-]*$/.test(t('name'))) return 'Solo minúsculas, números y guiones.';
        S.workers.push({ name: t('name'), code: PLANTILLA, live: '', deployed: false, route: '' });
        ui.worker = S.workers.length - 1;
      }
    } else if (page === 'r2') {
      const b = ui.bucket != null ? S.buckets[ui.bucket] : null;
      if (b && f.upload) {
        if (!t('file')) return 'Escribí el nombre del archivo.';
        b.objects.push(t('file'));
      } else if (b) {
        const d = completo(t('domain'));
        if (!d || !t('domain').toLowerCase().endsWith('.' + ZONA)) return 'Usá un subdominio de ' + ZONA + '.';
        b.domain = d;
        if (!S.dns.some((r) => completo(r.name) === d)) S.dns.push({ type: 'CNAME', name: d.slice(0, -ZONA.length - 1), content: 'public.r2.dev', proxy: true });
      } else {
        if (!/^[a-z0-9][a-z0-9-]{1,61}[a-z0-9]$/.test(t('name'))) return 'El nombre lleva de 3 a 63 caracteres: minúsculas, números y guiones.';
        S.buckets.push({ name: t('name'), objects: [], domain: '', dev: false });
        ui.bucket = S.buckets.length - 1;
      }
    } else if (page === 'tunnels') {
      if (f.tunnel) {
        if (!t('name')) return 'Ponele un nombre al túnel.';
        S.tunnels.push({ name: t('name'), hosts: [] });
      } else {
        if (!t('host') || !/^(https?|ssh|tcp):\/\//.test(t('service'))) return 'Completá el subdominio y un servicio como http://localhost:3000';
        const d = completo(t('host'));
        S.tunnels[f.ti].hosts.push({ host: d, service: t('service').toLowerCase() });
        if (!S.dns.some((r) => completo(r.name) === d)) S.dns.push({ type: 'CNAME', name: d.slice(0, -ZONA.length - 1), content: 'id-del-tunel.cfargotunnel.com', proxy: true });
      }
    } else if (page === 'access') {
      if (!t('name') || !t('host')) return 'Completá nombre y hostname.';
      if (f.rule !== 'everyone' && !t('value').includes('@')) return 'El valor tiene que ser un correo o un dominio de correo (@…).';
      S.access.push({ name: t('name'), host: completo(t('host')), action: f.action, rule: f.rule, value: t('value') });
    }
    return '';
  }

  /* ---------- ejercicio ---------- */
  UTN.renderers.cfsim = function (ex, el, ctx) {
    let S = SIM.estado(ex.start);
    let page = ex.page || 'overview';
    let ui = { form: null, worker: null, bucket: null };
    let locked = false;
    let vistos = new Set();
    const prueba = { url: ex.url || 'https://' + SIM.ZONA + '/', pais: 'AR', email: '', veces: 1, out: '' };
    const origen = () => {
      const o = S.origin;
      return `IP ${o.ip} · ${o.up ? 'encendido' : 'APAGADO'} · ${o.https ? 'HTTPS con certificado ' + (S.originCa ? 'Cloudflare Origin CA' : o.cert === 'valid' ? 'válido (CA pública)' : o.cert === 'self' ? 'autofirmado' : 'vencido') : 'solo HTTP'}${o.forcesHttps ? ' · redirige todo HTTP a HTTPS' : ''}`;
    };
    el.innerHTML = `<div class="cf-brief"><b>🎯 Objetivos</b><ol class="cf-goals">${ex.goals.map((g) => `<li>${g.t}</li>`).join('')}</ol><p class="note">🖥 Tu servidor (origen): <span class="cf-origin"></span></p></div>
      <div class="cf-win">
        <div class="cf-top"><span class="cf-logo">☁</span><b>Cloudflare</b><small>simulador · cuenta de práctica</small>${btn('reset', '↺ Reiniciar', 'ghost')}</div>
        <div class="cf-shell">
          <nav class="cf-side">${MENU.map(([g, items]) => `<small>${g}</small>${items.map(([id, t]) => `<button type="button" data-page="${id}">${t}</button>`).join('')}`).join('')}</nav>
          <div class="cf-pick"><select aria-label="Sección del panel">${MENU.map(([g, items]) => `<optgroup label="${g}">${opts(items)}</optgroup>`).join('')}</select></div>
          <div class="cf-main"></div>
        </div>
        <div class="cf-test"><b>🌐 Probar desde internet</b><div class="cf-fields">
          ${campo('URL', `<input type="text" data-p="url" value="${esc(prueba.url)}" spellcheck="false" autocapitalize="off">`)}
          ${campo('País del visitante', `<select data-p="pais">${opts([['AR', 'Argentina (AR)'], ['BR', 'Brasil (BR)'], ['US', 'EE.UU. (US)'], ['CN', 'China (CN)'], ['RU', 'Rusia (RU)']], 'AR')}</select>`)}
          ${campo('Pedidos seguidos', `<select data-p="veces">${opts([['1', '1'], ['20', '20'], ['500', '500']], '1')}</select>`)}
          ${campo('Logueado como (Access)', '<input type="text" data-p="email" placeholder="nadie" spellcheck="false" autocapitalize="off">')}
        </div><div class="cf-actions">${btn('probar', 'Enviar pedido', 'blue')}</div><pre class="cf-out" aria-live="polite" hidden></pre></div>
      </div><div class="cf-msg" aria-live="polite"></div>`;
    const main = el.querySelector('.cf-main'),
      win = el.querySelector('.cf-win'),
      msg = el.querySelector('.cf-msg'),
      pick = el.querySelector('.cf-pick select');
    const draw = () => {
      main.innerHTML = PAGES[page](S, ui);
      el.querySelectorAll('[data-page]').forEach((b) => b.classList.toggle('on', b.dataset.page === page));
      pick.value = page;
      el.querySelector('.cf-origin').textContent = origen();
      if (locked) main.querySelectorAll('input,select,textarea,button').forEach((x) => (x.disabled = true));
    };
    const irA = (p) => {
      page = p;
      ui = { form: null, worker: null, bucket: null };
      msg.textContent = '';
      draw();
    };
    const leer = () => {
      if (ui.form) main.querySelectorAll('[data-k]').forEach((x) => (ui.form[x.dataset.k] = x.value));
    };
    const SWITCH = ['underAttack', 'devMode', 'alwaysHttps', 'botFight'];
    const act = (a, arg) => {
      msg.textContent = '';
      if (a === 'reset') {
        S = SIM.estado(ex.start);
        vistos = new Set();
        locked = false;
        return irA(ex.page || 'overview');
      }
      if (a === 'probar') {
        el.querySelectorAll('[data-p]').forEach((x) => (prueba[x.dataset.p] = x.value));
        const r = SIM.probar(S, prueba.url, { pais: prueba.pais, email: prueba.email.trim(), veces: +prueba.veces }, vistos);
        const out = el.querySelector('.cf-out');
        out.hidden = false;
        out.textContent = r.lineas.join('\n');
        out.className = 'cf-out ' + (r.code === 200 ? 'ok' : 'bad');
        return;
      }
      if (locked) return;
      leer();
      if (SWITCH.includes(a)) S[a] = !S[a];
      else if (a === 'ssl') S.ssl = arg;
      else if (a === 'originCa') {
        S.originCa = true;
        S.origin.https = true;
      } else if (a === 'formProxy') ui.form.proxy = !ui.form.proxy;
      else if (a === 'cloud') S.dns[+arg].proxy = !S.dns[+arg].proxy;
      else if (a === 'editDns') ui.form = Object.assign({ prio: '10' }, S.dns[+arg], { id: +arg });
      else if (a === 'delDns') {
        S.dns.splice(+arg, 1);
        ui.form = null;
      } else if (a === 'del') {
        const [k, i] = arg.split(':');
        S[k].splice(+i, 1);
      } else if (a === 'purgeAll') {
        S.purgedAll = true;
        vistos.clear();
      } else if (a === 'openWorker') ui = { form: null, worker: +arg, bucket: null };
      else if (a === 'backWorkers' || a === 'backR2') ui = { form: null, worker: null, bucket: null };
      else if (a === 'openBucket') ui = { form: null, worker: null, bucket: +arg };
      else if (a === 'deploy') {
        const w = S.workers[ui.worker];
        if (!/export\s+default/.test(w.code) || !/fetch\s*\(/.test(w.code) || !/new Response\(/.test(w.code) || w.code.split('{').length !== w.code.split('}').length) {
          msg.textContent = 'Deploy falló: el Worker necesita export default, un handler fetch() que devuelva new Response(...) y las llaves balanceadas.';
          return draw();
        }
        w.live = w.code;
        w.deployed = true;
      } else if (a === 'r2dev') S.buckets[ui.bucket].dev = !S.buckets[ui.bucket].dev;
      else if (a === 'addHost') ui.form = { host: '', service: '', ti: +arg };
      else if (NUEVO[a]) ui.form = Object.assign({}, NUEVO[a]);
      else if (a === 'cancel') ui.form = null;
      else if (a === 'save') {
        const err = guardar(S, ui, page);
        if (err) {
          msg.textContent = '⚠ ' + err;
          return;
        }
        if (page === 'caching') vistos.delete(String(ui.form.url).replace(/^https?:\/\//, ''));
        ui.form = null;
      }
      draw();
    };
    win.addEventListener('click', (e) => {
      const nav = e.target.closest('[data-page]');
      if (nav) return irA(nav.dataset.page);
      const b = e.target.closest('[data-act]');
      if (b && !b.disabled) act(b.dataset.act, b.dataset.arg);
    });
    win.addEventListener('input', (e) => {
      const x = e.target;
      if (x.dataset.k && ui.form) ui.form[x.dataset.k] = x.value;
      if (x.dataset.w && !locked) S.workers[ui.worker].code = x.value;
    });
    win.addEventListener('change', (e) => {
      const x = e.target;
      if (x === pick) return irA(x.value);
      if (x.dataset.re !== undefined) {
        leer();
        draw();
      } else if (!locked && x.closest('.cf-row') && ['minTls', 'cacheLevel', 'browserTtl'].includes(x.dataset.k)) S[x.dataset.k] = x.value;
    });
    win.addEventListener('keydown', (e) => {
      e.stopPropagation(); // que los atajos de la app no se disparen mientras se escribe
      if (e.key === 'Enter' && e.target.dataset.k) act('save');
      if (e.key === 'Enter' && e.target.dataset.p) act('probar');
    });
    draw();

    const evaluar = () =>
      ex.goals.map((g) => {
        try {
          return !!g.ok(S, (url, o) => SIM.probar(S, url, o));
        } catch (e) {
          return false;
        }
      });
    const marcar = (conWhy) => {
      const r = evaluar();
      el.querySelectorAll('.cf-goals li').forEach((li, i) => {
        li.className = r[i] ? 'ok' : 'bad';
        const w = li.querySelector('.why');
        if (w) w.remove();
        if (conWhy && ex.goals[i].why) li.insertAdjacentHTML('beforeend', `<span class="why">${ex.goals[i].why}</span>`);
      });
      return r;
    };
    return {
      peek() {
        marcar(false);
      },
      grade() {
        const r = evaluar();
        const mal = ex.goals.filter((g, i) => !r[i]).map((g) => g.t.replace(/<[^>]+>/g, ''));
        return { score: (ex.goals.length - mal.length) / ex.goals.length, detail: mal.length ? 'Falta: ' + mal.join(' | ') : '' };
      },
      reveal() {
        locked = true;
        marcar(true);
        draw();
      }
    };
  };

  /* ---------- pantallas para el ejercicio 'ui' (clic en el lugar correcto) ---------- */
  const P = (id, name, html, cls) => `<span class="ui-s ${cls || ''}" data-spot="${id}" data-name="${esc(name)}" tabindex="0" role="button">${html}</span>`;
  const lista = (items) => items.map(([id, t, n]) => P(id, n || t, t)).join('');
  UTN.uiScreens.cfhome = () => `<div class="ui-win cfui">
    <div class="cfui-top"><span class="cf-logo">☁</span>${P('h-account', 'Selector de cuenta', 'Default account ⇅')}<i></i>${P('h-ai', 'Ask AI', '✦ Ask AI')}${P('h-support', 'Support (ayuda y tickets)', '? Support')}${P('h-notif', 'Notificaciones', '🔔')}${P('h-profile', 'Mi perfil (2FA, API Tokens)', '👤')}</div>
    <div class="cfui-body"><div class="cfui-side">
      ${lista([['s-search', '🔍 Quick search… <kbd>Ctrl K</kbd>', 'Quick search (Ctrl+K)'], ['s-home', 'Account home'], ['s-domains', 'Domains'], ['s-observ', 'Observability']])}
      <small>Build</small>${lista([['s-compute', 'Compute', 'Compute (Workers & Pages, Containers, Queues…)'], ['s-ai', 'AI'], ['s-storage', 'Storage & databases', 'Storage & databases (R2, KV, D1…)'], ['s-images', 'Images & Stream'], ['s-realtime', 'Realtime']])}
      <small>Protect & connect</small>${lista([['s-appsec', 'Application security'], ['s-zerotrust', 'Zero Trust'], ['s-networking', 'Networking'], ['s-delivery', 'Delivery & performance']])}
      <small>Manage account</small>${lista([['s-abuse', 'Abuse & enforcement'], ['s-settings', 'Settings']])}
    </div><div class="cfui-main"><h4>Ready when you are.</h4><div class="cfui-cards">
      ${P('c-ship', 'Ship something new (desplegar un sitio o app)', '<b>Ship something new</b><small>Deploy simple sites or full-stack apps</small>', 'cfui-card')}
      ${P('c-domain', 'Add a domain', '<b>Add a domain</b><small>Register a new domain or bring your own</small>', 'cfui-card')}
      ${P('c-protect', 'Protect apps and users', '<b>Protect apps and users</b><small>Access control and private networking</small>', 'cfui-card')}
    </div></div></div></div>`;
  UTN.uiScreens.cfzone = () => `<div class="ui-win cfui">
    <div class="cfui-top"><span class="cf-logo">☁</span><b>${ZONA}</b><span class="cf-ok">Active</span><i></i></div>
    <div class="cfui-body"><div class="cfui-side">
      ${lista([['z-overview', 'Overview', 'Overview del dominio'], ['z-analytics', 'Analytics & logs'], ['z-dns', 'DNS'], ['z-email', 'Email', 'Email (Email Routing)'], ['z-ssl', 'SSL/TLS'], ['z-security', 'Security'], ['z-speed', 'Speed'], ['z-caching', 'Caching'], ['z-routes', 'Workers Routes'], ['z-rules', 'Rules'], ['z-network', 'Network'], ['z-custom', 'Custom Pages', 'Custom Pages (páginas de error propias)']])}
    </div><div class="cfui-main"><h4>DNS Records</h4>
      <div class="cfui-bar">${P('d-search', 'Search DNS Records', '🔍 Search DNS Records')}${P('d-import', 'Import and Export (archivo de zona)', 'Import and Export')}${P('d-add', 'Add record', '+ Add record', 'cfui-blue')}</div>
      <table class="cf-t"><tr><th>Type</th><th>Name</th><th>Content</th><th>Proxy status</th><th>TTL</th><th>Actions</th></tr>
      <tr><td>${P('d-type', 'Columna Type (tipo de registro)', 'A')}</td><td>${P('d-name', 'Nombre del registro raíz', ZONA)}</td><td>${P('d-content', 'Content: la IP del origen', '203.0.113.10')}</td><td>${P('d-proxy', 'Proxy status del registro raíz (nube naranja: Proxied)', '☁ Proxied', 'cfui-orange')}</td><td>${P('d-ttl', 'TTL', 'Auto')}</td><td>${P('d-edit', 'Edit del registro raíz', 'Edit ▸')}</td></tr>
      <tr><td>MX</td><td>${ZONA}</td><td>${P('d-mx', 'Registro MX (correo entrante)', 'mail.' + ZONA)}</td><td>${P('d-gray', 'DNS only (nube gris)', '☁ DNS only')}</td><td>Auto</td><td>Edit ▸</td></tr></table>
      <div class="cfui-bar">${P('d-ns', 'Cloudflare Nameservers (los que van en el registrador)', 'Cloudflare Nameservers: ada.ns… · bob.ns…')}${P('d-dnssec', 'DNSSEC (en DNS · Settings)', 'DNSSEC')}</div>
    </div></div></div>`;
})();
