# Day 155 Summary

## Goal

Moved keyboard focus to the main content when the 404 or route error screen opens.

## Completed Work

- Shared a component that focuses the main region when either error screen opens.
- Kept the main region out of sequential tab navigation and preserved its name, translations, and recovery links.
- Tested initial focus on both screens and focus retention while switching languages on the 404 screen.

## Changed Files

- `apps/web/src/App.test.tsx`
- `apps/web/src/app/components/ErrorPageMain.tsx`
- `apps/web/src/pages/NotFoundPage.tsx`
- `apps/web/src/pages/RouteErrorPage.test.tsx`
- `apps/web/src/pages/RouteErrorPage.tsx`

## Verification

- `pnpm -F web exec vitest run src/App.test.tsx src/pages/RouteErrorPage.test.tsx --coverage.enabled=false`
- `pnpm run lint`
- `pnpm run build:web`
- `pnpm run format:check`
- `git diff --check`
- `pnpm exec commitlint`

## Branch

`fix/web-error-page-focus`

## Commit

```text
fix: 오류 화면 진입 시 본문에 포커스 이동

- 404와 라우트 오류 화면의 본문에 초기 포커스 적용
- 일반 탭 순서와 언어 전환 중 포커스 유지
- 회귀 테스트와 155일차 한영 작업 기록 추가
```
