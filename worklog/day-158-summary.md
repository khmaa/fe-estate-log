# Day 158 Summary

## Goal

Fixed the All quick filter so it resets pinned-only filtering and sorting together.

## Completed Work

- Reproduced the pinned filter remaining active after consecutive URL updates.
- Cleared pinned-only filtering and restored default sorting in one update using the existing URL builder.
- Verified that results reappear while the query and page size stay unchanged. Translations were unchanged.

## Changed Files

- `apps/web/src/App.test.tsx`
- `apps/web/src/features/visit-logs/hooks/useVisitLogFilters.ts`
- `apps/web/src/pages/VisitLogsPage.tsx`

## Verification

- `pnpm -F web exec vitest run src/App.test.tsx src/features/visit-logs/utils/visitLogFilterSearchParams.test.ts --coverage.enabled=false`
- `pnpm run lint`
- `pnpm run build:web`
- `pnpm run format:check`
- `git diff --check`
- `pnpm exec commitlint`

## Branch

`fix/web-quick-show-all-filters`

## Commit

```text
fix: 전체 빠른 필터의 URL 갱신 충돌 해결

- 고정 필터 해제와 기본 정렬 복원을 한 번에 적용
- 검색어와 페이지 크기 유지 및 목록 복원 검증
- 158일차 한영 작업 기록 추가
```
