# Day 166 Summary

## Goal

Let users go back to the previous pinned filter and sort order after selecting All in the visit log list, then go forward to the All view.

## Completed Work

- Selecting All adds a browser history entry when Pinned is active or the sort order differs from the default. Selecting All again avoids a duplicate entry.
- Verified that back and forward navigation restores the list, sort, button state, and URL while preserving the query and page size.
- Covered the pinned filter and non-default sort independently. UI text and translations were unchanged.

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

`fix/web-visit-log-all-history`

## Commit

```text
fix: 임장 목록 전체 필터 선택 시 이전 조건 복원

- 고정 또는 정렬 조건을 해제할 때 브라우저 기록 추가
- 전체 필터 재선택과 뒤로 가기 및 앞으로 가기 동작 검증
- 166일차 한영 작업 일지 추가
```
