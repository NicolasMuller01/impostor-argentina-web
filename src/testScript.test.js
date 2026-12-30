import { it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

it('package.json define un script "test" para ejecutar las pruebas', () => {
  const { scripts } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  assert.ok(scripts?.test, 'Falta el script "test": `npm test` falla con «Missing script»');
});
