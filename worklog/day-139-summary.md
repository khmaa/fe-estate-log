# Day 139 Summary

## Goal

Made the active language in the header available to assistive technology as well as visually.

## Completed Work

- Grouped the English and Korean buttons under the existing translated label.
- Used the current language for both the visual state and `aria-pressed`.
- Tested the default state and the English to Korean to English transition.
- Preserved existing translation resources and button behavior.

## Changed Files

- `apps/web/src/app/layouts/AppShell.tsx`
- `apps/web/src/app/layouts/AppShell.test.tsx`
- `apps/web/src/App.test.tsx`

## Verification

- `pnpm -F web exec vitest run src/app/layouts/AppShell.test.tsx src/App.test.tsx --coverage.enabled=false`
- `pnpm run format:check`
- `pnpm run lint`
- `pnpm run build:web`
- `git diff --check`
- `pnpm exec commitlint`

## Branch

`fix/web-language-selector-state`

## Commit

```text
fix: 언어 선택 버튼의 활성 상태 노출

- 언어 선택 버튼을 이름 있는 그룹으로 묶음
- 시각적 활성 상태와 aria-pressed를 같은 언어 값에 연결
- 언어 전환 회귀 테스트와 139일차 작업 기록 추가
```
