// Resumen de la mañana: lo que hicieron las automatizaciones de la persona en las últimas 24 horas.
// Solo lee resultados: no ejecuta, no envía ni activa nada.
const HOURS = 24;

function shortError(e) {
  return String(e || '').replace(/\s+/g, ' ').trim().slice(0, 140);
}

// runs: [{ automation_id, status, error }], automations: [{ id, name }], pending: número de aprobaciones pendientes.
// Devuelve el bloque de texto para el resumen, o '' si no hay nada que contar.
function automationFacts(runs, automations, pending) {
  const names = new Map((automations || []).map(a => [a.id, String(a.name || 'Automatización sin nombre').trim()]));
  const by = new Map();
  for (const r of runs || []) {
    if (!r || !names.has(r.automation_id)) continue; // solo las suyas y que todavía existen
    const k = r.automation_id;
    const s = by.get(k) || { name: names.get(k), ok: 0, failed: 0, waiting: 0, running: 0, lastError: '' };
    if (r.status === 'completed') s.ok++;
    else if (r.status === 'failed') { s.failed++; if (!s.lastError) s.lastError = shortError(r.error); }
    else if (r.status === 'awaiting_approval') s.waiting++;
    else s.running++;
    by.set(k, s);
  }
  const lines = [];
  const list = [...by.values()].sort((a, b) => b.failed - a.failed || a.name.localeCompare(b.name, 'es'));
  for (const s of list) {
    const parts = [];
    if (s.ok) parts.push(`${s.ok} ${s.ok === 1 ? 'vez bien' : 'veces bien'}`);
    if (s.waiting) parts.push(`${s.waiting} esperando tu aprobación`);
    if (s.failed) parts.push(`${s.failed} con error${s.lastError ? ` («${s.lastError}»)` : ''}`);
    if (s.running) parts.push(`${s.running} sin terminar`);
    lines.push(`• ${s.name}: ${parts.join(', ')}`);
  }
  const n = Math.max(0, Number(pending) || 0);
  if (n) lines.push(`• Tareas que esperan tu aprobación en Aprobaciones: ${n}`);
  return lines.length ? `TUS AUTOMATIZACIONES (últimas ${HOURS} horas):\n${lines.join('\n')}` : '';
}

// Lee los datos de la base y arma el bloque. Si algo falla, el resumen sigue sin esta parte.
async function automationsForBrief(db, enc, userId, now = Date.now()) {
  try {
    const since = new Date(now - HOURS * 3600e3).toISOString();
    const [runs, automations, pending] = await Promise.all([
      db.select('automate_runs', `user_id=eq.${enc(userId)}&started_at=gte.${enc(since)}&select=automation_id,status,error&order=started_at.desc&limit=200`),
      db.select('automate_automations', `user_id=eq.${enc(userId)}&select=id,name`),
      db.select('automate_approvals', `user_id=eq.${enc(userId)}&status=eq.pending&select=id&limit=100`)
    ]);
    return automationFacts(runs, automations, (pending || []).length);
  } catch {
    return '';
  }
}

module.exports = { automationFacts, automationsForBrief, HOURS };
