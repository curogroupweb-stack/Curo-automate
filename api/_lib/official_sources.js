// Fuentes oficiales y de calidad para noticias de IA.
// nivel 1 = universidades, centros de investigación, revistas científicas y organismos oficiales.
// nivel 2 = webs oficiales de laboratorios y empresas de IA (anuncian en su propia web).
// Un resultado solo cuenta como "oficial" si su dominio (o un subdominio) está en esta lista.
const TIER1 = [
  // Universidades y centros de investigación (internacional)
  'mit.edu', 'stanford.edu', 'berkeley.edu', 'cmu.edu', 'harvard.edu', 'princeton.edu', 'caltech.edu', 'cornell.edu', 'columbia.edu',
  'ox.ac.uk', 'cam.ac.uk', 'ucl.ac.uk', 'imperial.ac.uk', 'turing.ac.uk', 'ethz.ch', 'epfl.ch', 'tum.de', 'mpg.de', 'fraunhofer.de',
  'inria.fr', 'cnrs.fr', 'utoronto.ca', 'mila.quebec', 'vectorinstitute.ai', 'allenai.org', 'tsinghua.edu.cn', 'pku.edu.cn',
  'nus.edu.sg', 'ntu.edu.sg', 'kaist.ac.kr', 'u-tokyo.ac.jp', 'riken.jp', 'unimelb.edu.au', 'csiro.au',
  // España y Latinoamérica
  'csic.es', 'bsc.es', 'upm.es', 'uc3m.es', 'ucm.es', 'uam.es', 'ub.edu', 'upc.edu', 'uv.es', 'ugr.es', 'us.es', 'uab.cat', 'upf.edu',
  'unam.mx', 'tec.mx', 'uchile.cl', 'uc.cl', 'uba.ar', 'usp.br', 'unicamp.br', 'uniandes.edu.co', 'unal.edu.co', 'pucp.edu.pe',
  // Revistas y repositorios científicos
  'nature.com', 'science.org', 'arxiv.org', 'acm.org', 'ieee.org',
  // Organismos oficiales e internacionales
  'oecd.org', 'oecd.ai', 'unesco.org', 'un.org', 'who.int', 'itu.int', 'worldbank.org', 'imf.org', 'iadb.org', 'cepal.org',
  'europa.eu', 'nist.gov', 'nsf.gov', 'whitehouse.gov', 'gov.uk', 'boe.es', 'educacionyfp.gob.es', 'red.es', 'lamoncloa.gob.es'
];
const TIER2 = [
  'openai.com', 'anthropic.com', 'deepmind.google', 'blog.google', 'research.google', 'ai.google', 'ai.meta.com', 'about.fb.com',
  'microsoft.com', 'aws.amazon.com', 'aboutamazon.com', 'amazon.science', 'nvidia.com', 'apple.com', 'ibm.com', 'mistral.ai',
  'huggingface.co', 'cohere.com', 'stability.ai', 'x.ai', 'perplexity.ai', 'runwayml.com', 'elevenlabs.io', 'adobe.com',
  'deepseek.com', 'alibabacloud.com', 'baidu.com', 'tencent.com', 'github.blog',
  'claude.com', 'ai.google.dev', 'midjourney.com', 'canva.com', 'notion.com', 'figma.com'
];

// Canales RSS oficiales (comprobados el 7 dic 2026 desde los servidores de Vercel).
// general: true = el canal publica de todo; solo se usan sus noticias que hablan de IA.
// Dan enlace DIRECTO a la noticia, fecha y resumen, sin depender de buscadores.
const FEEDS = [
  { name: 'MIT News (IA)', url: 'https://news.mit.edu/rss/topic/artificial-intelligence2' },
  { name: 'Harvard Gazette', general: true, url: 'https://news.harvard.edu/gazette/feed/' },
  { name: 'UC Berkeley News', general: true, url: 'https://news.berkeley.edu/feed/' },
  { name: 'Berkeley AI Research', url: 'https://bair.berkeley.edu/blog/feed.xml' },
  { name: 'Universidad de Cambridge', general: true, url: 'https://www.cam.ac.uk/news/feed' },
  { name: 'CSIC', general: true, url: 'https://www.csic.es/es/rss.xml' },
  { name: 'Nature (aprendizaje automático)', general: true, url: 'https://www.nature.com/subjects/machine-learning.rss' },
  { name: 'NIST', general: true, url: 'https://www.nist.gov/news-events/news/rss.xml' },
  { name: 'Comisión Europea (estrategia digital)', general: true, url: 'https://digital-strategy.ec.europa.eu/en/rss.xml' },
  { name: 'OpenAI', url: 'https://openai.com/news/rss.xml' },
  { name: 'Google (IA)', url: 'https://blog.google/technology/ai/rss/' },
  { name: 'Google DeepMind', url: 'https://deepmind.google/blog/rss.xml' },
  { name: 'Google Research', url: 'https://research.google/blog/rss/' },
  { name: 'NVIDIA', url: 'https://blogs.nvidia.com/feed/' },
  { name: 'AWS Machine Learning', url: 'https://aws.amazon.com/blogs/machine-learning/feed/' },
  { name: 'Apple Machine Learning', url: 'https://machinelearning.apple.com/rss.xml' },
  { name: 'Hugging Face', url: 'https://huggingface.co/blog/feed.xml' }
];
// Dominios de España y Latinoamérica: se buscan también en la edición en español de Google Noticias.
const HISPANIC = TIER1.filter(d => /\.(es|cat|mx|cl|ar|br|co|pe)$/.test(d) || ['cepal.org', 'iadb.org', 'unesco.org', 'oecd.org'].includes(d));

function host(url) {
  try { return new URL(url).hostname.toLowerCase().replace(/^www\./, ''); } catch { return ''; }
}
function matches(h, domain) { return h === domain || h.endsWith('.' + domain); }

// Devuelve 1, 2 o 0 (no oficial).
function tierOf(url) {
  const h = host(url);
  if (!h) return 0;
  if (TIER1.some(d => matches(h, d))) return 1;
  if (TIER2.some(d => matches(h, d))) return 2;
  return 0;
}

// Grupos de dominios para consultas "site:a OR site:b ..." (los buscadores limitan la longitud).
function siteGroups(size = 8) {
  const all = [...TIER1, ...TIER2];
  const groups = [];
  for (let i = 0; i < all.length; i += size) groups.push(all.slice(i, i + size));
  return groups;
}
function siteQuery(query, domains) {
  return `${query} (${domains.map(d => 'site:' + d).join(' OR ')})`;
}

module.exports = { TIER1, TIER2, FEEDS, HISPANIC, tierOf, siteGroups, siteQuery, host };
