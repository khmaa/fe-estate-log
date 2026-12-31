# Day 169 Summary

## Goal

Restore the previous sort order and page with a single Back action after reselecting the active sort in the visit log list.

## Completed Work

- Reselecting the active sort on page 1 replaces the current history entry. Changing the sort or returning to page 1 from another page adds an entry.
- Covered reselecting the default sort, reselecting a sort with a search query, selecting the same sort on page 2, and switching back to the default sort in hook tests.
- Switched from page 2 of Latest to Oldest, clicked Oldest again, and checked the page, sort order, and URL with Back and Forward. UI text and translations were unchanged.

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

`fix/web-visit-log-sort-reselection`

## Commit

```text
fix: 임장 목록 정렬 재선택 시 브라우저 기록 중복 방지

- 첫 페이지에서 같은 정렬을 다시 선택하면 현재 기록 교체
- 정렬이나 페이지가 바뀌면 기록을 추가하고 뒤로 가기와 앞으로 가기로 복원 검증
- 169일차 한영 작업 일지 추가
```
