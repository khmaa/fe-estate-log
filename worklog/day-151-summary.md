# Day 151 Summary

## Goal

Applied page-level headings to missing-record and fetch-error detail screens.

## Completed Work

- Allowed EmptyState callers to choose the heading tag while preserving the default h2.
- Used h1 for the missing-record and fetch-error detail headings.
- Preserved translations and behavior and verified the heading levels.

## Changed Files

- `libs/shared-ui/src/components/EmptyState.tsx`
- `libs/shared-ui/src/components/tests/EmptyState.test.tsx`
- `apps/web/src/features/visit-logs/components/VisitLogDetailScreen.tsx`
- `apps/web/src/features/visit-logs/components/VisitLogDetailScreen.test.tsx`

## Verification

- `pnpm -F @shared-ui/core exec vitest run src/components/tests/EmptyState.test.tsx --coverage.enabled=false`
- `pnpm -F web exec vitest run src/features/visit-logs/components/VisitLogDetailScreen.test.tsx src/features/visit-logs/components/VisitLogList.test.tsx src/App.test.tsx --coverage.enabled=false`
- `pnpm run lint`
- `pnpm run build:web`
- `pnpm -F @shared-ui/core storybook:build`
- `pnpm run format:check`
- `git diff --check`
- `pnpm exec commitlint`

## Branch

`fix/web-detail-fallback-heading`

## Commit

```text
fix: 임장 상세 예외 화면에 페이지 제목 적용

- 기록 없음과 조회 오류 상태의 제목을 h1으로 지정
- 공통 EmptyState의 기본 h2와 기존 번역 유지
- 제목 수준 회귀 테스트와 151일차 작업 기록 추가
```
