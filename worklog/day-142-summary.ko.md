# 142일차 요약

## 목표

현재 화면과 표시 언어를 브라우저 탭 제목에서 확인할 수 있게 했습니다.

## 완료한 작업

- 임장 기록 목록과 상세, 쇼케이스, 404 및 라우트 오류에 제목을 연결했습니다.
- 상세 화면 제목을 한·영으로 추가하고 다른 화면은 기존 번역을 재사용했습니다.
- 앱 시작 전 기본 제목을 `fe-estate-log`로 변경했습니다.
- 화면 이동, 언어 전환, 상세와 404 직접 접근 시 제목을 검증했습니다.

## 변경 파일

- `apps/web/index.html`
- `apps/web/src/App.test.tsx`
- `apps/web/src/app/AppRoutes.tsx`
- `apps/web/src/app/components/RouteTitle.tsx`
- `apps/web/src/app/i18n/locales/en/routes.json`
- `apps/web/src/app/i18n/locales/ko/routes.json`

## 검증

- `pnpm -F web exec vitest run src/App.test.tsx src/pages/RouteErrorPage.test.tsx --coverage.enabled=false`
- `pnpm run format:check`
- `pnpm run lint`
- `pnpm run build:web`
- `git diff --check`
- `pnpm exec commitlint`

## 브랜치

`fix/web-localized-route-titles`

## 커밋

```text
fix: 화면과 언어에 맞게 브라우저 탭 제목 갱신

- 임장 기록 목록과 상세, 쇼케이스, 오류 화면에 제목 연결
- 영어와 한국어 제목 및 화면 전환 회귀 테스트 보강
- 142일차 한영 작업 기록 추가
```
