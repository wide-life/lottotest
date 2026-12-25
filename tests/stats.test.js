const test = require("node:test");
const assert = require("node:assert/strict");
require("../draws.js");
require("../stats.js");
const { parseDraws, countNumbers, mostDrawn, leastDrawn } = globalThis.LottoStats;
const saved = globalThis.LOTTO_DRAWS;

const raw = (no, numbers) => ({ draw_no: no, numbers });
const A = [1, 2, 3, 4, 5, 6], B = [1, 2, 3, 4, 5, 45];

test("저장된 자료: 1255회 이상, 모두 유효한 번호", () => {
  assert.ok(saved.length >= 1255);
  assert.deepEqual(saved[0], [10, 23, 29, 33, 37, 40]);
  assert.deepEqual(saved[1254], [4, 14, 16, 23, 31, 45]);
  assert.deepEqual(parseDraws(saved.map((d, i) => raw(i + 1, d))), saved);
});
test("전체 집계: 45개 번호, 합계는 회차 x 6", () => {
  const c = countNumbers(saved.slice(0, 1255), 0);
  assert.deepEqual(c.map(x => x.n), Array.from({ length: 45 }, (_, i) => i + 1));
  assert.equal(c.reduce((s, x) => s + x.count, 0), 7530);
  assert.equal(c[33].count, 188);
  assert.equal(c[8].count, 138);
});
test("최근 N회만 집계하고 0회 번호도 포함", () => {
  const c = countNumbers([A, A, B], 1);
  assert.equal(c.length, 45);
  assert.equal(c[5].count, 0);
  assert.equal(c[44].count, 1);
});
test("회차보다 큰 기간은 전체와 같음", () => {
  assert.deepEqual(countNumbers([A, B], 100), countNumbers([A, B], 0));
});
test("순위: 동률이면 작은 번호 먼저, 원본은 그대로", () => {
  const c = countNumbers([A, B], 0);
  assert.deepEqual(mostDrawn(c, 6).map(x => x.n), [1, 2, 3, 4, 5, 6]);
  assert.deepEqual(leastDrawn(c, 3).map(x => x.n), [7, 8, 9]);
  assert.equal(c[44].n, 45);
});
test("순서가 섞인 자료는 회차순으로 정리", () => {
  assert.deepEqual(parseDraws([raw(2, B), raw(1, A)]), [A, B]);
});
test("잘못된 자료는 null", () => {
  for (const bad of [
    null, {}, [], [null], [raw(1, null)],
    [raw(1, A), raw(3, B)], [raw(1, A), raw(1, B)], [raw(2, A)],
    [raw(1, [1, 2, 3, 4, 5])], [raw(1, [1, 1, 3, 4, 5, 6])],
    [raw(1, [0, 2, 3, 4, 5, 6])], [raw(1, [1, 2, 3, 4, 5, 46])],
    [raw(1, ["1", 2, 3, 4, 5, 6])],
  ]) assert.equal(parseDraws(bad), null);
});
