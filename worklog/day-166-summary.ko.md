# 166일차 요약

## 목표

임장 목록에서 전체를 선택한 뒤 뒤로 가기로 이전 고정 필터와 정렬을 복원하고, 앞으로 가기로 전체 목록에 돌아올 수 있게 했습니다.

## 완료한 작업

- 고정 필터가 켜져 있거나 기본 정렬이 아닐 때 전체를 누르면 브라우저 기록을 추가합니다. 전체를 다시 눌러도 기록이 중복되지 않습니다.
- 검색어와 표시 개수를 유지하면서 뒤로 가기와 앞으로 가기로 목록, 정렬, 버튼 상태와 URL이 복원되는지 확인했습니다.
- 고정 필터와 정렬을 각각 단독으로 적용한 경우도 검증했습니다. 화면 문구와 번역은 변경하지 않았습니다.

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

`fix/web-visit-log-all-history`

## 커밋

```text
fix: 임장 목록 전체 필터 선택 시 이전 조건 복원

- 고정 또는 정렬 조건을 해제할 때 브라우저 기록 추가
- 전체 필터 재선택과 뒤로 가기 및 앞으로 가기 동작 검증
- 166일차 한영 작업 일지 추가
```
