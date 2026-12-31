# 169일차 요약

## 목표

임장 목록에서 같은 정렬을 다시 눌러도 뒤로 가기 한 번으로 이전 정렬과 페이지를 복원할 수 있게 했습니다.

## 완료한 작업

- 첫 페이지에서 현재 정렬을 다시 선택하면 브라우저 기록을 교체합니다. 정렬을 바꾸거나 다른 페이지에서 첫 페이지로 이동하면 새 기록을 추가합니다.
- 훅 테스트로 기본 정렬과 검색어가 있는 정렬의 재선택, 2페이지에서 같은 정렬 선택, 기본 정렬로 변경하는 경우를 검증했습니다.
- 최신순 2페이지에서 오래된순을 선택한 뒤 같은 버튼을 다시 누르고, 뒤로 가기와 앞으로 가기로 페이지 번호, 정렬과 URL을 확인했습니다. 화면 문구와 번역은 변경하지 않았습니다.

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

`fix/web-visit-log-sort-reselection`

## 커밋

```text
fix: 임장 목록 정렬 재선택 시 브라우저 기록 중복 방지

- 첫 페이지에서 같은 정렬을 다시 선택하면 현재 기록 교체
- 정렬이나 페이지가 바뀌면 기록을 추가하고 뒤로 가기와 앞으로 가기로 복원 검증
- 169일차 한영 작업 일지 추가
```
