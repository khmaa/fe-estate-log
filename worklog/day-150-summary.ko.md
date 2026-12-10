# 150일차 요약

## 목표

쇼케이스, 404, 라우트 오류 화면에도 페이지 제목 계층을 적용했습니다.

## 완료한 작업

- 세 화면의 페이지 제목에 공통 `CardTitle`의 `as="h1"`을 적용했습니다.
- 쇼케이스의 섹션 제목은 `h2`로 유지하고 기존 스타일과 번역은 변경하지 않았습니다.
- 앱과 오류 화면 테스트에서 제목 수준을 검증했습니다.

## 변경 파일

- `apps/web/src/App.test.tsx`
- `apps/web/src/pages/NotFoundPage.tsx`
- `apps/web/src/pages/RouteErrorPage.test.tsx`
- `apps/web/src/pages/RouteErrorPage.tsx`
- `apps/web/src/pages/ShowcasePage.tsx`

## 검증

- `pnpm -F web exec vitest run src/App.test.tsx src/pages/RouteErrorPage.test.tsx --coverage.enabled=false`
- `pnpm run format:check`
- `pnpm run lint`
- `pnpm run build:web`
- `git diff --check`
- `pnpm exec commitlint`

## 브랜치

`fix/web-remaining-page-headings`

## 커밋

```text
fix: 쇼케이스와 오류 화면의 제목 계층 정리

- 쇼케이스와 404, 라우트 오류의 페이지 제목을 h1으로 지정
- 기존 섹션 제목과 스타일, 번역 유지
- 제목 계층 회귀 테스트와 150일차 작업 기록 추가
```
