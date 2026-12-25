# Day 163 Summary

## Goal

Restore both the page number and page size when navigating back and forward after a visit log page size change.

## Completed Work

- Selecting a page size now adds a browser history entry while returning to the first page.
- Verified the screen and URL when switching from page 2 to five items per page, going back to page 2 with two items per page, and going forward to the first page with five items.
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

`fix/web-visit-log-page-size-history`

## Commit

```text
fix: 임장 목록 표시 개수 변경을 브라우저 기록에 저장

- 페이지당 표시 개수를 변경할 때 브라우저 기록 추가
- 뒤로 가기와 앞으로 가기에서 페이지 번호와 표시 개수 복원 검증
- 163일차 한영 작업 일지 추가
```
