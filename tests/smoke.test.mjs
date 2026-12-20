import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const main = readFileSync(new URL('../src/main.ts', import.meta.url), 'utf8');
test('未確認と利用条件の表示がある', () => {
  assert.match(main, /未確認/);
  assert.match(main, /利用条件/);
});
test('公的情報源リンクがある', () => {
  assert.match(main, /data\.go\.jp/);
  assert.match(main, /e-stat\.go\.jp/);
});
test('公開サイトにGit情報がない', () => {
  assert.doesNotMatch(main, /github/i);
});
