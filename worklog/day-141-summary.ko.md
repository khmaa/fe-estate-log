# 141일차 요약

## 목표

보조기술에서 헤더 주 메뉴와 임장 기록 페이지네이션을 구분할 수 있도록 개선했습니다.

## 완료한 작업

- 헤더 탐색 영역에 영어 `Primary`, 한국어 `주 메뉴` 이름을 적용했습니다.
- 기존 링크와 현재 페이지 표시를 유지했습니다.
- 헤더 테스트와 앱 언어 전환 테스트에서 현지화된 이름을 검증했습니다.

## 변경 파일

- `apps/web/src/app/layouts/AppShell.tsx`
- `apps/web/src/app/layouts/AppShell.test.tsx`
- `apps/web/src/app/i18n/locales/en/common.json`
- `apps/web/src/app/i18n/locales/ko/common.json`
- `apps/web/src/App.test.tsx`

## 검증

- `pnpm -F web exec vitest run src/app/layouts/AppShell.test.tsx src/features/visit-logs/components/VisitLogPagination.test.tsx src/App.test.tsx --coverage.enabled=false`
- `pnpm run format:check`
- `pnpm run lint`
- `pnpm run build:web`
- `git diff --check`
- `pnpm exec commitlint`

## 브랜치

`fix/web-primary-navigation-label`

## 커밋

```text
fix: 헤더 탐색 영역에 접근성 이름 추가

- 주 메뉴를 페이지네이션과 구분할 수 있도록 이름 지정
- 영어와 한국어 접근성 레이블 및 회귀 테스트 추가
- 141일차 한영 작업 기록 작성
```
