import test from 'node:test';
import assert from 'node:assert/strict';
import { pendientes } from '../herramientas/versiones.mjs';

test('index.html lleva la huella de cada archivo', () => {
  assert.deepEqual(Object.keys(pendientes()), [], 'Corre: node herramientas/versiones.mjs');
});
