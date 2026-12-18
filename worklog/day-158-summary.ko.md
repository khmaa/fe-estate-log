# 158일차 요약

## 목표

임장 목록의 전체 빠른 필터가 고정 필터와 정렬을 함께 초기화하도록 수정했습니다.

## 완료한 작업

- URL을 연속 갱신할 때 고정 필터가 남는 문제를 앱 테스트로 재현했습니다.
- 기존 URL 생성 로직을 사용해 고정 필터 해제와 기본 정렬 복원을 한 번에 적용했습니다.
- 검색어와 페이지 크기를 유지하면서 가려졌던 기록이 다시 표시되는지 검증했습니다. 번역 변경은 없습니다.

## 변경 파일

- `apps/web/src/App.test.tsx`
- `apps/web/src/features/visit-logs/hooks/useVisitLogFilters.ts`
- `apps/web/src/pages/VisitLogsPage.tsx`

## 검증

- `pnpm -F web exec vitest run src/App.test.tsx src/features/visit-logs/utils/visitLogFilterSearchParams.test.ts --coverage.enabled=false`
- `pnpm run lint`
- `pnpm run build:web`
- `pnpm run format:check`
- `git diff --check`
- `pnpm exec commitlint`

## 브랜치

`fix/web-quick-show-all-filters`

## 커밋

```text
fix: 전체 빠른 필터의 URL 갱신 충돌 해결

- 고정 필터 해제와 기본 정렬 복원을 한 번에 적용
- 검색어와 페이지 크기 유지 및 목록 복원 검증
- 158일차 한영 작업 기록 추가
```
