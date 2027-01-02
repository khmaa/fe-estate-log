# Day 170 Summary

## Goal

Let users return to page 2 with a single Back action after clicking the already selected All button to go to the first page of the visit log list.

## Completed Work

- When pinned-only filtering is off and the default sort is active, reselecting All now replaces the current history entry only on the first page.
- Verified that selecting All on page 2 adds a history entry and that Back and Forward restore the page and URL even after selecting All again on page 1.
- Kept the existing UI copy and translations.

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

`fix/web-visit-log-all-page-history`

## Commit

```text
fix: 임장 목록에서 전체 재선택 전 페이지 기록 보존

- 전체 재선택으로 첫 페이지에 이동할 때 이전 기록 유지
- 전체 반복 선택 후 뒤로 가기와 앞으로 가기 검증
- 170일차 한영 작업 일지 추가
```
