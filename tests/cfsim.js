/* Revisa las misiones del simulador de Cloudflare: cada una empieza sin resolver y tiene solución.
   Uso: node tests/cfsim.js */
const { UTN, errores } = require('./cargar.js');
const SIM = UTN.cfsim;
const Z = 'mitienda.com.ar',
  IP = '203.0.113.10';
const A = (name, content, proxy) => ({ type: 'A', name, content, proxy });
const www = { type: 'CNAME', name: 'www', content: Z, proxy: true };
const waf = (name, c1, c2, action) => ({ name, c1, c2, action });
const SOL = {
  'cf-11-01': (s) => s.dns.push(A('@', IP, true), www),
  'cf-11-02': (s) => s.dns.push(A('mail', '198.51.100.25', false), { type: 'MX', name: '@', content: 'mail.' + Z, prio: '10' }, { type: 'TXT', name: '@', content: 'v=spf1 mx -all' }),
  'cf-11-03': (s) => Object.assign(s, { ssl: 'strict', alwaysHttps: true, minTls: '1.2' }),
  'cf-11-04': (s) => {
    s.dns = [A('@', IP, true), www, A('ssh', IP, false)];
  },
  'cf-11-05': (s) => (s.originCa = true),
  'cf-12-01': (s) => s.purged.push('https://' + Z + '/css/estilos.css'),
  'cf-12-02': (s) => s.cacheRules.push({ name: 'blog', path: '/blog/', action: 'cache' }),
  'cf-12-03': (s) => {
    s.waf.push(waf('admin', { field: 'country', op: 'ne', value: 'AR' }, { field: 'path', op: 'starts', value: '/admin' }, 'block'));
    s.rate.push({ name: 'login', path: '/login', limit: 5, period: '1 minute' });
  },
  'cf-12-04': (s) => s.redirects.push({ name: 'promo', from: Z + '/promo', to: 'https://' + Z + '/ofertas', code: '302' }),
  'cf-12-05': (s) => {
    s.underAttack = false;
    s.waf.push(waf('bot', { field: 'ua', op: 'contains', value: 'MaloBot' }, null, 'block'));
  },
  'cf-13-01': (s) => {
    const code = "export default { async fetch() { return new Response('Hola desde el borde'); } };";
    s.workers.push({ name: 'saludo', code, live: code, deployed: true, route: Z + '/api/*' });
  },
  'cf-13-02': (s) => {
    s.buckets.push({ name: 'fotos-tienda', objects: ['logo.png'], domain: 'cdn.' + Z, dev: false });
    s.dns.push({ type: 'CNAME', name: 'cdn', content: 'public.r2.dev', proxy: true });
  },
  'cf-13-03': (s) => {
    s.tunnels.push({ name: 'casa', hosts: [{ host: 'panel.' + Z, service: 'http://localhost:3000' }] });
    s.dns.push({ type: 'CNAME', name: 'panel', content: 'x.cfargotunnel.com', proxy: true });
    s.access.push({ name: 'panel', host: 'panel.' + Z, action: 'allow', rule: 'domain', value: '@' + Z });
  }
};

let mal = errores.length;
const falla = (m) => {
  mal++;
  console.log('✗ ' + m);
};
const vistos = new Set();
UTN.subjects.find((x) => x.id === 'cf').stages.forEach((st) =>
  st.exercises
    .filter((e) => e.type === 'cfsim')
    .forEach((ex) => {
      vistos.add(ex.id);
      const evaluar = (s) => ex.goals.map((g) => !!g.ok(s, (url, o) => SIM.probar(s, url, o)));
      if (evaluar(SIM.estado(ex.start)).every(Boolean)) falla(ex.id + ' ya viene resuelta');
      if (!SOL[ex.id]) return falla(ex.id + ' no tiene solución en el test');
      const s = SIM.estado(ex.start);
      SOL[ex.id](s);
      evaluar(s).forEach((ok, i) => ok || falla(ex.id + ' objetivo ' + (i + 1) + ' no se cumple con la solución'));
    })
);

/* reglas del simulador */
const web = { dns: [A('@', IP, true)] };
const p = (st, url, o, v) => SIM.probar(SIM.estado(Object.assign({}, web, st)), url || 'https://' + Z + '/', o, v);
const esperar = (cond, m) => cond || falla(m);
esperar(p({ ssl: 'flexible', origin: { forcesHttps: true } }).tags.includes('bucle'), 'flexible + origen que fuerza https = bucle');
esperar(p({ ssl: 'strict', origin: { cert: 'self' } }).code === 526, '526');
esperar(p({ ssl: 'full', origin: { https: false } }).code === 525, '525');
esperar(p({ origin: { up: false } }).code === 521, '521');
esperar(p({ dns: [] }).tags.includes('nxdomain'), 'NXDOMAIN');
const v = new Set();
const est = SIM.estado(web);
esperar(SIM.probar(est, 'https://' + Z + '/a.css', {}, v).tags.includes('MISS'), 'primer pedido MISS');
esperar(SIM.probar(est, 'https://' + Z + '/a.css', {}, v).tags.includes('HIT'), 'segundo pedido HIT');

console.log(mal ? mal + ' problema(s)' : 'Simulador OK: ' + vistos.size + ' misiones empiezan sin resolver y tienen solución.');
process.exitCode = mal ? 1 : 0;
