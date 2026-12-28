# Day 165 Summary

## Goal

Restore both the pinned-only filter and the page when navigating back and forward after toggling the filter on the visit log list.

## Completed Work

- Changing the pinned-only state now returns to the first page and adds a browser history entry. Selecting the active Pinned button again avoids a duplicate entry.
- Verified the list, button state, and URL on back and forward navigation after clicking Pinned twice on page 2.
- Verified that going back after switching off Pinned only in Advanced filters shows only pinned logs again. UI text and translations were unchanged.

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

`fix/web-visit-log-pinned-history`

## Commit

```text
fix: 임장 목록 고정 필터 변경을 브라우저 기록에 저장

- 고정 필터 상태가 바뀔 때만 브라우저 기록 추가
- 필터 적용과 해제 후 목록, 페이지 번호와 URL 복원 검증
- 165일차 한영 작업 일지 추가
```
