import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('pdf.js and its worker are self-hosted and the same version', () => {
  const lib = read('index.html').match(/src="\/(vendor\/[^"]*pdf\.min\.js)"/)?.[1];
  const worker = read('js/main.js').match(/workerSrc = '\/(vendor\/[^']*pdf\.worker\.min\.js)'/)?.[1];
  assert.ok(lib, 'index.html loads pdf.min.js from /vendor');
  assert.ok(worker, 'workerSrc points at /vendor');
  const version = lib.match(/pdfjs-([\d.]+)\//)[1];
  assert.ok(read(lib).includes(`"${version}"`));
  assert.ok(read(worker).includes(`"${version}"`));
});
