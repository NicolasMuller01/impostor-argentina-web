import { it } from 'node:test';
import assert from 'node:assert/strict';
import { MERCADO_PAGO_ALIAS } from './support.js';

// Sin alias, SupportButton devuelve null en producción y nadie ve el botón.
it('el alias de Mercado Pago está configurado', () => {
  assert.notEqual(MERCADO_PAGO_ALIAS.trim(), '', 'MERCADO_PAGO_ALIAS está vacío: el botón no aparece en producción');
});
