import { afterEach, beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';

const MODULE_URL = new URL('./copyText.js', import.meta.url).href;

// Si el módulo todavía no existe, cada prueba falla con una aserción clara
// en lugar de romper la carga del archivo completo.
async function loadCopyText() {
  let module = {};
  try {
    module = await import(MODULE_URL);
  } catch (error) {
    if (error.code !== 'ERR_MODULE_NOT_FOUND' || error.url !== MODULE_URL) throw error;
  }
  assert.equal(typeof module.copyText, 'function', 'copyText todavía no está implementada');
  return module.copyText;
}

function createClipboard(writeText = async () => {}) {
  const calls = [];
  return {
    calls,
    writeText(text) {
      calls.push(text);
      return writeText(text);
    },
  };
}

describe('copyText', () => {
  let originalNavigator;

  function setNavigator(value) {
    Object.defineProperty(globalThis, 'navigator', { value, configurable: true, writable: true });
  }

  beforeEach(() => {
    originalNavigator = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  });

  afterEach(() => {
    if (originalNavigator) {
      Object.defineProperty(globalThis, 'navigator', originalNavigator);
    } else {
      delete globalThis.navigator;
    }
  });

  it('copia el texto exacto y devuelve true', async () => {
    const copyText = await loadCopyText();
    const clipboard = createClipboard();

    assert.equal(await copyText('alias.de.prueba', clipboard), true);
    assert.deepEqual(clipboard.calls, ['alias.de.prueba']);
  });

  it('usa navigator.clipboard por defecto', async () => {
    const copyText = await loadCopyText();
    const clipboard = createClipboard();
    setNavigator({ clipboard });

    assert.equal(await copyText('alias.de.prueba'), true);
    assert.deepEqual(clipboard.calls, ['alias.de.prueba']);
  });

  it('devuelve false si el navegador no tiene clipboard', async () => {
    const copyText = await loadCopyText();
    setNavigator({});

    assert.equal(await copyText('alias.de.prueba'), false);
    assert.equal(await copyText('alias.de.prueba', null), false);
  });

  it('devuelve false si no existe navigator', async () => {
    const copyText = await loadCopyText();
    setNavigator(undefined);

    assert.equal(await copyText('alias.de.prueba'), false);
  });

  it('devuelve false con texto vacío y no toca el clipboard', async () => {
    const copyText = await loadCopyText();
    const clipboard = createClipboard();

    assert.equal(await copyText('', clipboard), false);
    assert.deepEqual(clipboard.calls, []);
  });

  it('devuelve false si writeText rechaza la promesa', async () => {
    const copyText = await loadCopyText();
    const clipboard = createClipboard(async () => {
      throw new Error('Permiso denegado');
    });

    assert.equal(await copyText('alias.de.prueba', clipboard), false);
    assert.equal(clipboard.calls.length, 1);
  });

  it('devuelve false si writeText lanza de forma síncrona', async () => {
    const copyText = await loadCopyText();
    const clipboard = createClipboard(() => {
      throw new Error('No soportado');
    });

    assert.equal(await copyText('alias.de.prueba', clipboard), false);
    assert.equal(clipboard.calls.length, 1);
  });
});
