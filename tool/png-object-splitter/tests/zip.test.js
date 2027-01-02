import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';

test('bundled JSZip creates a ZIP and recovers original PNG bytes', async () => {
  const context = {Blob, Uint8Array, ArrayBuffer, TextEncoder, TextDecoder, Promise, setTimeout, clearTimeout};
  context.globalThis = context;
  context.self = context;
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(new URL('../jszip.min.js',import.meta.url),'utf8'), context);
  const zip = new context.JSZip();
  const expected = new Uint8Array([137,80,78,71,13,10,26,10]);
  zip.file('sprite_01.png',expected);
  const archive = await zip.generateAsync({type:'uint8array',compression:'STORE'});
  const unpacked = await context.JSZip.loadAsync(archive);
  assert.deepEqual(Array.from(await unpacked.file('sprite_01.png').async('uint8array')),Array.from(expected));
});
