# Day 159 Summary

## Goal

Made invalid visit log page parameters fall back to page one.

## Completed Work

- Accepted only positive safe integers as page numbers.
- Tested fractional, infinite, unsafe, negative, and nonnumeric values.
- Verified first-page rendering with a fractional URL parameter while preserving sort. Translations were unchanged.

## Changed Files

- `apps/web/src/App.test.tsx`
- `apps/web/src/features/visit-logs/utils/visitLogFilterSearchParams.ts`
- `apps/web/src/features/visit-logs/utils/visitLogFilterSearchParams.test.ts`

## Verification

- `pnpm run format:check`
- `pnpm run lint`
- `pnpm run test:all`
- `pnpm run build:web`
- `git diff --check`
- `pnpm exec commitlint`

## Branch

`fix/web-valid-visit-log-page`

## Commit

```text
fix: 임장 목록 URL의 잘못된 페이지 번호 처리

- 양의 안전한 정수만 페이지 번호로 허용
- 잘못된 값은 첫 페이지로 처리하고 다른 필터 유지
- URL 파싱과 앱 회귀 테스트 및 159일차 작업 기록 추가
```
