# Day 164 Summary

## Goal

Restore the sort order and page number together when navigating back and forward after changing the visit log sort order.

## Completed Work

- Selecting a sort order now adds a browser history entry while returning to the first page.
- Verified the selected sort, page number, and URL when switching from page 2 of newest first to oldest first, going back to page 2 of newest first, and going forward to page 1 of oldest first.
- UI text and translations were unchanged.

## Changed Files

- `apps/web/src/App.test.tsx`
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

`fix/web-visit-log-sort-history`

## Commit

```text
fix: 임장 목록 정렬 변경을 브라우저 기록에 저장

- 정렬을 변경하면 첫 페이지로 이동하면서 브라우저 기록 추가
- 뒤로 가기와 앞으로 가기에서 정렬, 페이지 번호와 URL 복원 검증
- 164일차 한영 작업 일지 추가
```
