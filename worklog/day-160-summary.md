# Day 160 Summary

## Goal

Made the visit log list and mock API use the same rules for parsing URL filters.

## Completed Work

- Replaced the mock API's separate parser with the existing list URL parser.
- Invalid page values now fall back to the first page, while valid pages beyond the result range still clamp to the last page.
- Verified page numbers and records in mock API responses. Translations were unchanged.

## Changed Files

- `apps/web/src/features/visit-logs/mocks/handlers.ts`
- `apps/web/src/features/visit-logs/mocks/handlers.test.ts`

## Verification

- `pnpm run format:check`
- `pnpm run lint`
- `pnpm run test:all`
- `pnpm run build:web`
- `pnpm run build:web:demo`
- `git diff --check`
- `pnpm exec commitlint`

## Branch

`fix/web-mock-visit-log-filter-parsing`

## Commit

```text
fix: 임장 목록 모의 API의 URL 필터 처리 통일

- 모의 API에서 목록 화면의 URL 필터 파서 재사용
- 잘못된 페이지와 결과 범위를 넘는 정상 페이지 검증
- 160일차 한영 작업 기록 추가
```
