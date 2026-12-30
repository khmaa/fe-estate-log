# 168일차 요약

## 목표

임장 목록에서 필터를 하나씩 해제한 뒤 뒤로 가기로 이전 조건과 페이지를 복원하고, 앞으로 가기로 해제한 상태에 돌아올 수 있게 했습니다.

## 완료한 작업

- 검색어, 정렬, 고정 필터, 페이지 번호, 표시 개수 중 적용된 조건을 해제할 때 브라우저 기록을 추가합니다.
- 이미 기본값인 조건을 다시 해제하거나 검색어를 입력하면 현재 기록을 교체하는지 훅 테스트로 확인했습니다.
- 2페이지에서 지역순 정렬을 해제한 뒤 뒤로 가기와 앞으로 가기로 정렬, 필터 버튼, 페이지 번호와 URL을 검증했습니다. 화면 문구와 번역은 변경하지 않았습니다.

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

`fix/web-visit-log-chip-history`

## 커밋

```text
fix: 임장 목록의 개별 필터 해제 전 조건을 브라우저 기록에 보존

- 적용된 조건을 하나씩 해제할 때 브라우저 기록 추가
- 정렬 해제 전후의 페이지와 URL 복원 및 검색어 입력 시 기록 교체 검증
- 168일차 한영 작업 일지 추가
```
