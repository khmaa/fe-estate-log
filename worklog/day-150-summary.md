# Day 150 Summary

## Goal

Applied the page heading hierarchy to the showcase, 404, and route error screens.

## Completed Work

- Set the page titles on all three screens to `h1` using the existing `CardTitle` API.
- Kept showcase section headings at `h2` and preserved styles and translations.
- Verified heading levels in the app and route error tests.

## Changed Files

- `apps/web/src/App.test.tsx`
- `apps/web/src/pages/NotFoundPage.tsx`
- `apps/web/src/pages/RouteErrorPage.test.tsx`
- `apps/web/src/pages/RouteErrorPage.tsx`
- `apps/web/src/pages/ShowcasePage.tsx`

## Verification

- `pnpm -F web exec vitest run src/App.test.tsx src/pages/RouteErrorPage.test.tsx --coverage.enabled=false`
- `pnpm run format:check`
- `pnpm run lint`
- `pnpm run build:web`
- `git diff --check`
- `pnpm exec commitlint`

## Branch

`fix/web-remaining-page-headings`

## Commit

```text
fix: 쇼케이스와 오류 화면의 제목 계층 정리

- 쇼케이스와 404, 라우트 오류의 페이지 제목을 h1으로 지정
- 기존 섹션 제목과 스타일, 번역 유지
- 제목 계층 회귀 테스트와 150일차 작업 기록 추가
```
