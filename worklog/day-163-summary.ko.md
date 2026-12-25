# 163일차 요약

## 목표

임장 목록에서 페이지당 표시 개수를 바꾼 뒤 브라우저의 뒤로 가기와 앞으로 가기로 페이지 번호와 표시 개수를 함께 복원할 수 있게 했습니다.

## 완료한 작업

- 표시 개수를 선택하면 첫 페이지로 이동하면서 브라우저 기록을 추가하도록 했습니다.
- 2페이지에서 5개씩 보기로 바꾼 뒤 뒤로 가면 2개씩 보던 2페이지로, 앞으로 가면 5개씩 보는 첫 페이지로 돌아오는지 화면과 URL을 확인했습니다.
- 화면 문구와 번역은 변경하지 않았습니다.

## 변경 파일

- `apps/web/src/App.test.tsx`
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

`fix/web-visit-log-page-size-history`

## 커밋

```text
fix: 임장 목록 표시 개수 변경을 브라우저 기록에 저장

- 페이지당 표시 개수를 변경할 때 브라우저 기록 추가
- 뒤로 가기와 앞으로 가기에서 페이지 번호와 표시 개수 복원 검증
- 163일차 한영 작업 일지 추가
```
