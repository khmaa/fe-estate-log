# 155일차 요약

## 목표

404와 라우트 오류 화면에 진입하면 키보드 포커스가 오류 본문에서 시작하도록 개선했습니다.

## 완료한 작업

- 두 오류 화면이 진입 시 본문에 포커스를 주는 컴포넌트를 공유하도록 했습니다.
- 본문은 일반 탭 순서에서 제외하고 이름과 번역, 복귀 링크를 유지했습니다.
- 두 화면의 초기 포커스와 404 화면의 언어 전환 중 포커스 유지를 테스트했습니다.

## 변경 파일

- `apps/web/src/App.test.tsx`
- `apps/web/src/app/components/ErrorPageMain.tsx`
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

`fix/web-error-page-focus`

## 커밋

```text
fix: 오류 화면 진입 시 본문에 포커스 이동

- 404와 라우트 오류 화면의 본문에 초기 포커스 적용
- 일반 탭 순서와 언어 전환 중 포커스 유지
- 회귀 테스트와 155일차 한영 작업 기록 추가
```
