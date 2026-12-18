import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const require = createRequire(import.meta.url);
const s = require('../api/_lib/agent-suggest.js');

// La función de la pantalla, tomada tal cual de app.js, para comprobar que lee lo mismo que guarda el servidor.
const src = readFileSync(new URL('../app.js', import.meta.url), 'utf8');
const fnSrc = src.slice(src.indexOf('function agentSplitSuggestion'), src.indexOf('// «Armar automatización»'));
const pantalla = new Function(fnSrc + '; return agentSplitSuggestion;')();

test('sin propuesta, el mensaje queda igual', () => {
  assert.equal(s.cleanSuggestion(null), null);
  assert.equal(s.cleanSuggestion({ instruccion: 'corto' }), null);
  assert.equal(s.attachSuggestion('Hola', null), 'Hola');
  assert.deepEqual(pantalla('Hola'), { text: 'Hola', suggestion: null });
});

test('guarda la propuesta y la pantalla la separa del texto', () => {
  const sug = s.cleanSuggestion({ titulo: 'Resumen semanal', instruccion: 'Cada lunes a las 9, mándame por correo un resumen de mis pendientes de la semana.' });
  const guardado = s.attachSuggestion('Listo, aquí tienes el resumen.', sug);
  assert.deepEqual(s.splitSuggestion(guardado), { text: 'Listo, aquí tienes el resumen.', suggestion: sug });
  assert.deepEqual(pantalla(guardado), { text: 'Listo, aquí tienes el resumen.', suggestion: sug });
});

test('el modelo ve solo una nota corta, no la marca', () => {
  const sug = s.cleanSuggestion({ titulo: 'Avisos', instruccion: 'Cuando llegue un correo de un cliente, prepárame una respuesta para aprobar.' });
  const nota = s.forModel(s.attachSuggestion('Hecho.', sug));
  assert.ok(!nota.includes(s.MARK));
  assert.match(nota, /Ya le propusiste esta automatización: Avisos/);
});

test('limpia textos largos o con marcas y pone título si falta', () => {
  const sug = s.cleanSuggestion({ instruccion: '[[x]] ' + 'a'.repeat(900) });
  assert.equal(sug.instruccion.length, 600);
  assert.ok(!sug.instruccion.includes('[['));
  assert.ok(sug.titulo.length > 0 && sug.titulo.length <= 80);
});

test('una marca rota no rompe el mensaje', () => {
  const r = s.splitSuggestion('Hola\n' + s.MARK + '{no es json');
  assert.deepEqual(r, { text: 'Hola', suggestion: null });
  assert.deepEqual(pantalla('Hola\n' + s.MARK + '{no es json'), { text: 'Hola', suggestion: null });
});
