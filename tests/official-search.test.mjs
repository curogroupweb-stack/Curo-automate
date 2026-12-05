import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { tierOf, siteGroups, siteQuery } = require('../api/_lib/official_sources.js');

test('clasifica dominios oficiales y descarta el resto', () => {
  assert.equal(tierOf('https://news.mit.edu/2026/algo'), 1);
  assert.equal(tierOf('https://www.oecd.org/es/publications/x.html'), 1);
  assert.equal(tierOf('https://openai.com/index/x'), 2);
  assert.equal(tierOf('https://www.coingabbar.com/ozak'), 0);
  assert.equal(tierOf('https://www.kucoin.com/news/flash/x'), 0);
  assert.equal(tierOf('https://www.24-7pressrelease.com/x'), 0);
  assert.equal(tierOf('https://evilmit.edu.example.com/x'), 0, 'un dominio parecido no cuenta');
  assert.equal(tierOf('https://mit.edu.phishing.com/x'), 0);
  assert.equal(tierOf('no es url'), 0);
});

test('las consultas site: cubren todos los dominios y no son demasiado largas', () => {
  const groups = siteGroups();
  const q = siteQuery('inteligencia artificial', groups[0]);
  assert.match(q, /site:/);
  assert.ok(groups.every(g => siteQuery('inteligencia artificial', g).length < 400));
});

test('officialSearch filtra, ordena por nivel y elimina duplicados', async () => {
  const rss = items => `<rss><channel>${items.map(([t, u, d]) => `<item><title>${t}</title><link>${u}</link><pubDate>${d}</pubDate></item>`).join('')}</channel></rss>`;
  const feed = rss([
    ['Cripto IA', 'https://www.coingabbar.com/ozak', 'Mon, 30 Nov 2026 08:00:00 GMT'],
    ['Anuncio de empresa', 'https://openai.com/index/x', 'Tue, 01 Dec 2026 08:00:00 GMT'],
    ['Estudio MIT', 'https://news.mit.edu/2026/estudio', 'Mon, 30 Nov 2026 08:00:00 GMT'],
    ['Informe OCDE', 'https://www.oecd.org/informe', 'Tue, 01 Dec 2026 08:00:00 GMT'],
    ['Estudio MIT repetido', 'https://news.mit.edu/2026/estudio', 'Mon, 30 Nov 2026 08:00:00 GMT']
  ]);
  const original = globalThis.fetch;
  globalThis.fetch = async () => ({ ok: true, text: async () => feed });
  try {
    const { execute } = require('../api/_lib/tools.js');
    const res = await execute('web_search', { query: 'ia', official: true }, {});
    assert.ok(Array.isArray(res));
    assert.deepEqual(res.map(r => r.url), ['https://www.oecd.org/informe', 'https://news.mit.edu/2026/estudio', 'https://openai.com/index/x']);
    assert.deepEqual(res.map(r => r.tier), [1, 1, 2]);
    assert.ok(!res.some(r => /coingabbar/.test(r.url)));
  } finally { globalThis.fetch = original; }
});

test('sin resultados oficiales devuelve un aviso y no inventa enlaces', async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async () => ({ ok: true, text: async () => '<rss><channel></channel></rss>' });
  try {
    const { execute } = require('../api/_lib/tools.js');
    const res = await execute('web_search', { query: 'ia', official: true }, {});
    assert.ok(res.error && /No hay resultados/.test(res.error));
  } finally { globalThis.fetch = original; }
});
