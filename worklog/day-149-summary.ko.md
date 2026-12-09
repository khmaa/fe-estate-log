# 149일차 요약

## 목표

임장 기록의 페이지 제목과 결과 카드 제목을 제목 계층에서 구분했습니다.

## 완료한 작업

- 공통 `CardTitle`의 제목 태그를 지정할 수 있게 하고 기본 `h2`와 스타일을 유지했습니다.
- 임장 목록과 상세 화면의 페이지 제목을 `h1`으로 변경했습니다.
- 목록 카드의 `h2`와 기존 번역을 유지하고 제목 계층을 테스트했습니다.

## 변경 파일

- `apps/web/src/App.test.tsx`
- `apps/web/src/features/visit-logs/components/VisitLogDetailScreen.test.tsx`
- `apps/web/src/features/visit-logs/components/VisitLogDetailScreen.tsx`
- `apps/web/src/features/visit-logs/components/VisitLogsScreen.tsx`
- `libs/shared-ui/src/components/Card.tsx`
- `libs/shared-ui/src/components/tests/Card.test.tsx`

## 검증

- `pnpm -F @shared-ui/core exec vitest run src/components/tests/Card.test.tsx --coverage.enabled=false`
- `pnpm -F web exec vitest run src/features/visit-logs/components/VisitLogDetailScreen.test.tsx src/App.test.tsx --coverage.enabled=false`
- `pnpm -F @shared-ui/core storybook:build`
- `pnpm run lint`
- `pnpm run build:web`
- `pnpm run format:check`
- `git diff --check`
- `pnpm exec commitlint`

## 브랜치

`fix/web-visit-log-heading-hierarchy`

## 커밋

```text
fix: 임장 기록 화면의 제목 계층 정리

- 목록과 상세 화면의 페이지 제목을 h1으로 지정
- 공통 카드 제목의 기본 h2와 기존 스타일 유지
- 제목 계층 테스트와 149일차 작업 기록 추가
```
