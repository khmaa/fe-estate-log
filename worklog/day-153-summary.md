# Day 153 Summary

## Goal

Made recovery links easier to find with a keyboard and respected reduced-motion preferences.

## Completed Work

- Applied keyboard focus outlines to both recovery links on the 404 and route error screens.
- Disabled color transitions when reduced motion is preferred.
- Preserved link destinations and translations and tested the style classes.

## Changed Files

- `apps/web/src/App.test.tsx`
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

`fix/web-error-recovery-link-accessibility`

## Commit

```text
fix: 오류 화면 복귀 링크의 키보드 접근성 개선

- 404와 라우트 오류 링크에 포커스 윤곽선 적용
- 모션 감소 설정 시 링크 색상 전환 비활성화
- 회귀 테스트와 153일차 한영 작업 기록 추가
```
