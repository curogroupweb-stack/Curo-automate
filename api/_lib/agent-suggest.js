// Sugerencia de automatización que el agente deja en la conversación.
// El agente NO crea automatizaciones: solo propone una y la persona la arma y la aprueba en CURO Automate.
// La sugerencia viaja guardada al final del mensaje del agente, después de una marca, así no hace falta
// cambiar la base de datos. La pantalla la separa y la muestra como tarjeta con el botón «Armar automatización».
const MARK = '[[CURO_AUTOMATIZAR]]';

function clean(s, max) {
  return String(s || '').replace(/\[\[|\]\]/g, '').replace(/\s+/g, ' ').trim().slice(0, max);
}

// Devuelve { titulo, instruccion } o null si no hay una propuesta usable.
function cleanSuggestion(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const instruccion = clean(raw.instruccion || raw.instruction, 600);
  if (instruccion.length < 20) return null;
  const titulo = clean(raw.titulo || raw.title, 80) || instruccion.slice(0, 60);
  return { titulo, instruccion };
}

// Texto que se guarda: la respuesta y, si hay, la sugerencia después de la marca.
function attachSuggestion(reply, sug) {
  const text = String(reply || '');
  return sug ? `${text}\n${MARK}${JSON.stringify(sug)}` : text;
}

// Separa un mensaje guardado en { text, suggestion }.
function splitSuggestion(content) {
  const s = String(content || '');
  const i = s.indexOf(MARK);
  if (i < 0) return { text: s, suggestion: null };
  let suggestion = null;
  try { suggestion = cleanSuggestion(JSON.parse(s.slice(i + MARK.length))); } catch { suggestion = null; }
  return { text: s.slice(0, i).replace(/\s+$/, ''), suggestion };
}

// Lo que ve el modelo en el historial: una nota corta, para que no repita la misma propuesta.
function forModel(content) {
  const { text, suggestion } = splitSuggestion(content);
  return suggestion ? `${text}\n(Ya le propusiste esta automatización: ${suggestion.titulo})` : text;
}

module.exports = { MARK, cleanSuggestion, attachSuggestion, splitSuggestion, forModel };
