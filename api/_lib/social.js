// Botones "Publicar en ..." para las propuestas de redes que la IA escribe en un correo para el propio usuario.
// Gratis: no usa las API de pago de las redes. Cada botón abre la red con la publicación preparada
// y el usuario la aprueba tocando "Publicar".
//
// La IA escribe, al final del correo, una sección así:
//   PUBLICACIONES PARA REDES
//   Facebook (noticia 2):
//   texto…
//   https://enlace-de-la-noticia
//   (línea en blanco)
//   LinkedIn (noticia 4): …   X (noticia 1): …
const URL_RE = /https?:\/\/[^\s<)]+[^\s<).,;:!?]/;
// encodeURIComponent deja sin codificar ( ) ! ' * y eso cortaría el enlace dentro del correo.
const enc = s => encodeURIComponent(s).replace(/[()!'*]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase());

function networkOf(line) {
  const l = line.trim().toLowerCase();
  if (/^facebook\b/.test(l)) return 'facebook';
  if (/^linkedin\b/.test(l)) return 'linkedin';
  if (/^(x|twitter)\b/.test(l)) return 'x';
  return null;
}

function shareLink(net, text, url) {
  if (net === 'x') {
    // X cuenta cualquier enlace como 23 caracteres: el texto se recorta para no pasar de 280.
    const max = 280 - 24;
    const t = text.length > max ? text.slice(0, max - 1).replace(/\s+\S*$/, '') + '…' : text;
    return `https://x.com/intent/post?text=${enc(t)}&url=${enc(url)}`;
  }
  if (net === 'linkedin') return `https://www.linkedin.com/feed/?shareActive=true&text=${enc(`${text}\n\n${url}`)}`;
  return `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`;
}

function addSocialButtons(body) {
  const src = String(body || '');
  const start = src.search(/^\s*publicaciones para redes/im);
  if (start < 0 || /x\.com\/intent\/post|shareActive=true|sharer\.php/.test(src)) return src;
  const head = src.slice(0, start);
  const blocks = src.slice(start).replace(/\r/g, '').split(/\n\s*\n/);
  const out = blocks.map(block => {
    const lines = block.split('\n');
    const i = lines.findIndex(networkOf);
    if (i < 0) return block;
    const net = networkOf(lines[i]);
    const url = (block.match(URL_RE) || [])[0];
    if (!url) return block;
    const text = lines.slice(i + 1).filter(l => !URL_RE.test(l)).join('\n').trim();
    if (!text) return block;
    const extra = net === 'facebook' ? '\n(Copiá el texto de arriba y pegalo al compartir; elegí publicar en la página de CURO Group.)' : '';
    return `${block}\n${shareLink(net, text, url)}${extra}`;
  });
  return head + out.join('\n\n');
}

module.exports = { addSocialButtons, shareLink };
