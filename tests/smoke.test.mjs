import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const main = readFileSync(new URL('../src/main.ts', import.meta.url), 'utf8');
const catalog = { datasets: Array.from({ length: 17 }, (_, i) => i + 1).flatMap((i) => JSON.parse(readFileSync(new URL(`../src/catalog-data-${i}.json`, import.meta.url), 'utf8')).datasets) };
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
test('連携プロジェクト33件と確認結果がある', () => {
  assert.equal((main.match(/\.pages\.dev/g) ?? []).length, 33);
  assert.match(main, /到達確認（HTTP 200）/);
  assert.match(main, /JAPAN CYBER INTELLIGENCE/);
  assert.match(main, /JAPAN CONSUMER INTELLIGENCE/);
  assert.match(main, /JAPAN SPACE INTELLIGENCE/);
  assert.match(main, /japan-travel-map-eny\.pages\.dev/);
});
test('公式データカタログが数百件あり出典・取得日を持つ', () => {
  assert.ok(catalog.datasets.length >= 2000, `datasets=${catalog.datasets.length}`);
  assert.equal(new Set(catalog.datasets.map((d) => d.name)).size, catalog.datasets.length);
  assert.match(main, /fetchedAt: '2026-12-21'/);
  assert.match(main, /CHECKED_DATE = '2026-12-21'/);
  assert.match(main, /catalogTotal: 18965/);
  for (const d of catalog.datasets) {
    assert.ok(d.title && d.name, 'title/name required');
  }
});
test('メタデータ品質チェックと可視化・CSV保存がある', () => {
  assert.match(main, /メタデータ品質チェック/);
  assert.match(main, /正確性を保証するものではありません/);
  assert.match(main, /分野別データセット数/);
  assert.match(main, /ライセンス表示なし（未確認）/);
  assert.match(main, /japan-data-commons-catalog\.csv/);
  assert.match(main, /提供元で絞り込み/);
  assert.match(main, /連携プロジェクト一覧をCSVで保存/);
  assert.match(main, /japan-data-commons-projects\.csv/);
  const noLicense = catalog.datasets.filter((d) => !d.licenses.length).length;
  assert.ok(noLicense > 0 && noLicense < catalog.datasets.length);
});
