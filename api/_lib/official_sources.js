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
  'deepseek.com', 'alibabacloud.com', 'baidu.com', 'tencent.com', 'github.blog'
];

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

module.exports = { TIER1, TIER2, tierOf, siteGroups, siteQuery, host };
