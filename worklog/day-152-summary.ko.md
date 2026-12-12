# 152일차 요약

## 목표

쇼케이스와 오류 화면의 본문 영역을 페이지 제목으로 식별할 수 있게 했습니다.

## 완료한 작업

- 쇼케이스, 404, 라우트 오류 화면의 본문 영역을 기존 h1에 연결했습니다.
- 기존 제목, 스타일, 한영 번역을 유지했습니다.
- 앱과 라우트 오류 테스트에서 본문 영역의 접근성 이름을 검증했습니다.

## 변경 파일

- `apps/web/src/App.test.tsx`
- `apps/web/src/pages/NotFoundPage.tsx`
- `apps/web/src/pages/RouteErrorPage.test.tsx`
- `apps/web/src/pages/RouteErrorPage.tsx`
- `apps/web/src/pages/ShowcasePage.tsx`

## 검증

- `pnpm -F web exec vitest run src/App.test.tsx src/pages/RouteErrorPage.test.tsx --coverage.enabled=false`
- `pnpm run lint`
- `pnpm run build:web`
- `pnpm run format:check`
- `git diff --check`
- `pnpm exec commitlint`

## 브랜치

`fix/web-page-main-labels`

## 커밋

```text
fix: 쇼케이스와 오류 화면의 본문에 접근성 이름 연결

- 기존 페이지 제목을 본문 영역의 접근성 이름으로 사용
- 쇼케이스와 404, 라우트 오류의 본문 이름을 테스트
- 152일차 한영 작업 기록 추가
```
