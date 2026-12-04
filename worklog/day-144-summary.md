# Day 144 Summary

## Goal

Exposed the route loading state to assistive technology.

## Completed Work

- Exposed the route loading message through a visually hidden `status`.
- Preserved translations, the main landmark name, and skeleton layout.
- Verified the landmark name and status text in both English and Korean.

## Changed Files

- `apps/web/src/app/components/RouteLoadingFallback.tsx`
- `apps/web/src/app/components/RouteLoadingFallback.test.tsx`

## Verification

- `pnpm -F web exec vitest run src/app/components/RouteLoadingFallback.test.tsx src/App.test.tsx --coverage.enabled=false`
- `pnpm run format:check`
- `pnpm run lint`
- `pnpm run build:web`
- `git diff --check`
- `pnpm exec commitlint`

## Branch

`fix/web-route-loading-status`

## Commit

```text
fix: 화면 전환 로딩 상태 접근성 보강

- 기존 한영 로딩 문구를 상태 메시지로 제공
- 로딩 화면의 시각적 배치와 본문 영역 이름 유지
- 접근성 회귀 테스트와 144일차 작업 기록 추가
```
