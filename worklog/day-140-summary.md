# Day 140 Summary

## Goal

Made keyboard focus visible in the app header and respected the system reduced-motion preference.

## Completed Work

- Applied the shared UI keyboard focus outline to navigation links and language buttons.
- Disabled header control color transitions when reduced motion is preferred.
- Preserved default color transitions, navigation, language selection, and existing copy.
- Tested style classes on all four header links and language buttons.

## Changed Files

- `apps/web/src/app/layouts/AppShell.tsx`
- `apps/web/src/app/layouts/AppShell.test.tsx`

## Verification

- `pnpm -F web exec vitest run src/app/layouts/AppShell.test.tsx src/App.test.tsx --coverage.enabled=false`
- `pnpm run format:check`
- `pnpm run lint`
- `pnpm run build:web`
- `git diff --check`
- `pnpm exec commitlint`

## Branch

`fix/web-header-interaction-accessibility`

## Commit

```text
fix: 헤더 키보드 포커스와 모션 감소 대응

- 탐색 링크와 언어 버튼에 키보드 포커스 윤곽선 적용
- 모션 감소 설정 시 헤더 색상 전환 비활성화
- 헤더 스타일 회귀 테스트와 140일차 작업 기록 추가
```
