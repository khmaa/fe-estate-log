# 151일차 요약

## 목표

임장 상세의 기록 없음 및 조회 오류 화면에 페이지 제목 수준을 적용했습니다.

## 완료한 작업

- 공통 EmptyState에서 제목 태그를 지정할 수 있게 하고 기본 h2를 유지했습니다.
- 상세 화면의 기록 없음과 조회 오류 제목만 h1으로 변경했습니다.
- 기존 번역과 동작을 유지하고 제목 수준을 검증했습니다.

## 변경 파일

- `libs/shared-ui/src/components/EmptyState.tsx`
- `libs/shared-ui/src/components/tests/EmptyState.test.tsx`
- `apps/web/src/features/visit-logs/components/VisitLogDetailScreen.tsx`
- `apps/web/src/features/visit-logs/components/VisitLogDetailScreen.test.tsx`

## 검증

- `pnpm -F @shared-ui/core exec vitest run src/components/tests/EmptyState.test.tsx --coverage.enabled=false`
- `pnpm -F web exec vitest run src/features/visit-logs/components/VisitLogDetailScreen.test.tsx src/features/visit-logs/components/VisitLogList.test.tsx src/App.test.tsx --coverage.enabled=false`
- `pnpm run lint`
- `pnpm run build:web`
- `pnpm -F @shared-ui/core storybook:build`
- `pnpm run format:check`
- `git diff --check`
- `pnpm exec commitlint`

## 브랜치

`fix/web-detail-fallback-heading`

## 커밋

```text
fix: 임장 상세 예외 화면에 페이지 제목 적용

- 기록 없음과 조회 오류 상태의 제목을 h1으로 지정
- 공통 EmptyState의 기본 h2와 기존 번역 유지
- 제목 수준 회귀 테스트와 151일차 작업 기록 추가
```
