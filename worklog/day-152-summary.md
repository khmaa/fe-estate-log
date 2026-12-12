# Day 152 Summary

## Goal

Made the main landmarks on the showcase and error pages identifiable by their page headings.

## Completed Work

- Linked the showcase, 404, and route error main landmarks to their existing h1 headings.
- Preserved headings, styles, and translations.
- Verified landmark names in the app and route error regression tests.

## Changed Files

- `apps/web/src/App.test.tsx`
- `apps/web/src/pages/NotFoundPage.tsx`
- `apps/web/src/pages/RouteErrorPage.test.tsx`
- `apps/web/src/pages/RouteErrorPage.tsx`
- `apps/web/src/pages/ShowcasePage.tsx`

## Verification

- `pnpm -F web exec vitest run src/App.test.tsx src/pages/RouteErrorPage.test.tsx --coverage.enabled=false`
- `pnpm run lint`
- `pnpm run build:web`
- `pnpm run format:check`
- `git diff --check`
- `pnpm exec commitlint`

## Branch

`fix/web-page-main-labels`

## Commit

```text
fix: 쇼케이스와 오류 화면의 본문에 접근성 이름 연결

- 기존 페이지 제목을 본문 영역의 접근성 이름으로 사용
- 쇼케이스와 404, 라우트 오류의 본문 이름을 테스트
- 152일차 한영 작업 기록 추가
```
