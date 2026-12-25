// 당첨번호 집계 함수 (화면과 무관)
globalThis.LottoStats = (() => {
  const isDraw = d => Array.isArray(d) && d.length === 6 && new Set(d).size === 6 &&
    d.every(n => Number.isInteger(n) && n >= 1 && n <= 45);

  // 외부 자료를 1회부터 순서대로 정리. 빠진 회차나 잘못된 번호가 있으면 null
  function parseDraws(raw) {
    if (!Array.isArray(raw) || !raw.length) return null;
    const draws = [];
    for (const r of raw) {
      const i = r?.draw_no - 1;
      if (!Number.isInteger(i) || i < 0 || i >= raw.length || draws[i] || !isDraw(r.numbers)) return null;
      draws[i] = [...r.numbers].sort((a, b) => a - b);
    }
    return draws;
  }

  // recent가 0이면 전체, 아니면 최근 recent회만 집계
  function countNumbers(draws, recent) {
    const counts = Array.from({ length: 45 }, (_, i) => ({ n: i + 1, count: 0 }));
    for (const d of recent ? draws.slice(-recent) : draws) {
      for (const n of d) counts[n - 1].count++;
    }
    return counts;
  }

  const mostDrawn = (counts, k) => [...counts].sort((a, b) => b.count - a.count || a.n - b.n).slice(0, k);
  const leastDrawn = (counts, k) => [...counts].sort((a, b) => a.count - b.count || a.n - b.n).slice(0, k);

  return { parseDraws, countNumbers, mostDrawn, leastDrawn };
})();
