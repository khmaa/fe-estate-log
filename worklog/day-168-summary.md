# Day 168 Summary

## Goal

Restore the previous filters and page with Back after removing an individual visit log filter, then return to the updated list with Forward.

## Completed Work

- Clearing an active query, sort order, pinned filter, page number, or page size now adds a browser history entry.
- Verified in hook tests that clearing a value already at its default or typing a search query replaces the current entry.
- After clearing the district sort on page 2, verified the sort, filter button, page number, and URL with Back and Forward. UI text and translations were unchanged.

## Changed Files

- `apps/web/src/App.test.tsx`
- `apps/web/src/features/visit-logs/hooks/useVisitLogFilters.test.tsx`
- `apps/web/src/features/visit-logs/hooks/useVisitLogFilters.ts`

## Verification

- `pnpm -F web test:run src/features/visit-logs/hooks/useVisitLogFilters.test.tsx src/pages/VisitLogsPage.test.tsx`
- `pnpm -F web test:run src/App.test.tsx`
- `pnpm run format:check`
- `pnpm run lint`
- `pnpm run test:all`
- `pnpm run build:web`
- `git diff --check`
- `pnpm exec commitlint`

## Branch

`fix/web-visit-log-chip-history`

## Commit

```text
fix: 임장 목록의 개별 필터 해제 전 조건을 브라우저 기록에 보존

- 적용된 조건을 하나씩 해제할 때 브라우저 기록 추가
- 정렬 해제 전후의 페이지와 URL 복원 및 검색어 입력 시 기록 교체 검증
- 168일차 한영 작업 일지 추가
```
