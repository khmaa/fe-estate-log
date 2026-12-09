# Day 149 Summary

## Goal

Distinguished visit log page titles from result card headings in the heading hierarchy.

## Completed Work

- Made the heading tag configurable on `CardTitle` while preserving its default `h2` and styles.
- Changed the visit log list and detail page titles to `h1`.
- Kept list card headings at `h2`, preserved translations, and tested the heading hierarchy.

## Changed Files

- `apps/web/src/App.test.tsx`
- `apps/web/src/features/visit-logs/components/VisitLogDetailScreen.test.tsx`
- `apps/web/src/features/visit-logs/components/VisitLogDetailScreen.tsx`
- `apps/web/src/features/visit-logs/components/VisitLogsScreen.tsx`
- `libs/shared-ui/src/components/Card.tsx`
- `libs/shared-ui/src/components/tests/Card.test.tsx`

## Verification

- `pnpm -F @shared-ui/core exec vitest run src/components/tests/Card.test.tsx --coverage.enabled=false`
- `pnpm -F web exec vitest run src/features/visit-logs/components/VisitLogDetailScreen.test.tsx src/App.test.tsx --coverage.enabled=false`
- `pnpm -F @shared-ui/core storybook:build`
- `pnpm run lint`
- `pnpm run build:web`
- `pnpm run format:check`
- `git diff --check`
- `pnpm exec commitlint`

## Branch

`fix/web-visit-log-heading-hierarchy`

## Commit

```text
fix: 임장 기록 화면의 제목 계층 정리

- 목록과 상세 화면의 페이지 제목을 h1으로 지정
- 공통 카드 제목의 기본 h2와 기존 스타일 유지
- 제목 계층 테스트와 149일차 작업 기록 추가
```
