# 당첨번호 통계 구현 계획

**Spec:** docs/superpowers/specs/2026-12-25-number-stats-design.md
**실행 방식:** 현재 세션에서 직접 구현 (사용자가 바로 진행하도록 승인)

## 파일
- `draws.js`: 저장된 당첨번호. `globalThis.LOTTO_DRAWS = [[n1..n6], ...]`, 인덱스 0 = 1회
- `stats.js`: 화면과 무관한 집계 함수. `globalThis.LottoStats`
- `index.html`: 통계 카드와 자동 갱신
- `tests/stats.test.js`: `node --test tests/stats.test.js`

일반 script 태그를 써서 file://에서도 동작하게 한다.

## 인터페이스
- `parseDraws(raw)`: all.json 배열 → draws. 형식 오류나 빠진 회차가 있으면 null
- `countNumbers(draws, recent)`: recent 0 = 전체. `[{ n, count }]` 45개, 번호순
- `mostDrawn(counts, k)` / `leastDrawn(counts, k)`: 횟수가 같으면 작은 번호 먼저

## 작업
- [x] 1. 테스트 작성 → 실패 확인 → draws.js, stats.js 구현 → 통과 확인
- [x] 2. index.html 카드, 기간·정렬 버튼, 자동 갱신
- [x] 3. 브라우저 확인: 화이트/그레이, 좁은 화면, 갱신 성공·실패, 기존 뽑기 기능

## 특히 확인할 것
- 외부 자료가 깨졌거나 저장된 것보다 오래됐으면 저장된 자료 유지
- 0회 나온 번호도 목록에 표시
- 새 버튼이 기존 바탕색 버튼 동작에 영향을 주지 않음
