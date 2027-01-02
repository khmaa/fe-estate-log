# 170일차 요약

## 목표

임장 목록 2페이지에서 이미 선택된 ‘전체’를 눌러 첫 페이지로 이동한 뒤, 뒤로 가기 한 번으로 2페이지를 복원할 수 있게 합니다.

## 완료한 작업

- 고정 필터가 꺼져 있고 기본 정렬인 경우에도 첫 페이지에서만 ‘전체’ 재선택 시 현재 기록을 대체하도록 수정했습니다.
- 2페이지에서 ‘전체’를 누르면 새 기록이 추가되고, 첫 페이지에서 한 번 더 눌러도 뒤로 가기와 앞으로 가기로 페이지와 URL이 복원되는지 검증했습니다.
- 화면 문구와 번역은 변경하지 않았습니다.

## 변경 파일

- `apps/web/src/App.test.tsx`
- `apps/web/src/features/visit-logs/hooks/useVisitLogFilters.test.tsx`
- `apps/web/src/features/visit-logs/hooks/useVisitLogFilters.ts`

## 검증

- `pnpm -F web test:run src/features/visit-logs/hooks/useVisitLogFilters.test.tsx src/pages/VisitLogsPage.test.tsx`
- `pnpm -F web test:run src/App.test.tsx`
- `pnpm run format:check`
- `pnpm run lint`
- `pnpm run test:all`
- `pnpm run build:web`
- `git diff --check`
- `pnpm exec commitlint`

## 브랜치

`fix/web-visit-log-all-page-history`

## 커밋

```text
fix: 임장 목록에서 전체 재선택 전 페이지 기록 보존

- 전체 재선택으로 첫 페이지에 이동할 때 이전 기록 유지
- 전체 반복 선택 후 뒤로 가기와 앞으로 가기 검증
- 170일차 한영 작업 일지 추가
```
