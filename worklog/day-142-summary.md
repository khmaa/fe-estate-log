# Day 142 Summary

## Goal

Made the browser tab title reflect the current route and display language.

## Completed Work

- Assigned titles to the visit log list and detail, showcase, 404, and route error screens.
- Added English and Korean detail titles and reused existing translations elsewhere.
- Set the initial HTML title to `fe-estate-log`.
- Verified titles after navigation, language changes, and direct visits to detail and 404 routes.

## Changed Files

- `apps/web/index.html`
- `apps/web/src/App.test.tsx`
- `apps/web/src/app/AppRoutes.tsx`
- `apps/web/src/app/components/RouteTitle.tsx`
- `apps/web/src/app/i18n/locales/en/routes.json`
- `apps/web/src/app/i18n/locales/ko/routes.json`

## Verification

- `pnpm -F web exec vitest run src/App.test.tsx src/pages/RouteErrorPage.test.tsx --coverage.enabled=false`
- `pnpm run format:check`
- `pnpm run lint`
- `pnpm run build:web`
- `git diff --check`
- `pnpm exec commitlint`

## Branch

`fix/web-localized-route-titles`

## Commit

```text
fix: 화면과 언어에 맞게 브라우저 탭 제목 갱신

- 임장 기록 목록과 상세, 쇼케이스, 오류 화면에 제목 연결
- 영어와 한국어 제목 및 화면 전환 회귀 테스트 보강
- 142일차 한영 작업 기록 추가
```
