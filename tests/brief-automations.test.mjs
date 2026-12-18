import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { automationFacts, automationsForBrief } = require('../api/_lib/brief-automations.js');

const autos = [{ id: 'a1', name: 'Resumen semanal' }, { id: 'a2', name: 'Respuestas a clientes' }];

test('sin automatizaciones ni aprobaciones no agrega nada', () => {
  assert.equal(automationFacts([], autos, 0), '');
  assert.equal(automationFacts(null, null, null), '');
});

test('cuenta lo que salió bien, lo que espera y lo que falló, con los errores primero', () => {
  const runs = [
    { automation_id: 'a1', status: 'completed' }, { automation_id: 'a1', status: 'completed' },
    { automation_id: 'a2', status: 'failed', error: 'Gmail no está conectado. Conéctalo en Conexiones.' },
    { automation_id: 'a2', status: 'awaiting_approval' }
  ];
  const t = automationFacts(runs, autos, 1);
  assert.match(t, /^TUS AUTOMATIZACIONES \(últimas 24 horas\):/);
  const lines = t.split('\n');
  assert.match(lines[1], /^• Respuestas a clientes: 1 esperando tu aprobación, 1 con error \(«Gmail no está conectado/);
  assert.equal(lines[2], '• Resumen semanal: 2 veces bien');
  assert.equal(lines[3], '• Tareas que esperan tu aprobación en Aprobaciones: 1');
});

test('ignora ejecuciones de automatizaciones que no son suyas o ya no existen', () => {
  assert.equal(automationFacts([{ automation_id: 'otra', status: 'completed' }], autos, 0), '');
});

test('acorta errores largos', () => {
  const t = automationFacts([{ automation_id: 'a1', status: 'failed', error: 'x'.repeat(500) }], autos, 0);
  assert.ok(t.length < 260);
});

test('si la base de datos falla, el resumen sigue sin esta parte', async () => {
  const db = { select: async () => { throw new Error('sin conexión'); } };
  assert.equal(await automationsForBrief(db, encodeURIComponent, 'u1'), '');
});

test('consulta solo las últimas 24 horas y solo de esa persona', async () => {
  const seen = [];
  const db = { select: async (table, q) => { seen.push([table, q]); return table === 'automate_automations' ? autos : table === 'automate_runs' ? [{ automation_id: 'a1', status: 'completed' }] : [{ id: 'p' }]; } };
  const now = Date.parse('2026-12-18T08:00:00Z');
  const t = await automationsForBrief(db, encodeURIComponent, 'u1', now);
  assert.match(t, /Resumen semanal: 1 vez bien/);
  assert.ok(seen.every(([, q]) => q.startsWith('user_id=eq.u1')));
  assert.ok(seen.find(([tb]) => tb === 'automate_runs')[1].includes(encodeURIComponent('2026-12-17T08:00:00.000Z')));
});
