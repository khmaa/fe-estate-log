# 154일차 요약

## 목표

오류 화면의 복귀 링크를 하나의 이름 있는 탐색 영역으로 제공했습니다.

## 완료한 작업

- 404와 라우트 오류가 복귀 탐색 컴포넌트를 공유하도록 정리했습니다.
- 탐색 영역의 한영 이름을 추가하고 기존 링크 문구, 목적지, 포커스 및 모션 감소 스타일을 유지했습니다.
- 두 오류 화면과 한국어 전환에서 탐색 영역과 링크를 검증했습니다.

## 변경 파일

- `apps/web/src/App.test.tsx`
- `apps/web/src/app/components/ErrorRecoveryNavigation.tsx`
- `apps/web/src/app/i18n/locales/en/routes.json`
- `apps/web/src/app/i18n/locales/ko/routes.json`
- `apps/web/src/pages/NotFoundPage.tsx`
- `apps/web/src/pages/RouteErrorPage.test.tsx`
- `apps/web/src/pages/RouteErrorPage.tsx`

## 검증

- `pnpm -F web exec vitest run src/App.test.tsx src/pages/RouteErrorPage.test.tsx --coverage.enabled=false`
- `pnpm run lint`
- `pnpm run build:web`
- `pnpm run format:check`
- `git diff --check`
- `pnpm exec commitlint`

## 브랜치

`fix/web-error-recovery-navigation`

## 커밋

```text
fix: 오류 화면 복귀 링크를 탐색 영역으로 묶음

- 두 오류 화면에서 동일한 복귀 탐색 영역 사용
- 한영 탐색 이름 추가 및 기존 링크 동작 유지
- 회귀 테스트와 154일차 한영 작업 기록 추가
```
