# Day 154 Summary

## Goal

Grouped error recovery links in a named navigation landmark.

## Completed Work

- Shared one recovery navigation component between the 404 and route error screens.
- Added English and Korean landmark names and preserved link copy, destinations, focus styles, and reduced-motion styles.
- Verified the landmark and links on both error screens and after switching to Korean.

## Changed Files

- `apps/web/src/App.test.tsx`
- `apps/web/src/app/components/ErrorRecoveryNavigation.tsx`
- `apps/web/src/app/i18n/locales/en/routes.json`
- `apps/web/src/app/i18n/locales/ko/routes.json`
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

`fix/web-error-recovery-navigation`

## Commit

```text
fix: 오류 화면 복귀 링크를 탐색 영역으로 묶음

- 두 오류 화면에서 동일한 복귀 탐색 영역 사용
- 한영 탐색 이름 추가 및 기존 링크 동작 유지
- 회귀 테스트와 154일차 한영 작업 기록 추가
```
